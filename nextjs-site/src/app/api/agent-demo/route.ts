import { NextResponse } from 'next/server';
import { z } from 'zod';

export const runtime = 'edge';

interface AgentPlan {
  plan: string[];
  summary: string;
  est: string;
}

// Keep in sync with SCENARIOS in src/components/agent-demo.tsx.
const scenarioIdSchema = z.enum([
  'lead-follow-up',
  'voice-call-intake',
  'document-processing',
  'sales-ops-pipeline',
  'inbox-triage',
  'customer-support',
  'weekly-reporting',
  'managed-agent-ops',
  'icm-workspace',
  'workflow-audit',
]);

const requestSchema = z
  .object({
    scenarioId: scenarioIdSchema,
  })
  .strict();

type ScenarioId = z.infer<typeof scenarioIdSchema>;

const CTA = 'scoped on a free discovery call';

const SCENARIOS: Record<ScenarioId, AgentPlan> = {
  'lead-follow-up': {
    plan: [
      'Capture: receive each new lead from the approved intake source',
      'Classify: identify intent, urgency and the right owner',
      'Enrich: pull the matching CRM record and recent activity',
      'Follow up: send the approved response and next step',
      'Escalate: route exceptions to a person and log every action',
    ],
    summary: 'A lead follow-up agent that responds quickly while keeping a human in control.',
    est: CTA,
  },
  'voice-call-intake': {
    plan: [
      'Answer: pick up inbound calls with a script written for your business',
      'Understand: capture the caller, reason for calling and urgency',
      'Book: offer open times from your real calendar and confirm',
      'Record: write the call as a structured CRM record with the transcript',
      'Escalate: flag calls that need a person to call back, with context',
    ],
    summary: 'A voice agent that answers calls, books appointments and logs after-hours intake to your CRM.',
    est: CTA,
  },
  'inbox-triage': {
    plan: [
      'Watch: ingest new messages from the selected inboxes',
      'Classify: identify topic, urgency and responsible team',
      'Draft: prepare a response using approved context',
      'Route: send sensitive or uncertain messages to a person',
      'Track: record outcomes and response-time trends',
    ],
    summary: 'An inbox triage agent that sorts, drafts and routes email with clear approval rules.',
    est: CTA,
  },
  'document-processing': {
    plan: [
      'Ingest: receive invoices and documents from approved sources',
      'Extract: turn relevant fields and text into structured data',
      'Validate: check totals, formats and required information',
      'Route: send low-confidence or exceptional items for review',
      'Sync: write approved results to the destination with an audit log',
    ],
    summary: 'A document-processing agent that extracts, validates and routes information reliably.',
    est: CTA,
  },
  'sales-ops-pipeline': {
    plan: [
      'Capture: pull notes or the transcript when the sales call ends',
      'Draft: write the proposal from your template for the owner to approve',
      'Sign: send the approved contract for e-signature and track it',
      'Sync: create or update the CRM record and the onboarding tasks',
      'Follow up: draft the welcome email and schedule the check-ins',
    ],
    summary: 'A sales ops pipeline from call to proposal, e-signature, CRM and onboarding, with the owner approving each send.',
    est: CTA,
  },
  'weekly-reporting': {
    plan: [
      'Ingest: pull from approved data sources on a schedule',
      'Clean: normalize, deduplicate and validate the data',
      'Analyze: summarize changes and flag anomalies for review',
      'Present: update the weekly brief and dashboard',
      'Distribute: deliver the report through the selected team channel',
    ],
    summary: 'A reporting agent that turns trusted operational data into a reviewable weekly brief.',
    est: CTA,
  },
  'managed-agent-ops': {
    plan: [
      'Host: run your agents on infrastructure you own',
      'Monitor: watch every run and alert on failures and stalls',
      'Approve: hold writes that need a person in an approval queue',
      'Log: keep a readable record of what each agent did and why',
      'Maintain: update prompts and integrations as your tools change',
    ],
    summary: 'Managed agent ops: your agents keep running after launch, with risky writes waiting for approval.',
    est: CTA,
  },
  'customer-support': {
    plan: [
      'Ingest: receive requests from approved support channels',
      'Classify: identify intent, urgency and account context',
      'Answer: draft a grounded response from approved knowledge',
      'Escalate: route sensitive or low-confidence cases to a person',
      'Review: track resolutions and knowledge gaps for the team',
    ],
    summary: 'A support agent that handles routine questions and escalates cases that need a person.',
    est: CTA,
  },
  'icm-workspace': {
    plan: [
      'Inventory: identify the approved project sources and team roles',
      'Structure: organize instructions, references and reusable context',
      'Connect: link the workspace to the tools the team already uses',
      'Validate: run representative tasks and review the responses',
      'Hand off: document access, upkeep and escalation paths',
    ],
    summary: 'An ICM workspace setup that gives the team reusable, governed project context.',
    est: CTA,
  },
  'workflow-audit': {
    plan: [
      'Interview: walk through how the work actually flows today',
      'Map: document each process, its tools and where time goes',
      'Prioritize: order each AI opportunity by return and by what it takes to build',
      'Flag: name what to leave alone, and why',
      'Roadmap: deliver a build order your team can act on',
    ],
    summary: 'An AI workflow audit that maps your processes and shows where automation pays back first.',
    est: 'fixed-fee paid discovery',
  },
};

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'invalid_scenario' }, { status: 400 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid_scenario' }, { status: 400 });
  }

  return NextResponse.json(SCENARIOS[parsed.data.scenarioId]);
}
