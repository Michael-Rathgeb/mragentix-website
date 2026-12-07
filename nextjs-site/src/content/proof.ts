/**
 * Proof register for the homepage proof section.
 *
 * Every item must be checkable: a fact read from code, a live public repo, or a
 * deployed system, with the date it was last verified. No marketing figures.
 * Foreman job counts are file counts until DB-confirmed, so they stay out.
 */

export type ProofKind = 'case-study' | 'public-build';

export interface ProofItem {
  id: string;
  kind: ProofKind;
  /** Short headline value, e.g. "13 agents". Must be a verified fact. */
  stat: string;
  /** One-sentence claim, plain language, no em dashes. */
  claim: string;
  project: string;
  /** Where the claim was verified (repo, code path, live system). Not rendered. */
  source: string;
  /** ISO date the claim was last verified. */
  verified: string;
  /** Internal case study (/work/[slug]) or public URL. */
  href: string;
  /** True when the claim involves a client and written consent is on file. */
  consent: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** Written consent to publish. Unconsented quotes never render. */
  consent: boolean;
  /** ISO date consent was received. */
  consentDate: string;
}

export const PROOF: ProofItem[] = [
  {
    id: 'foreman-instances',
    kind: 'case-study',
    stat: '2 instances',
    claim:
      'Foreman, my control plane over headless Claude Code and Codex, runs as two deployed instances with a human-approval queue in front of risky external writes.',
    project: 'Foreman',
    source: 'Read-only live inventory of both hosts (scout-3 §A-B)',
    verified: '2026-10-02',
    href: '/work/foreman',
    consent: false,
  },
  {
    id: 'site-factory-exactly-once',
    kind: 'case-study',
    stat: 'Exactly once',
    claim:
      'The lead-to-demo agent pipeline fires each run exactly once: edge-triggered, claimed by a status flip, keyed on an idempotent slug.',
    project: 'Lead-to-demo agent pipeline',
    source: 'icm-10-page-build poller contract commit (2026-08-25)',
    verified: '2026-10-02',
    href: '/work/site-factory',
    consent: false,
  },
  {
    id: 'icm-runtime-size',
    kind: 'case-study',
    stat: '~1.5k lines',
    claim:
      'ICM Assistant keeps the runtime thin: about 1.5k lines of Python with budget caps and a dangerous-command hook. Its behavior lives in markdown contracts.',
    project: 'ICM Assistant',
    source: 'wc -l icm-assistant/runtime/*.py = 1,552',
    verified: '2026-10-02',
    href: '/work/icm-assistant',
    consent: false,
  },
  {
    id: 'pi-orchestrator-roles',
    kind: 'case-study',
    stat: '~5.2k lines',
    claim:
      'The pi orchestrator routes planner, critic, executor and reviewer roles to different model labs, guarded by path allow-lists and file locks.',
    project: 'pi orchestrator + /council',
    source: 'wc -l orchestrator/*.ts council/index.ts = 5,186',
    verified: '2026-10-02',
    href: '/work/pi-orchestrator',
    consent: false,
  },
  {
    id: 'agent-deployer-paths',
    kind: 'public-build',
    stat: '2 paths tested',
    claim:
      'Agent Deployer walks a coding agent through deploying a self-hosted agent to a VPS. Both VPS paths were run end to end on 2026-09-19.',
    project: 'Agent Deployer',
    source: 'Public MIT repo README :1-25 (other paths marked unrun)',
    verified: '2026-09-19',
    href: '/work/agent-deployer',
    consent: false,
  },
  {
    id: 'onboarding-factory-public',
    kind: 'public-build',
    stat: 'Public repo',
    claim:
      'onboarding-factory takes a call to a proposal, an owner-approved e-signature, CRM, tasks and an email draft. The code is public.',
    project: 'onboarding-factory',
    source: 'gh repo view Michael-Rathgeb/onboarding-factory: PUBLIC, non-fork',
    verified: '2026-10-03',
    href: 'https://github.com/Michael-Rathgeb/onboarding-factory',
    consent: false,
  },
];

/** Only quotes with written consent go here. None yet. */
export const TESTIMONIALS: Testimonial[] = [];

export const publishedTestimonials = (): Testimonial[] =>
  TESTIMONIALS.filter((t) => t.consent && t.consentDate);
