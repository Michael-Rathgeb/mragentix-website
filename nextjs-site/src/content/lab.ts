import type { ProjectLink } from './types';

/**
 * /lab content: the agent tooling Mike builds and runs for himself, plus small
 * public builds. Facts from .team/research (scout-2, verify, final-plan-v4 R2/R3).
 * Nothing private is linked: tools without a public repo say so instead of
 * linking. Third-party tools go in STACK_I_RUN, credited, never claimed.
 */

export type LabStatus =
  /** Public repo exists and can be linked. */
  | 'public'
  /** Write-up on /work. */
  | 'case-study'
  /** Built and in daily use; a public repo comes after a clean export. */
  | 'export-pending'
  /** Personal tool, not distributed. */
  | 'private'
  /** Public repo exists, but the link is withheld until a review clears. */
  | 'link-review';

export const LAB_STATUS_LABEL: Record<LabStatus, string> = {
  public: 'public repo',
  'case-study': 'case study',
  'export-pending': 'public repo coming soon',
  private: 'personal tool',
  'link-review': 'repo link after review',
};

export interface LabItem {
  id: string;
  name: string;
  kind: string;
  summary: string;
  details: string[];
  stack: string[];
  status: LabStatus;
  links: ProjectLink[];
}

export interface LabSection {
  id: string;
  eyebrow: string;
  title: string;
  lede: string;
  items: LabItem[];
}

const GH = 'https://github.com/Michael-Rathgeb';

export const LAB_SECTIONS: LabSection[] = [
  {
    id: 'agent-tooling',
    eyebrow: '// agent tooling',
    title: 'The harnesses I run my own work on.',
    lede: 'Templates, orchestrators and skills that let several models work one problem with clear roles and guard rails.',
    items: [
      {
        id: 'icm-template',
        name: 'ICM Assistant template',
        kind: 'methodology + runtime',
        summary:
          'A folder-structured "brain" plus a thin runtime: Telegram to the Claude Agent SDK, session rotation in SQLite, a dangerous-command hook, budget caps, cron and a Docker deploy.',
        details: [
          'The folders hold the context; the runtime stays at about 1.5k lines of Python',
          'Three parts: Brain (the folders), Runtime and Deploy',
          'The planned public template will use example contracts, not a real workspace',
        ],
        stack: ['Python', 'Claude Agent SDK', 'SQLite', 'Telegram', 'Docker'],
        status: 'export-pending',
        links: [{ label: 'Read the case study', href: '/work/icm-assistant', kind: 'writeup' }],
      },
      {
        id: 'pi-orchestrator',
        name: 'pi orchestrator + /council',
        kind: 'multi-model coding crew',
        summary:
          'Extensions for the pi coding agent that route coordinator, planner, critic, executor and reviewer roles to models from different labs, with /council running a structured debate between them.',
        details: [
          'Role registry decides which model plays which part',
          'Child agents are fenced by path allow-lists, verify commands and file locks',
          '/council: Claude, Codex and an arbiter debate in up to five read-only rounds',
        ],
        stack: ['TypeScript', 'pi coding agent'],
        status: 'case-study',
        links: [{ label: 'Read the case study', href: '/work/pi-orchestrator', kind: 'writeup' }],
      },
      {
        id: 'claude-skills',
        name: 'agent-team + inline-review',
        kind: 'Claude Code skills',
        summary:
          'agent-team spins up a lead plus worker agents from different model families that coordinate through shared files. inline-review runs a multi-agent PR review, then has skeptic agents and a second model re-check every finding before anything is posted.',
        details: [
          'agent-team: roles, an inbox per agent and a live task board, all plain files',
          'inline-review: reviewers by dimension, adversarial verification, one cross-model final pass',
          'inline-review never edits, commits or pushes code; it only posts the review',
        ],
        stack: ['Claude Code', 'Codex', 'Bash', 'Python'],
        status: 'export-pending',
        links: [],
      },
    ],
  },
  {
    id: 'tools',
    eyebrow: '// tools I build for myself',
    title: 'Small tools that keep the fleet visible.',
    lede: 'Terminal and menu-bar apps I use every day to see what my machines and agents are doing.',
    items: [
      {
        id: 'vpsmon',
        name: 'vpsmon',
        kind: 'terminal UI',
        summary:
          'A Go TUI that watches every host in an SSH config and the Docker containers on each, over plain SSH. No agent to install on the servers.',
        details: [
          'Fleet dashboard, per-host view and streaming container logs',
          'Start, stop and restart, each behind a confirm step',
          'About 1.6k lines of Go',
        ],
        stack: ['Go', 'SSH', 'Docker'],
        status: 'export-pending',
        links: [],
      },
      {
        id: 'agentop',
        name: 'agentop',
        kind: 'terminal UI',
        summary: '"top" for a machine and the coding agents running on it: system load next to every live agent session.',
        details: ['Live agent list alongside CPU and memory', 'Under 1k lines'],
        stack: ['Bun', 'OpenTUI', 'TypeScript'],
        status: 'export-pending',
        links: [],
      },
      {
        id: 'queue',
        name: 'Queue',
        kind: 'macOS menu-bar app',
        summary:
          'One menu-bar inbox for work that arrives from GitHub, Jira and ClickUp, so nothing waits in a tab I forgot to check.',
        details: ['Native Swift app', 'Built for my own workflow, not distributed'],
        stack: ['Swift', 'GitHub API', 'Jira API', 'ClickUp API'],
        status: 'private',
        links: [],
      },
    ],
  },
  {
    id: 'public-builds',
    eyebrow: '// public builds',
    title: 'Built in the open.',
    lede: 'Folder-as-program builds: a coding agent reads the folder and does the job, step by step.',
    items: [
      {
        id: 'onboarding-factory',
        name: 'onboarding-factory',
        kind: 'client onboarding pipeline',
        summary:
          'Call to proposal to an owner-approved e-signature, then CRM, tasks and an email draft. Each step is one sentence to the agent.',
        details: ['The owner signs off before anything is sent', 'One folder: no database, no subscription'],
        stack: ['Claude Code', 'Markdown'],
        status: 'public',
        links: [
          { label: 'Read the case study', href: '/work/onboarding-factory', kind: 'writeup' },
          { label: 'View source', href: `${GH}/onboarding-factory`, kind: 'repo' },
        ],
      },
      {
        id: 'agent-deployer',
        name: 'Agent Deployer',
        kind: 'deployment guide for agents',
        summary:
          'Walks a coding agent through deploying a self-hosted agent to a VPS. Both VPS paths were run end to end on 2026‑09‑19; other paths are marked as not yet run.',
        details: ['MIT licensed', 'Only the tested paths are claimed as verified'],
        stack: ['Claude Code', 'Markdown', 'VPS'],
        status: 'public',
        links: [
          { label: 'Read the case study', href: '/work/agent-deployer', kind: 'writeup' },
          { label: 'View source', href: `${GH}/7-Figure-CEO`, kind: 'repo' },
        ],
      },
      {
        id: 'diagnostician',
        name: 'Silent fleet diagnostician',
        kind: 'folder-based diagnostician',
        summary:
          'Drop it into a Claude project and it works an automation fleet that has quietly stopped producing, down to the single most likely root cause.',
        details: ['Built from real, anonymized incidents', 'Ends with one root cause, not a list of guesses'],
        stack: ['Claude', 'Markdown'],
        // Repo is public; link withheld until the re-identification review in final-plan-v4 F5 is done.
        status: 'link-review',
        links: [],
      },
    ],
  },
];

export interface StackCredit {
  name: string;
  /** What it is, in the project's own terms. */
  what: string;
  href?: string;
}

/** Third-party tools Mike runs or learned from. Credited, never claimed. */
export const STACK_I_RUN: StackCredit[] = [
  { name: 'Claude Code', what: 'Anthropic’s coding agent', href: 'https://www.anthropic.com/claude-code' },
  { name: 'Codex', what: 'OpenAI’s coding agent', href: 'https://openai.com/codex' },
  { name: 'pi', what: 'open-source coding agent my orchestrator extends', href: 'https://www.npmjs.com/package/@earendil-works/pi-coding-agent' },
  { name: 'Hermes Agent', what: 'self-hosted agent by Nous Research', href: 'https://github.com/NousResearch/hermes-agent' },
  { name: 'OpenClaw', what: 'self-hosted personal agent' },
  { name: 'Archon', what: 'open-source AI coding workflow engine', href: 'https://github.com/coleam00/Archon' },
  { name: 'gg-framework', what: 'TypeScript LLM framework I learned from', href: 'https://github.com/KenKaiii/gg-framework' },
  { name: 'pi-vs-claude-code', what: 'pi extension examples I learned from', href: 'https://github.com/disler/pi-vs-claude-code' },
  { name: 'icm-architect', what: 'ICM workspace skill', href: 'https://github.com/RinDig/icm-architect' },
];
