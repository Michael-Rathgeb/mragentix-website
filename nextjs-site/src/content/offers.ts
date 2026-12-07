/**
 * What MR Agentix sells. Single source for /services, the homepage services
 * grid, the footer, the ⌘K palette, metadata and the contact form's service
 * options (import OFFERS / OFFER_GROUPS; ids are stable, do not rename).
 * Owner positioning 2026-10-05: 5 core offers + 9 approved additions, grouped
 * into Build, Run and Advise.
 *
 * Hard rules: nothing about SEO, AEO, search positions or search visibility (Locafy
 * non-compete); marketing websites are not an offer, web *applications* are;
 * no prices; no invented metrics or clients. A proof item must point at an
 * existing /work case study or /lab entry and only restate facts already
 * there. Offers with nothing built yet (voice, MCP, audit, workshops) carry
 * no proof rather than a stretched one.
 */

export type OfferGroupId = 'build' | 'run' | 'advise';

export interface OfferGroup {
  id: OfferGroupId;
  label: string;
  title: string;
  lede: string;
}

export const OFFER_GROUPS: OfferGroup[] = [
  {
    id: 'build',
    label: 'Build',
    title: 'Systems I design, build and hand over.',
    lede: 'Agents, applications, tools and pipelines built around one workflow at a time.',
  },
  {
    id: 'run',
    label: 'Run',
    title: 'Agents I keep running for you.',
    lede: 'Hosting, monitoring and upkeep, or an assistant that works your day with you.',
  },
  {
    id: 'advise',
    label: 'Advise',
    title: 'Setup, audits and training.',
    lede: 'For teams that want to know where AI fits first, or want to run it themselves.',
  },
];

export type OfferId =
  // build
  | 'agents'
  | 'web-apps'
  | 'internal-tools'
  | 'crm'
  | 'voice-agents'
  | 'back-office'
  | 'sales-ops'
  | 'mcp-integrations'
  // run
  | 'managed-ops'
  | 'owner-assistant'
  // advise
  | 'workspace'
  | 'workflow-audit'
  | 'ai-coding-setup'
  | 'workshops';

export interface OfferProof {
  label: string;
  detail: string;
  /** Case study (/work/<slug>) or lab section anchor. */
  href: string;
}

export interface OfferLink {
  label: string;
  href: string;
}

export interface Offer {
  id: OfferId;
  group: OfferGroupId;
  /** Name for cards, the footer and the palette. */
  title: string;
  /** Two or three words, for condensed lists. */
  shortName: string;
  /** One-line outcome. */
  outcome: string;
  /** What's included. */
  included: string[];
  tags: string[];
  /** Empty when nothing built yet proves it. Never fake one. */
  proof: OfferProof[];
  /** Related links that are not proof (e.g. the ROI calculator). */
  links?: OfferLink[];
}

const P = {
  foreman: {
    label: 'Foreman',
    detail:
      'Self-hosted control plane over headless Claude Code and Codex: scheduled jobs and pollers, a risk-tiered approval queue and an audit record for every external write.',
    href: '/work/foreman',
  },
  pi: {
    label: 'pi orchestrator + /council',
    detail:
      'Policy-gated multi-model coding crew: planner, critic, builders and reviewers routed to different model labs, with cross-lab review required and file locks on every worker.',
    href: '/work/pi-orchestrator',
  },
  icm: {
    label: 'ICM Assistant',
    detail:
      'Folder-structured "brain" plus a thin Python runtime: Telegram to the Claude Agent SDK, session rotation, a dangerous-command hook, budget caps, cron and a Docker deploy.',
    href: '/work/icm-assistant',
  },
  saas: {
    label: 'Multi-tenant SaaS platform',
    detail:
      'Nuxt 4 backend-for-frontend on Cloudflare, Laravel 12 API with role-based access across a company tree, real-time messaging over WebSockets and Stripe billing.',
    href: '/work/multi-tenant-saas-platform',
  },
  edge: {
    label: 'Data platform on Cloudflare Workers',
    detail:
      'Multi-tenant data platform: TanStack Start on Workers, D1 with Drizzle, Workflows for background jobs, Durable Objects for coordinated state, tag-driven deploys.',
    href: '/work/workers-data-platform',
  },
  tools: {
    label: 'vpsmon, agentop, Queue',
    detail:
      'A Go TUI for every server and container, a "top" for coding agents, and a macOS menu-bar inbox for work arriving from GitHub, Jira and ClickUp.',
    href: '/lab#tools',
  },
  onboarding: {
    label: 'onboarding-factory',
    detail:
      'Call to proposal to owner-gated e-signature to CRM to tasks to email draft. Its check-in step drafts reminders and never sends one without the owner. Public repo.',
    href: '/work/onboarding-factory',
  },
  leadToDemo: {
    label: 'Lead-to-demo agent pipeline',
    detail:
      'A booked call or a new task card triggers a staged agent run, exactly once, and writes the result back onto the CRM contact.',
    href: '/work/site-factory',
  },
  deployer: {
    label: 'Agent Deployer',
    detail:
      'A coding agent walks a staged folder to put an always-on agent on a VPS. Two VPS paths verified end to end on 2026-09-19.',
    href: '/work/agent-deployer',
  },
  skills: {
    label: 'agent-team + inline-review',
    detail:
      'A lead plus worker agents from different model families coordinating through shared files, and a multi-agent PR review with skeptic agents and a cross-model final pass.',
    href: '/lab#agent-tooling',
  },
} satisfies Record<string, OfferProof>;

export const OFFERS: Offer[] = [
  // ---------------------------------------------------------------- build
  {
    id: 'agents',
    group: 'build',
    title: 'Custom AI agents',
    shortName: 'AI agents',
    outcome:
      'Agents that take the input, do the multi-step work and hand back a finished result, with a human approving the risky parts.',
    included: [
      'A mapped workflow: which steps are mechanical, which need your judgement',
      'The agent pipeline, wired into the tools you already use',
      'A risk-tiered approval queue and an audit trail for external writes',
      'Scheduling, retries and alerting so it runs when nobody is watching',
      'A plain-language runbook, so it is yours and not a black box',
    ],
    tags: ['Claude', 'Codex', 'Python', 'TypeScript'],
    proof: [P.foreman, P.pi],
  },
  {
    id: 'web-apps',
    group: 'build',
    title: 'Web applications & custom software',
    shortName: 'web apps',
    outcome:
      'Full-stack applications with real tenancy, permissions, billing and background jobs. Applications, not marketing websites.',
    included: [
      'Architecture and data model, multi-tenant where you need it',
      'An API with role and permission checks enforced server-side',
      'The front end your team or customers use',
      'Payments, background jobs and real-time updates where the workflow calls for them',
      'Repeatable deploys, documented and handed over',
    ],
    tags: ['Laravel', 'Nuxt', 'TanStack Start', 'Cloudflare Workers', 'Stripe'],
    proof: [P.saas, P.edge],
  },
  {
    id: 'internal-tools',
    group: 'build',
    title: 'Custom internal tools',
    shortName: 'internal tools',
    outcome: 'Small tools that show your team what is running and let them act on it safely.',
    included: [
      'Monitoring views for servers, containers, jobs and agents',
      'Unified inboxes that pull work from the systems you already use',
      'Actions behind a confirm step, safe to hand to anyone on the team',
      'Web, terminal or desktop, whichever your team will actually open',
    ],
    tags: ['Go', 'Swift', 'TypeScript', 'APIs'],
    proof: [P.tools],
  },
  {
    id: 'crm',
    group: 'build',
    title: 'CRMs & automated follow-up',
    shortName: 'CRMs + follow-up',
    outcome:
      'A pipeline that moves on real events and follow-ups drafted on schedule, sent only after a person approves them.',
    included: [
      'Pipeline stages that advance from real events, not manual updates',
      'Follow-ups drafted from what was actually said, in your voice',
      'Reminder rules you set: never before kickoff, never twice in a few days, never unapproved',
      'Pollers that fire exactly once per event',
      'Your existing CRM, or a simple one built around your process',
    ],
    tags: ['CRM APIs', 'Composio', 'Python', 'Claude'],
    proof: [P.onboarding, P.leadToDemo],
  },
  {
    id: 'voice-agents',
    group: 'build',
    title: 'Voice AI agents',
    shortName: 'voice agents',
    outcome: 'An agent that answers inbound calls, books appointments and takes after-hours intake straight into your CRM.',
    included: [
      'Call flows and answers written for your business, in your voice',
      'Booking against your real calendar',
      'After-hours intake captured as structured CRM records',
      'Escalation rules for when a person needs to call back',
      'Call logs and transcripts you can review',
    ],
    tags: ['Voice', 'Telephony', 'CRM APIs', 'Calendars'],
    proof: [],
  },
  {
    id: 'back-office',
    group: 'build',
    title: 'Document & back-office automation',
    shortName: 'back-office',
    outcome:
      'Invoices, receipts and contracts read, checked and filed into your accounting system or CRM without retyping.',
    included: [
      'Extraction from PDFs, scans and email attachments',
      'Validation rules and a review step for anything that does not match',
      'Filing into your accounting system, CRM or shared drive',
      'A log of every document handled and where it went',
    ],
    tags: ['Document AI', 'Python', 'Accounting APIs', 'CRM APIs'],
    proof: [
      {
        label: 'onboarding-factory',
        detail:
          'Proposals drafted from the call, staged for e-signature and filed into the CRM, with the owner reading everything before it goes out.',
        href: '/work/onboarding-factory',
      },
    ],
  },
  {
    id: 'sales-ops',
    group: 'build',
    title: 'Sales ops pipeline',
    shortName: 'sales ops',
    outcome: 'Call to proposal to e-signature to CRM to onboarding tasks to follow-ups, as one pipeline.',
    included: [
      'Proposals drafted from the sales call, every promise carried into scope',
      'E-signature and CRM stage changes triggered by the signature',
      'Onboarding tasks with due dates, and a kickoff email drafted for review',
      'Check-ins that flag what is waiting on you and draft polite reminders',
    ],
    tags: ['CRM APIs', 'E-signature', 'Composio', 'Claude'],
    proof: [P.onboarding, P.leadToDemo],
  },
  {
    id: 'mcp-integrations',
    group: 'build',
    title: 'Custom MCP servers & integrations',
    shortName: 'MCP + integrations',
    outcome:
      'Scoped, auditable access for your agents to your internal systems, plus the glue between tools that do not talk to each other.',
    included: [
      'MCP servers exposing only the actions your agents should have',
      'Read and write scopes, with writes logged',
      'API integrations between platforms that lack one',
      'Documentation your team can extend',
    ],
    tags: ['MCP', 'TypeScript', 'Python', 'APIs'],
    proof: [],
  },
  // ------------------------------------------------------------------ run
  {
    id: 'managed-ops',
    group: 'run',
    title: 'Managed agent ops',
    shortName: 'managed ops',
    outcome:
      'I host, monitor and maintain your agents on a retainer, including running the approval queue, so they keep working after launch.',
    included: [
      'Hosting on infrastructure you own, dashboards on a private network',
      'Failure and stall alerts, and a readable log for every run',
      'Approval queue operation for the writes that need a person',
      'Updates and fixes as your tools, APIs and models change',
    ],
    tags: ['Hosting', 'Monitoring', 'Tailscale', 'Docker'],
    proof: [P.foreman, P.deployer, P.tools],
  },
  {
    id: 'owner-assistant',
    group: 'run',
    title: 'Business owner AI assistant',
    shortName: 'owner assistant',
    outcome:
      'An assistant you message on Telegram or Slack that works from your own ICM workspace: morning brief, follow-ups, receipts and meeting prep.',
    included: [
      'Your ICM workspace: routing, job contracts, records and voice',
      'Chat on Telegram or Slack, allowlisted to you',
      'Scheduled jobs: a morning brief, follow-up drafts, receipts filing, meeting prep',
      'Budget caps and a dangerous-command guard',
    ],
    tags: ['ICM', 'Claude Agent SDK', 'Telegram', 'Slack'],
    proof: [P.icm],
  },
  // --------------------------------------------------------------- advise
  {
    id: 'workspace',
    group: 'advise',
    title: 'ICM workspace setup',
    shortName: 'ICM workspace',
    outcome:
      'Folder-structured context for your business that Claude, Codex or Gemini can walk and act on, so agents stop needing to be re-told.',
    included: [
      'A routing file that sends each request to the right folder',
      'One contract per recurring job: inputs, steps, output, done-check',
      'Templates and records beside the jobs that use them',
      'A walkthrough so your team can extend it',
    ],
    tags: ['ICM', 'Markdown', 'Claude', 'Codex'],
    proof: [P.icm],
  },
  {
    id: 'workflow-audit',
    group: 'advise',
    title: 'AI workflow audit',
    shortName: 'workflow audit',
    outcome:
      'A fixed-fee, one-to-two-week paid discovery that maps your processes and shows where AI pays back first.',
    included: [
      'A process map of how the work actually flows today',
      'Opportunities ordered by ROI, with what each would take to build',
      'A roadmap: what to build first, what to leave alone',
    ],
    tags: ['Discovery', 'Process mapping', 'Roadmap'],
    proof: [],
    links: [{ label: 'Try the ROI calculator', href: '/#roi' }],
  },
  {
    id: 'ai-coding-setup',
    group: 'advise',
    title: 'AI coding setup for dev teams',
    shortName: 'AI coding setup',
    outcome:
      'Claude Code and Codex set up for how your team ships: shared workflows, multi-model PR review and agent teams.',
    included: [
      'Claude Code and Codex configured for your repos and conventions',
      'Team workflows: planning, implementation and review loops',
      'Multi-model PR review with verification before anything is posted',
      'Agent teams: a lead plus workers coordinating on one change',
    ],
    tags: ['Claude Code', 'Codex', 'GitHub', 'Agent teams'],
    proof: [P.skills, P.pi],
  },
  {
    id: 'workshops',
    group: 'advise',
    title: 'Team AI workshops',
    shortName: 'workshops',
    outcome: 'Hands-on sessions where your team builds with AI on its own workflows, not toy examples.',
    included: [
      'A session plan built around your team’s real work',
      'Live building, with everyone at a keyboard',
      'Follow-up notes and the prompts and files from the session',
    ],
    tags: ['Training', 'Claude', 'Codex'],
    proof: [],
  },
];

export const getOffer = (id: OfferId): Offer => OFFERS.find((o) => o.id === id)!;

export const offersInGroup = (group: OfferGroupId): Offer[] => OFFERS.filter((o) => o.group === group);
