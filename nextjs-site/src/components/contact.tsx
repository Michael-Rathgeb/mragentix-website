'use client';

import { type KeyboardEvent as ReactKeyboardEvent, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import AnimatedContent from '@/components/ui/animated-content';
import SectionHeader from '@/components/ui/section-header';
import { OFFER_GROUPS, OFFERS, type OfferGroupId, type OfferId } from '@/content/offers';
import { smsConsentDetails, smsConsentLabel, smsNumber } from '@/lib/sms';

/* ─── Data ────────────────────────────────────────── */

interface ServiceOption {
  id: OfferId;
  group: OfferGroupId;
  title: string;
  shortName: string;
}

const SERVICE_OPTIONS: ServiceOption[] = OFFERS.map(({ id, group, title, shortName }) => ({
  id,
  group,
  title,
  shortName,
}));

const NOT_SURE_ID = 'not-sure' as const;
// A first conversation about where AI fits. Not an offer in the catalog.
const AI_OPPORTUNITY_ID = 'ai-opportunity' as const;
type ServiceId = OfferId | typeof NOT_SURE_ID | typeof AI_OPPORTUNITY_ID;

const FRONT_DOOR_OPTIONS: { id: ServiceId; label: string }[] = [
  { id: AI_OPPORTUNITY_ID, label: 'AI Opportunity Call' },
  { id: NOT_SURE_ID, label: 'Not Sure Yet' },
];

function serviceLabel(id: ServiceId) {
  return (
    FRONT_DOOR_OPTIONS.find((option) => option.id === id)?.label ??
    SERVICE_OPTIONS.find((service) => service.id === id)?.shortName
  );
}

const BOOKING_HOSTS = new Set(['cal.com', 'app.cal.com']);

/** The booking page for this lead, with their details filled in and the lead id attached to the booking. */
function bookingFrameUrl(bookingUrl: string, name: string, email: string, leadId: string | null) {
  try {
    const url = new URL(bookingUrl);
    if (url.protocol !== 'https:' || !BOOKING_HOSTS.has(url.hostname)) return null;
    url.searchParams.set('name', name.trim());
    url.searchParams.set('email', email.trim());
    url.searchParams.set('theme', 'dark');
    if (leadId) url.searchParams.set('metadata[lead_id]', leadId);
    return url.toString();
  } catch {
    return null;
  }
}

const TOOL_OPTIONS = [
  'GoHighLevel', 'HubSpot', 'Twilio', 'Calendly',
  'Zapier', 'n8n', 'Slack', 'Salesforce', 'Custom / Other',
];

const AGENT_TASKS = [
  'Lead Qualification', 'Document Drafting', 'Research & Analysis',
  'Data Processing', 'Customer Support', 'Scheduling / Booking', 'Other',
];

const AGENT_OFFER_IDS = new Set<OfferId>(['agents', 'voice-agents', 'owner-assistant']);

const TOTAL_STEPS = 4;

/* ─── Slide animation variants ─────────────────────── */

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
    filter: 'blur(4px)',
  }),
  center: {
    x: 0,
    opacity: 1,
    filter: 'blur(0px)',
  },
  exit: (dir: number) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
    filter: 'blur(4px)',
  }),
};

/* ─── Terminal Success ─────────────────────────────── */

function SuccessTerminal() {
  const lines = [
    { delay: 0, prompt: '$', text: 'mragentix intake --new-lead', color: 'var(--text-primary)' },
    { delay: 0.5, prompt: '✓', text: 'Lead received...', color: '' },
    { delay: 1.0, prompt: '✓', text: 'Qualifying request...', color: '' },
    { delay: 1.5, prompt: '✓', text: 'Routing to team...', color: '' },
    { delay: 2.0, prompt: '✓', text: 'Scheduling discovery call...', color: '' },
    { delay: 2.5, prompt: '→', text: 'You\'ll hear from us within 24 hours.', color: '#58a6ff' },
  ];

  return (
    <div className="terminal max-w-lg mx-auto">
      <div className="terminal__chrome">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--yellow" />
        <span className="terminal__dot terminal__dot--green" />
        <span className="terminal__title">mragentix-intake</span>
      </div>
      <div className="terminal__body">
        {lines.map((line, i) => (
          <motion.div
            key={i}
            className="terminal__line"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: line.delay, duration: 0.35 }}
          >
            <span className={line.prompt === '$' ? 'terminal__prompt' : line.prompt === '→' ? 'terminal__arrow' : 'terminal__check'}>
              {line.prompt}
            </span>
            <span className="terminal__text" style={line.color ? { color: line.color } : undefined}>
              {line.text}
            </span>
          </motion.div>
        ))}
        <motion.div
          className="terminal__line"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.0 }}
        >
          <span className="terminal__prompt">$</span>
          <span className="terminal__cursor">_</span>
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Chip Selector ────────────────────────────────── */

function ChipSelect({
  options,
  selected,
  onToggle,
  multi = true,
}: {
  options: string[];
  selected: string[];
  onToggle: (val: string) => void;
  multi?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const isActive = selected.includes(opt);
        return (
          <button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            className={`px-4 py-2 rounded-lg text-sm font-medium border transition-all duration-200 ${
              isActive
                ? 'bg-[var(--accent-glow)] border-[var(--accent)] text-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]'
                : 'bg-[var(--bg-elevated)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {opt}
            {isActive && multi && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="inline-block ml-1.5 text-xs"
              >
                ✕
              </motion.span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Progress Bar ─────────────────────────────────── */

function ProgressBar({ step, total }: { step: number; total: number }) {
  const pct = ((step + 1) / total) * 100;
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-mono text-[var(--text-muted)]">
          Step {step + 1} of {total}
        </span>
        <span className="text-xs font-mono text-[var(--accent)]">{Math.round(pct)}%</span>
      </div>
      <div className="h-1 bg-[var(--bg-elevated)] rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-[var(--accent)] rounded-full"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}

/* ─── Main Component ───────────────────────────────── */

interface FormData {
  services: ServiceId[];
  websiteUrl: string;
  tools: string[];
  agentTasks: string[];
  customDesc: string;
  otherDesc: string;
  name: string;
  email: string;
  phone: string;
  smsOptIn: boolean;
  companyWebsite: string;
}

export default function Contact() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [booking, setBooking] = useState<string | null>(null);
  // One id per form session, so pressing send again after an error does not create a second lead.
  const submissionId = useRef<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    services: [],
    websiteUrl: '',
    tools: [],
    agentTasks: [],
    customDesc: '',
    otherDesc: '',
    name: '',
    email: '',
    phone: '',
    smsOptIn: false,
    companyWebsite: '',
  });

  /* helpers */
  const toggleService = useCallback((id: ServiceId) => {
    setFormData((prev) => ({
      ...prev,
      services: prev.services.includes(id)
        ? prev.services.filter((s) => s !== id)
        : [...prev.services, id],
    }));
  }, []);

  const toggleInList = useCallback((key: keyof FormData, val: string) => {
    setFormData((prev) => {
      const arr = prev[key] as string[];
      return {
        ...prev,
        [key]: arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val],
      };
    });
  }, []);

  const updateField = useCallback(<K extends keyof FormData,>(key: K, val: FormData[K]) => {
    // Consent stays with the number the visitor chose, including after a failed submission.
    if (key === 'phone' || key === 'smsOptIn') submissionId.current = null;
    setFormData((prev) => {
      const previousNumber = key === 'phone' && prev.smsOptIn ? smsNumber(prev.phone) : null;
      const next = { ...prev, [key]: val };
      if (previousNumber && previousNumber !== smsNumber(next.phone)) next.smsOptIn = false;
      return next;
    });
  }, []);

  const goNext = useCallback(() => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, TOTAL_STEPS - 1));
  }, []);

  const goBack = useCallback(() => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 0));
  }, []);

  const canProceedStep0 = formData.services.length > 0;
  const invalidSmsPhone = formData.smsOptIn && !smsNumber(formData.phone);
  const canProceedStep2 = formData.name.trim() !== '' && formData.email.trim() !== '' && !invalidSmsPhone;

  /* keyboard nav */
  const handleFormKeyDown = useCallback((e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Enter' || e.shiftKey || step >= TOTAL_STEPS - 1) return;

    const target = e.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.closest('button, a, textarea, [role="button"], [contenteditable="true"]')) return;

    if ((step === 0 && !canProceedStep0) || (step === 2 && !canProceedStep2)) {
      e.preventDefault();
      return;
    }

    e.preventDefault();
    goNext();
  }, [canProceedStep0, canProceedStep2, goNext, step]);

  /* submit */
  const handleSubmit = async () => {
    setStatus('sending');
    submissionId.current ??= crypto.randomUUID();
    const payload = {
      submissionId: submissionId.current,
      services: formData.services,
      websiteUrl: formData.websiteUrl,
      tools: formData.tools,
      agentTasks: formData.agentTasks,
      customDesc: formData.customDesc,
      otherDesc: formData.otherDesc,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      smsOptIn: formData.smsOptIn,
      timeZone: formData.smsOptIn ? Intl.DateTimeFormat().resolvedOptions().timeZone : undefined,
      companyWebsite: formData.companyWebsite,
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const result: { bookingUrl?: unknown; leadId?: unknown } = await res.json().catch(() => ({}));
        if (typeof result.bookingUrl === 'string') {
          setBooking(
            bookingFrameUrl(
              result.bookingUrl,
              formData.name,
              formData.email,
              typeof result.leadId === 'string' ? result.leadId : null,
            ),
          );
        }
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  /* derived */
  const hasService = (id: ServiceId) => formData.services.includes(id);
  const selectedOffers = SERVICE_OPTIONS.filter((offer) => hasService(offer.id));
  const needsContextUrl = selectedOffers.some((offer) => offer.group === 'build' || offer.group === 'run');
  const needsTools = selectedOffers.length > 0;
  const needsAgentTasks = selectedOffers.some((offer) => AGENT_OFFER_IDS.has(offer.id));
  const needsBuildDetails = selectedOffers.some((offer) => offer.group === 'build');
  const wantsOpenQuestion = hasService(NOT_SURE_ID) || hasService(AI_OPPORTUNITY_ID);
  const needsFollowUp = needsTools || wantsOpenQuestion;

  /* ─── Render Steps ─────────────────────────────────── */

  const renderStep = () => {
    switch (step) {
      /* ── Step 0: What do you need? ── */
      case 0:
        return (
          <motion.div
            key="step-0"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              What can we help you with?
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-6">
              Select all that apply, and we&apos;ll tailor the next questions.
            </p>
            <div className="space-y-4">
              {OFFER_GROUPS.map((group) => (
                <fieldset key={group.id} data-offer-group={group.id}>
                  <legend className="text-xs font-mono uppercase tracking-[0.16em] text-[var(--accent)] mb-1.5">
                    {group.label}
                  </legend>
                  <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                    {SERVICE_OPTIONS.filter((service) => service.group === group.id).map((service) => {
                      const isActive = hasService(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          data-offer-id={service.id}
                          onClick={() => toggleService(service.id)}
                          className={`group flex min-w-0 w-full items-center justify-between gap-1.5 rounded-lg border px-3 py-2 text-left text-xs font-medium leading-snug transition-all duration-200 sm:w-auto sm:justify-start sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${
                            isActive
                              ? 'bg-[var(--accent-glow)] border-[var(--accent)] text-[var(--accent)] shadow-[0_0_20px_var(--accent-glow)]'
                              : 'bg-[var(--bg-elevated)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span className="sm:hidden">{service.shortName}</span>
                          <span className="hidden sm:inline">{service.title}</span>
                          {isActive && (
                            <motion.span
                              initial={{ scale: 0, rotate: -90 }}
                              animate={{ scale: 1, rotate: 0 }}
                              className="text-xs"
                            >
                              ✓
                            </motion.span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}

              <div className="pt-1 border-t border-[var(--border)]">
                <p className="text-xs text-[var(--text-muted)] mt-4">
                  Not after one thing yet? Book an AI opportunity call and we will work out where AI fits in your business.
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {FRONT_DOOR_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      data-offer-id={option.id}
                      aria-pressed={hasService(option.id)}
                      onClick={() => toggleService(option.id)}
                      className={`group flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-all duration-200 ${
                        hasService(option.id)
                          ? 'bg-[var(--accent-glow)] border-[var(--accent)] text-[var(--accent)] shadow-[0_0_20px_var(--accent-glow)]'
                          : 'bg-[var(--bg-elevated)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {option.label}
                      {hasService(option.id) && (
                        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-xs">
                          ✓
                        </motion.span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        );

      /* ── Step 1: Dynamic follow-ups ── */
      case 1:
        return (
          <motion.div
            key="step-1"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
                Tell us a bit more
              </h3>
              <p className="text-sm text-[var(--text-muted)] mb-6">
                Based on your selections, a few quick follow-ups.
              </p>
            </div>

            {/* Optional URL when an existing system is part of the project context */}
            {needsContextUrl && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
              >
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  🔗 Is there an existing site, app or system this should connect to? (optional)
                </label>
                <input
                  type="url"
                  value={formData.websiteUrl}
                  onChange={(e) => updateField('websiteUrl', e.target.value)}
                  placeholder="https://yoursite.com"
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </motion.div>
            )}

            {/* Existing tools */}
            {needsTools && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-3">
                  📱 What tools are you currently using?
                </label>
                <ChipSelect
                  options={TOOL_OPTIONS}
                  selected={formData.tools}
                  onToggle={(val) => toggleInList('tools', val)}
                />
              </motion.div>
            )}

            {/* Agent responsibilities */}
            {needsAgentTasks && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
              >
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-3">
                  🤖 What should the agent handle?
                </label>
                <ChipSelect
                  options={AGENT_TASKS}
                  selected={formData.agentTasks}
                  onToggle={(val) => toggleInList('agentTasks', val)}
                />
              </motion.div>
            )}

            {/* Build details */}
            {needsBuildDetails && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
              >
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  🛠️ Describe what you need built
                </label>
                <textarea
                  value={formData.customDesc}
                  onChange={(e) => updateField('customDesc', e.target.value)}
                  rows={3}
                  placeholder="Internal dashboard, workflow app, API integration..."
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors resize-none"
                />
              </motion.div>
            )}

            {/* Not sure yet, or an AI opportunity call */}
            {wantsOpenQuestion && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                  💡 Tell us what you are trying to improve
                </label>
                <textarea
                  value={formData.otherDesc}
                  onChange={(e) => updateField('otherDesc', e.target.value)}
                  rows={3}
                  placeholder="Describe the workflow, bottleneck or idea..."
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors resize-none"
                />
              </motion.div>
            )}

            {/* If nothing needs follow-up, show a brief message */}
            {!needsFollowUp && (
              <p className="text-sm text-[var(--text-muted)]">
                No additional details needed. Let&apos;s get your info!
              </p>
            )}
          </motion.div>
        );

      /* ── Step 2: Contact info ── */
      case 2:
        return (
          <motion.div
            key="step-2"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Almost there. How do we reach you?
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-6">
              We&apos;ll reach out within 1 business day. No spam, ever.
            </p>

            <div className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  required
                  autoComplete="name"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                  Phone <span className="text-[var(--text-muted)]">(optional)</span>
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  autoComplete="tel"
                  placeholder="(618) 555-0123"
                  aria-invalid={invalidSmsPhone}
                  aria-describedby={invalidSmsPhone ? 'sms-phone-error' : undefined}
                  className="w-full px-4 py-3 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)] text-sm placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
                />
                {invalidSmsPhone && (
                  <p id="sms-phone-error" role="alert" className="mt-2 text-sm text-red-400">
                    Enter a US mobile number for texts or uncheck the SMS box to continue by email.
                  </p>
                )}
              </div>
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-sm leading-relaxed">
                <label className="flex cursor-pointer items-start gap-3 text-[var(--text-primary)]">
                  <input
                    id="contact-sms"
                    type="checkbox"
                    className="mt-1 size-5 shrink-0 accent-[var(--accent)]"
                    checked={formData.smsOptIn}
                    onChange={(e) => updateField('smsOptIn', e.target.checked)}
                    aria-describedby="sms-disclosure"
                  />
                  <span>
                    <span className="block font-semibold mb-1">Text updates (optional)</span>
                    {smsConsentLabel}
                  </span>
                </label>
                <p id="sms-disclosure" className="mt-2 text-[var(--text-secondary)] sm:pl-8">{smsConsentDetails}</p>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[var(--accent)] underline underline-offset-4 sm:pl-8">
                  <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a>
                  <a href="/terms#sms" target="_blank" rel="noopener">Terms of Service</a>
                </div>
              </div>
            </div>
          </motion.div>
        );

      /* ── Step 3: Review & Submit ── */
      case 3:
        return (
          <motion.div
            key="step-3"
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <h3 className="text-xl font-semibold text-[var(--text-primary)] mb-2">
              Review & send
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-6">
              Here&apos;s a summary of what you told us. Hit send when it looks good.
            </p>

            <div className="space-y-4 mb-6">
              {/* Services */}
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                <span className="text-xs font-mono text-[var(--accent)] block mb-2">Services</span>
                <div className="flex flex-wrap gap-2">
                  {formData.services.map((id) => {
                    const label = serviceLabel(id);
                    return label ? (
                      <span key={id} className="tag">
                        {label}
                      </span>
                    ) : null;
                  })}
                </div>
              </div>

              {/* Dynamic details */}
              {(formData.websiteUrl || formData.tools.length > 0 || formData.agentTasks.length > 0 || formData.customDesc || formData.otherDesc) && (
                <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-4 space-y-3">
                  <span className="text-xs font-mono text-[var(--accent)] block">Details</span>
                  {formData.websiteUrl && (
                    <p className="text-sm text-[var(--text-secondary)]">
                      <span className="text-[var(--text-muted)]">Project context URL:</span> {formData.websiteUrl}
                    </p>
                  )}
                  {formData.tools.length > 0 && (
                    <p className="text-sm text-[var(--text-secondary)]">
                      <span className="text-[var(--text-muted)]">Tools:</span> {formData.tools.join(', ')}
                    </p>
                  )}
                  {formData.agentTasks.length > 0 && (
                    <p className="text-sm text-[var(--text-secondary)]">
                      <span className="text-[var(--text-muted)]">Agent tasks:</span> {formData.agentTasks.join(', ')}
                    </p>
                  )}
                  {formData.customDesc && (
                    <p className="text-sm text-[var(--text-secondary)]">
                      <span className="text-[var(--text-muted)]">Build details:</span> {formData.customDesc}
                    </p>
                  )}
                  {formData.otherDesc && (
                    <p className="text-sm text-[var(--text-secondary)]">
                      <span className="text-[var(--text-muted)]">Project notes:</span> {formData.otherDesc}
                    </p>
                  )}
                </div>
              )}

              {/* Contact */}
              <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                <span className="text-xs font-mono text-[var(--accent)] block mb-2">Contact</span>
                <p className="text-sm text-[var(--text-primary)]">{formData.name}</p>
                <p className="text-sm text-[var(--text-secondary)]">{formData.email}</p>
                {formData.phone && (
                  <p className="text-sm text-[var(--text-secondary)]">{formData.phone}</p>
                )}
                <p className="mt-2 text-sm text-[var(--text-primary)]">
                  {formData.smsOptIn ? 'SMS: Inquiry replies and appointment updates requested.' : 'SMS: Not requested.'}
                </p>
              </div>
            </div>

            <p className="text-xs text-[var(--text-muted)] mb-4">
              We use these details to respond to your request. Texts are optional. See our{' '}
              <a href="/privacy" target="_blank" rel="noopener" className="text-[var(--accent)] hover:underline">
                privacy notice
              </a>
              {' '}and <a href="/terms" target="_blank" rel="noopener" className="text-[var(--accent)] hover:underline">terms of service</a>.
            </p>

            {status === 'error' && (
              <p className="text-sm text-red-400 mb-4" role="alert">
                Something went wrong. Email us directly at{' '}
                <a href="mailto:hello@mragentix.ai" className="underline">hello@mragentix.ai</a>
              </p>
            )}
          </motion.div>
        );

      default:
        return null;
    }
  };

  /* ─── Success state ─────────────────────────────── */

  if (status === 'success' && booking) {
    return (
      <section id="contact" className="section">
        <div className="section__bg">
          <div className="glow-orb glow-orb--emerald" style={{ width: 420, height: 420, top: '10%', left: '-10%', opacity: 0.3 }} />
        </div>
        <div className="container">
          <SectionHeader
            eyebrow="// message received"
            title={<>Got it. <span className="text-gradient">Now pick a time.</span></>}
            lede="Your details are in. Choose a time below and the call is on the calendar. If none of the times work, skip it and we will email you within 24 hours."
          />
          <AnimatedContent delay={0.2}>
            <div className="max-w-4xl mx-auto rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] overflow-hidden">
              <iframe
                src={booking}
                title="Pick a time for your call"
                className="block w-full h-[720px] border-0"
                loading="lazy"
              />
            </div>
            <p className="text-center text-sm text-[var(--text-muted)] mt-4">
              Calendar not loading?{' '}
              <a href={booking} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)] hover:underline">
                Open it in a new tab ↗
              </a>
            </p>
          </AnimatedContent>
        </div>
      </section>
    );
  }

  if (status === 'success') {
    return (
      <section id="contact" className="section">
        <div className="section__bg">
          <div className="glow-orb glow-orb--emerald" style={{ width: 420, height: 420, top: '10%', left: '-10%', opacity: 0.3 }} />
        </div>
        <div className="container">
          <SectionHeader
            eyebrow="// message received"
            title={<>We&apos;re <span className="text-gradient">on it.</span></>}
          />
          <AnimatedContent delay={0.2}>
            <SuccessTerminal />
          </AnimatedContent>
          <AnimatedContent delay={0.4}>
            <div className="text-center mt-8">
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                We&apos;ll be in touch within 24 hours. In the meantime:
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="#projects" className="btn btn--ghost btn--sm">
                  See Our Work
                </a>
                <a href="/services" className="btn btn--ghost btn--sm">
                  Explore Services
                </a>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </section>
    );
  }

  /* ─── Main form ─────────────────────────────────── */

  return (
    <section id="contact" className="section">
      <div className="section__bg">
        <div className="glow-orb glow-orb--emerald" style={{ width: 460, height: 460, top: '0%', right: '-12%', opacity: 0.3 }} />
        <div className="bg-grid-faint absolute inset-0" />
      </div>
      <div className="container">
        <SectionHeader
          eyebrow="// let's talk"
          title={
            <>
              Stop doing manually what <span className="text-gradient">AI can handle.</span>
            </>
          }
          lede="Every hour your team spends on repetitive tasks is an hour lost to growth. Tell us what needs automating and we'll show you how to get it done in weeks, not months."
        />

        <AnimatedContent delay={0.15}>
          <div className="grid items-start gap-8 lg:grid-cols-5">
            {/* Interactive form */}
            <div className="lg:col-span-3">
              <div className="card p-6 md:p-8" onKeyDown={handleFormKeyDown}>
                <div className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="company-website">Leave this field blank</label>
                  <input
                    id="company-website"
                    name="companyWebsite"
                    type="text"
                    value={formData.companyWebsite}
                    onChange={(e) => updateField('companyWebsite', e.target.value)}
                    autoComplete="off"
                    tabIndex={-1}
                  />
                </div>
                <ProgressBar step={step} total={TOTAL_STEPS} />

                <div className="min-h-[320px] relative">
                  <AnimatePresence mode="wait" custom={direction}>
                    {renderStep()}
                  </AnimatePresence>
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-[var(--border)]">
                  <button
                    type="button"
                    onClick={goBack}
                    className={`text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors ${
                      step === 0 ? 'invisible' : ''
                    }`}
                  >
                    ← Back
                  </button>

                  <div className="flex items-center gap-3">
                    {/* Step dots */}
                    <div className="hidden sm:flex gap-1.5 mr-4">
                      {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            i === step
                              ? 'bg-[var(--accent)] scale-125'
                              : i < step
                                ? 'bg-[var(--accent)] opacity-40'
                                : 'bg-[var(--border)]'
                          }`}
                        />
                      ))}
                    </div>

                    {step < TOTAL_STEPS - 1 ? (
                      <button
                        type="button"
                        onClick={goNext}
                        disabled={(step === 0 && !canProceedStep0) || (step === 2 && !canProceedStep2)}
                        className="btn btn--primary disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                      >
                        Continue →
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={!canProceedStep2 || status === 'sending'}
                        className="btn btn--primary disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none"
                      >
                        {status === 'sending' ? (
                          <span className="flex items-center gap-2">
                            <motion.span
                              animate={{ rotate: 360 }}
                              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                              className="inline-block w-4 h-4 border-2 border-[var(--bg-base)] border-t-transparent rounded-full"
                            />
                            Sending...
                          </span>
                        ) : (
                          'Send Message →'
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {/* Keyboard hint */}
                <p className="text-xs text-[var(--text-muted)] mt-4 text-center">
                  Press <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-elevated)] border border-[var(--border)] font-mono text-[10px]">Enter</kbd> to continue
                </p>
              </div>
            </div>

            {/* Info card */}
            <div className="lg:col-span-2">
              <div className="card p-6 lg:sticky lg:top-24">
                <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-4">Get in Touch</h3>
                <a
                  href="mailto:hello@mragentix.ai"
                  className="text-[var(--accent)] font-mono text-sm hover:underline block mb-3"
                >
                  hello@mragentix.ai
                </a>
                <p className="text-sm text-[var(--text-secondary)] mb-2">
                  Response within 1 business day.
                </p>
                <p className="text-sm text-[var(--text-secondary)] mb-6">
                  Based in St. Louis, MO. Working with clients nationwide.
                </p>

                <h4 className="text-sm font-semibold text-[var(--text-primary)] mb-3">
                  What happens next?
                </h4>
                <ol className="space-y-2 text-sm text-[var(--text-secondary)]">
                  <li className="flex gap-2">
                    <span className="text-[var(--accent)] font-mono font-bold flex-shrink-0">1.</span>
                    We review your message within 24 hours
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[var(--accent)] font-mono font-bold flex-shrink-0">2.</span>
                    30-minute discovery call, no pitch deck
                  </li>
                  <li className="flex gap-2">
                    <span className="text-[var(--accent)] font-mono font-bold flex-shrink-0">3.</span>
                    We send a custom proposal within 48 hours
                  </li>
                </ol>

                {/* Live preview of selections */}
                {formData.services.length > 0 && (
                  <div className="mt-6 pt-4 border-t border-[var(--border)]">
                    <span className="text-xs font-mono text-[var(--accent)] block mb-2">Your selections</span>
                    <div className="flex flex-wrap gap-1.5">
                      {formData.services.map((id) => {
                        const label = serviceLabel(id);
                        return label ? (
                          <motion.span
                            key={id}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="tag"
                          >
                            {label}
                          </motion.span>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
