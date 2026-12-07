import { z } from 'zod';
import { OFFERS, type OfferId } from '@/content/offers';

export const runtime = 'nodejs';

const MAX_BODY_BYTES = 10 * 1024;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_RATE_LIMIT_ENTRIES = 10_000;

const NOT_SURE_ID = 'not-sure' as const;
type ServiceId = OfferId | typeof NOT_SURE_ID;

const [firstOffer, ...remainingOffers] = OFFERS;
if (!firstOffer) throw new Error('Offer catalog must contain at least one offer');

const serviceIds: [ServiceId, ...ServiceId[]] = [
  firstOffer.id,
  ...remainingOffers.map((offer) => offer.id),
  NOT_SURE_ID,
];
const serviceSchema = z.enum(serviceIds);

const toolSchema = z.enum([
  'GoHighLevel',
  'HubSpot',
  'Twilio',
  'Calendly',
  'Zapier',
  'n8n',
  'Slack',
  'Salesforce',
  'Custom / Other',
]);

const agentTaskSchema = z.enum([
  'Lead Qualification',
  'Document Drafting',
  'Research & Analysis',
  'Data Processing',
  'Customer Support',
  'Scheduling / Booking',
  'Other',
]);

const optionalText = (max: number) => z.string().trim().max(max).optional().default('');

const contactSchema = z
  .object({
    services: z.array(serviceSchema).min(1).max(serviceIds.length),
    websiteUrl: optionalText(500),
    tools: z.array(toolSchema).max(9).optional().default([]),
    agentTasks: z.array(agentTaskSchema).max(7).optional().default([]),
    customDesc: optionalText(2_000),
    otherDesc: optionalText(2_000),
    name: z.string().trim().min(1).max(100),
    email: z.string().trim().email().max(254),
    phone: optionalText(50),
    companyWebsite: optionalText(200),
  })
  .strict();

type ContactSubmission = z.infer<typeof contactSchema>;
type DeliveryProvider = 'resend' | 'webhook';

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const rateLimitStore = new Map<string, RateLimitEntry>();
let lastRateLimitCleanup = 0;

class PayloadTooLargeError extends Error {}

function jsonResponse(body: Record<string, boolean | string>, status: number, headers?: HeadersInit) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      ...headers,
    },
  });
}

function getClientIp(request: Request) {
  const forwardedIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  const directIp = request.headers.get('x-real-ip')?.trim();

  return (forwardedIp || directIp || 'unknown').slice(0, 128);
}

function checkRateLimit(ip: string) {
  const now = Date.now();

  if (now - lastRateLimitCleanup > RATE_LIMIT_WINDOW_MS) {
    for (const [key, entry] of rateLimitStore) {
      if (entry.resetAt <= now) rateLimitStore.delete(key);
    }
    lastRateLimitCleanup = now;
  }

  const current = rateLimitStore.get(ip);
  if (!current || current.resetAt <= now) {
    if (rateLimitStore.size >= MAX_RATE_LIMIT_ENTRIES) {
      const oldestKey = rateLimitStore.keys().next().value;
      if (oldestKey) rateLimitStore.delete(oldestKey);
    }

    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1_000)),
    };
  }

  current.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

async function readBodyWithLimit(request: Request) {
  const contentLength = request.headers.get('content-length');
  if (contentLength) {
    const declaredBytes = Number(contentLength);
    if (Number.isFinite(declaredBytes) && declaredBytes > MAX_BODY_BYTES) {
      throw new PayloadTooLargeError();
    }
  }

  if (!request.body) return '';

  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let receivedBytes = 0;
  let body = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      receivedBytes += value.byteLength;
      if (receivedBytes > MAX_BODY_BYTES) {
        await reader.cancel();
        throw new PayloadTooLargeError();
      }

      body += decoder.decode(value, { stream: true });
    }

    body += decoder.decode();
    return body;
  } finally {
    reader.releaseLock();
  }
}

function emailDomain(email: string) {
  return email.split('@').at(-1)?.toLowerCase() ?? 'unknown';
}

function formatSubmission(submission: ContactSubmission) {
  const rows: Array<[string, string]> = [
    ['Name', submission.name],
    ['Email', submission.email],
    ['Phone', submission.phone || 'Not provided'],
    ['Services', submission.services.join(', ')],
    ['Project context URL', submission.websiteUrl || 'Not provided'],
    ['Tools', submission.tools.join(', ') || 'None selected'],
    ['Agent tasks', submission.agentTasks.join(', ') || 'None selected'],
    ['Build details', submission.customDesc || 'Not provided'],
    ['Project notes', submission.otherDesc || 'Not provided'],
  ];

  return rows.map(([label, value]) => `${label}: ${value}`).join('\n');
}

function logDelivery(
  level: 'info' | 'warn' | 'error',
  provider: DeliveryProvider | 'none',
  status: string | number,
  domain: string,
) {
  console[level]('[contact] delivery', {
    provider,
    status,
    emailDomain: domain,
  });
}

async function deliverWithResend(submission: ContactSubmission, apiKey: string, recipient: string) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL?.trim() || 'MRagentix Website <onboarding@resend.dev>',
      to: [recipient],
      reply_to: submission.email,
      subject: `New portfolio contact: ${submission.services.join(', ')}`,
      text: formatSubmission(submission),
    }),
  });

  return response.ok ? { ok: true as const, status: response.status } : { ok: false as const, status: response.status };
}

async function deliverWithWebhook(submission: ContactSubmission, webhookUrl: string) {
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event: 'portfolio.contact.submitted',
      receivedAt: new Date().toISOString(),
      contact: submission,
    }),
  });

  return response.ok ? { ok: true as const, status: response.status } : { ok: false as const, status: response.status };
}

export async function POST(request: Request) {
  let rawBody: string;

  try {
    rawBody = await readBodyWithLimit(request);
  } catch (error) {
    if (error instanceof PayloadTooLargeError) {
      return jsonResponse({ error: 'payload_too_large' }, 413);
    }

    return jsonResponse({ error: 'invalid_request' }, 400);
  }

  const rateLimit = checkRateLimit(getClientIp(request));
  if (!rateLimit.allowed) {
    return jsonResponse({ error: 'rate_limited' }, 429, {
      'Retry-After': String(rateLimit.retryAfterSeconds),
    });
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: 'invalid_request' }, 400);
  }

  const parsed = contactSchema.safeParse(parsedBody);
  if (!parsed.success || parsed.data.companyWebsite) {
    return jsonResponse({ error: 'invalid_request' }, 400);
  }

  const submission = parsed.data;
  const domain = emailDomain(submission.email);
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipient = process.env.CONTACT_TO_EMAIL?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (!resendApiKey || !recipient) {
    if (!webhookUrl) {
      logDelivery('warn', 'none', 'not_configured', domain);
      return jsonResponse({ error: 'not_configured' }, 503);
    }

    try {
      const result = await deliverWithWebhook(submission, webhookUrl);
      logDelivery(result.ok ? 'info' : 'error', 'webhook', result.status, domain);
      return result.ok
        ? jsonResponse({ ok: true }, 200)
        : jsonResponse({ error: 'delivery_failed' }, 502);
    } catch {
      logDelivery('error', 'webhook', 'network_error', domain);
      return jsonResponse({ error: 'delivery_failed' }, 502);
    }
  }

  try {
    const result = await deliverWithResend(submission, resendApiKey, recipient);
    logDelivery(result.ok ? 'info' : 'error', 'resend', result.status, domain);
    return result.ok
      ? jsonResponse({ ok: true }, 200)
      : jsonResponse({ error: 'delivery_failed' }, 502);
  } catch {
    logDelivery('error', 'resend', 'network_error', domain);
    return jsonResponse({ error: 'delivery_failed' }, 502);
  }
}
