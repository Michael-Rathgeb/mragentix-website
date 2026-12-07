import type { ClientWork, Project } from './types';

/**
 * Projects and case studies. Everything here was built by Mike; third-party
 * upstreams get `upstreamCredit`. Never add client/prospect names, customer data,
 * Locafy private-repo code, IPs/hostnames, ticket IDs or unconfirmed metrics.
 *
 * Seeded from the old hardcoded list in components/projects.tsx. Entries with
 * status 'draft' are stubs that build-content fills in (T15/T16) and then flips
 * to 'published'.
 */

const GH = 'https://github.com/Michael-Rathgeb';

export const PROJECTS: Project[] = [
  {
    slug: 'foreman',
    title: 'Foreman',
    tagline: 'A self-hosted control plane over headless Claude Code and Codex.',
    summary:
      'Foreman schedules, runs and audits headless coding-agent jobs: PR reviews, daily summaries, task-board digests and pipeline triggers. Anything that writes to the outside world either clears a risk check or waits in an approval queue, and every external write is logged.',
    role: 'Designed, built and runs it',
    period: '2026',
    stack: ['Python', 'FastAPI', 'SQLite', 'APScheduler', 'Claude Code', 'Codex', 'systemd', 'Tailscale'],
    highlights: [
      'Job server spawns headless agent workers with a concurrency cap',
      'In-process scheduler fires crons and pollers (CRM bookings, task board, PR reviews)',
      'Risk-tiered approval queue in front of external writes, plus an outbound audit log',
      'Reserved PR-review lane so reviews never queue behind long jobs',
      'Two deployed instances, dashboard reachable on the private network only',
    ],
    problem:
      'Coding agents are good at real work: reviewing a PR, summarizing a day, building a demo. Run by hand, though, they need a person to start them, watch them and decide whether the output is safe to send. That doesn’t scale past a few jobs a day, and an agent that can post to GitHub or message a client without a check is a liability.',
    approach: [
      'Keep the control plane dumb and reliable. All intelligence lives in agent skills; Foreman only adds a job server, a scheduler and a dashboard.',
      'Spawn each job as a headless Claude Code or Codex worker with its own log, under a worker cap, with one lane held back for PR reviews.',
      'Trigger work from crons and pollers instead of people: a booked call, a task moving on the board, a PR waiting for review.',
      'Gate external writes by risk. A PR review with zero or low-severity findings can auto-post when that switch is on. Anything higher files an approval, and a human clicks Approve & post.',
      'Dedupe PR reviews on repo, PR number and head commit, so a poller firing twice never reviews the same code twice.',
      'Bind the dashboard to the private tailnet only, and alert on failures and stalled jobs.',
    ],
    architecture: {
      summary:
        'Triggers feed a job server that spawns headless agent workers. Their output passes a risk check: low-risk writes post with an audit row, everything else waits for a human in the approval queue.',
      nodes: [
        { id: 'cron', label: 'Crons', detail: 'daily summaries, digests, demo takedown', group: 'input' },
        { id: 'pollers', label: 'Pollers', detail: 'CRM booked, task board, PR review', group: 'input' },
        { id: 'dash', label: 'Dashboard', detail: 'manual trigger, tailnet only', group: 'input' },
        { id: 'server', label: 'Job server', detail: 'FastAPI + SQLite, worker cap', group: 'core' },
        { id: 'workers', label: 'Agent workers', detail: 'headless Claude Code / Codex', group: 'core' },
        { id: 'risk', label: 'Risk check', detail: 'finding severity / write type', group: 'core' },
        { id: 'queue', label: 'Approval queue', detail: 'human approves and posts', group: 'output' },
        { id: 'audit', label: 'Outbound audit log', detail: 'every external write', group: 'output' },
        { id: 'ext', label: 'External systems', detail: 'GitHub, chat, CRM', group: 'output' },
      ],
      edges: [
        { from: 'cron', to: 'server', label: 'enqueue' },
        { from: 'pollers', to: 'server', label: 'enqueue (deduped)' },
        { from: 'dash', to: 'server', label: 'enqueue' },
        { from: 'server', to: 'workers', label: 'spawn' },
        { from: 'workers', to: 'risk', label: 'result' },
        { from: 'risk', to: 'audit', label: 'low risk: auto-post' },
        { from: 'risk', to: 'queue', label: 'medium+' },
        { from: 'queue', to: 'audit', label: 'approved' },
        { from: 'audit', to: 'ext', label: 'write' },
      ],
    },
    outcomes: [
      {
        claim: 'Runs as two deployed instances: a general agent box and one dedicated to a lead-to-demo agent pipeline.',
        source: 'scout-3 §A-B read-only live inventory (systemd user units on both hosts)',
        verified: '2026-10-02',
      },
      {
        claim: 'Every external write goes through the outbound audit log. Higher-risk PR reviews wait for human approval.',
        source: 'foreman README "The PR-review pipeline"; routes/approvals.py (final-plan-v4 R3)',
        verified: '2026-10-02',
      },
      {
        claim: 'The dashboard is bound to the private tailnet address only, never the public interface.',
        source: 'scout-3 §A (ss -ltn: uvicorn bound to tailnet IP)',
        verified: '2026-10-02',
      },
    ],
    // Private repo: no link until a sanitized public version passes the publication gate.
    links: [],
    metric: { value: '2', label: 'deployed instances' },
    featured: false,
    showOnHome: true,
    status: 'published',
    clientConsent: false,
  },
  {
    slug: 'multi-tenant-saas-platform',
    title: 'Multi-tenant SaaS platform',
    tagline: 'Tenancy, permissions and billing across a whole company tree, with real-time messaging. Built by Mike, used by Locafy.',
    summary:
      'A full-stack, multi-tenant SaaS platform Mike built end to end, used by Locafy. A Nuxt 4 app (a backend-for-frontend running on Cloudflare’s edge) talks to a Laravel 12 API that owns tenancy, permissions and billing across an entire company tree, with real-time messaging over WebSockets.',
    role: 'Designed and built end to end',
    period: '2026',
    stack: ['Nuxt 4', 'Laravel 12', 'Cloudflare', 'Stripe', 'Reverb', 'AWS S3'],
    highlights: [
      'Multi-tenant by design: company → child companies → users, with role & permission RBAC',
      'Backend-for-frontend split: Nuxt 4 at the edge, Laravel 12 API behind it',
      'Unified communications: threaded messaging, notifications & action items, real-time over WebSockets',
      'Billing & catalog: Stripe checkout, product catalog, coupons & full order lifecycle',
    ],
    problem:
      'A business with many accounts under one roof needs a single platform where every user sees exactly the companies they are allowed to see, from head office down to one account, and where messaging, billing and reporting all respect that same boundary.',
    approach: [
      'Split the system in two: a Laravel 12 API owns the data, permissions and billing, and a Nuxt 4 app acts as a backend-for-frontend at the edge on Cloudflare.',
      'Model tenancy as a tree (company, child companies, users) and enforce role and permission checks in the API, not the UI.',
      'Push messages, notifications and action items in real time over WebSockets (Laravel Reverb).',
      'Run catalog, checkout, coupons and the order lifecycle through Stripe, with media stored in S3.',
    ],
    architecture: {
      summary:
        'Browsers talk to a Nuxt backend-for-frontend on Cloudflare. It calls a Laravel API that owns tenancy, RBAC and billing, with real-time events over Reverb and integrations out to Stripe, S3 and other platforms.',
      nodes: [
        { id: 'browser', label: 'Browser', detail: 'users across a company tree', group: 'input' },
        { id: 'bff', label: 'Nuxt 4 BFF', detail: 'Cloudflare edge', group: 'core' },
        { id: 'api', label: 'Laravel 12 API', detail: 'tenancy, RBAC, billing', group: 'core' },
        { id: 'reverb', label: 'Reverb', detail: 'WebSockets', group: 'core' },
        { id: 'stripe', label: 'Stripe', detail: 'checkout, coupons, orders', group: 'output' },
        { id: 's3', label: 'S3', detail: 'media', group: 'output' },
        { id: 'ext', label: 'Platform integrations', detail: 'server-side only', group: 'output' },
      ],
      edges: [
        { from: 'browser', to: 'bff' },
        { from: 'bff', to: 'api', label: 'API calls' },
        { from: 'api', to: 'reverb', label: 'events' },
        { from: 'reverb', to: 'browser', label: 'real-time' },
        { from: 'api', to: 'stripe' },
        { from: 'api', to: 's3' },
        { from: 'api', to: 'ext' },
      ],
    },
    outcomes: [
      {
        claim: 'Built and shipped end to end (architecture, backend, frontend, deployment) and in production use at Locafy.',
        source: 'socials/profile-rework.md:22-27 (Mike-approved public wording); mine.md §1',
        verified: '2026-10-02',
      },
      {
        claim: 'Stripe billing is live in production.',
        source: 'mine.md:52-54 (Stripe connector in prod 2026-09-03)',
        verified: '2026-10-02',
      },
    ],
    // No repo link: the code lives in Locafy's private repos and is never published.
    links: [],
    metric: { value: 'Full-stack', label: 'multi-tenant SaaS' },
    featured: true,
    showOnHome: true,
    status: 'published',
    clientConsent: false,
  },
  {
    slug: 'icm-assistant',
    title: 'ICM Assistant',
    tagline: 'A folder-structured brain plus a thin agent runtime.',
    summary:
      'Folder-structured "brain" plus a thin runtime of about 1.5k lines of Python: Telegram to the Claude Agent SDK, session rotation in SQLite, a dangerous-command hook, budget caps, cron and a Docker deploy.',
    role: 'Designed, built and runs it',
    period: '2026',
    stack: ['Python', 'Claude Agent SDK', 'SQLite', 'Telegram', 'Docker', 'supercronic'],
    highlights: [
      'Behavior lives in markdown: routing in CLAUDE.md, one CONTEXT.md contract per job',
      'Runtime is plumbing only, about 1.5k lines of Python',
      'Allowlisted chat, dangerous-command hook, budget, turn and time caps',
      'Chat and scheduler run as two services over one shared workspace',
    ],
    problem:
      'Most personal AI assistants put their behavior in code or a long system prompt. Changing what they do means a redeploy, and nobody can read the whole thing. I wanted an assistant whose behavior I could read and edit as files, with hard limits on what it can run and spend.',
    approach: [
      'Split it into three layers: Brain (the workspace folders), Runtime (plumbing) and Deploy (containers).',
      'Put everything behavioral in the Brain. CLAUDE.md routes a request to a folder, and that folder’s CONTEXT.md says what to read, what to do and what done looks like.',
      'Keep the Runtime free of behavior. It bridges Telegram to the Claude Agent SDK started inside the workspace, persists sessions in SQLite, and rotates them before context goes stale.',
      'Fail closed: only allowlisted senders get through, a hook blocks dangerous shell commands, and every message has budget, turn and time limits.',
      'Run scheduled jobs headless against their contract. The cron line is just the trigger, and a missed morning brief is caught up on restart.',
      'Use git as the sync layer between laptop and server, with a shared lock so the workspace never has two writers.',
    ],
    architecture: {
      summary:
        'Telegram messages and cron triggers both land in the runtime, which starts an agent inside the workspace. The agent routes through folder contracts, and results come back to chat as text or files.',
      nodes: [
        { id: 'tg', label: 'Telegram', detail: 'allowlisted senders', group: 'input' },
        { id: 'cron', label: 'Scheduler', detail: 'cron triggers', group: 'input' },
        { id: 'runtime', label: 'Runtime', detail: '~1.5k lines Python, guardrails', group: 'core' },
        { id: 'sessions', label: 'Sessions', detail: 'SQLite, rotated', group: 'core' },
        { id: 'agent', label: 'Agent', detail: 'Claude Agent SDK, cwd = workspace', group: 'core' },
        { id: 'brain', label: 'Brain', detail: 'CLAUDE.md + CONTEXT.md contracts', group: 'output' },
        { id: 'deliver', label: 'Delivery', detail: 'replies and files back to chat', group: 'output' },
      ],
      edges: [
        { from: 'tg', to: 'runtime', label: 'message' },
        { from: 'cron', to: 'runtime', label: 'run pipeline' },
        { from: 'runtime', to: 'sessions', label: 'resume / rotate' },
        { from: 'runtime', to: 'agent', label: 'start' },
        { from: 'agent', to: 'brain', label: 'route + execute contract' },
        { from: 'agent', to: 'deliver', label: 'result' },
      ],
    },
    outcomes: [
      {
        claim: 'The runtime is about 1.5k lines of Python with no assistant behavior in it. What the assistant does lives in markdown contracts.',
        source: 'verify.md: find icm-assistant/runtime -name "*.py" | xargs wc -l = 1,552',
        verified: '2026-10-02',
      },
      {
        claim: 'Runs daily as a two-service Docker deploy (chat + scheduler) sharing one workspace.',
        source: 'icm-assistant README.md, deploy/docker-compose.yml (scout-2 §4)',
        verified: '2026-10-02',
      },
    ],
    // Private repo (holds personal data). Public template repo pending the publication gate.
    links: [],
    metric: { value: '~1.5k', label: 'lines of runtime' },
    featured: false,
    showOnHome: true,
    status: 'published',
    clientConsent: false,
  },
  {
    slug: 'site-factory',
    title: 'Lead-to-demo agent pipeline',
    tagline: 'An event-driven agent pipeline with an exactly-once poller contract.',
    summary:
      'A booked call or a new task card triggers a multi-stage agent pipeline that builds a personalized demo, runs it through QA, delivers it and expires it on schedule. The interesting part is the poller contract: every lead is built exactly once, no matter how often the pollers fire.',
    role: 'Designed and built it',
    period: '2026',
    stack: ['Foreman', 'Claude Code', 'Python', 'ICM workspace', 'CRM + task-board APIs'],
    highlights: [
      'Booked call or task-board card starts a run, with no one pressing a button',
      'Staged agent pipeline: brief, build, QA, delivery',
      'Results are written back onto the CRM contact and taken down on a schedule',
      'Exactly-once poller contract: edge-triggered, claim by status flip, idempotent slug',
    ],
    problem:
      'Pollers are the simplest way to react to events in tools that do not send webhooks, but they are easy to get wrong. One that fires twice does the work twice; one that misses a change does nothing. For a pipeline that spends real agent time per lead, both failures cost money.',
    approach: [
      'Write the pipeline as an ICM workspace: each stage (brief, build, QA, delivery) is a folder with its own contract, run headless by Foreman.',
      'Trigger from two places: a CRM poller that sees a newly booked call, and a task-board poller that sees a new card.',
      'Fire on the transition, not the state. A record that is still "booked" on the next poll does nothing.',
      'Claim work by flipping its status before building, so a second poller run finds nothing to claim.',
      'Key every run on an idempotent slug, so a retry overwrites the same output instead of creating another.',
      'Write the result links back onto the CRM contact at delivery, and let a daily takedown job expire old output.',
    ],
    architecture: {
      summary:
        'Two pollers watch for edge transitions and claim a lead by flipping its status. Foreman runs the ICM pipeline for that slug, then delivery writes links back to the CRM and a takedown cron expires the output later.',
      nodes: [
        { id: 'crm', label: 'CRM poller', detail: 'call booked', group: 'input' },
        { id: 'board', label: 'Task-board poller', detail: 'card created', group: 'input' },
        { id: 'claim', label: 'Claim', detail: 'edge-triggered, status flip', group: 'core' },
        { id: 'pipeline', label: 'ICM pipeline', detail: 'brief, build, QA', group: 'core' },
        { id: 'deliver', label: 'Delivery', detail: 'links onto the CRM contact', group: 'output' },
        { id: 'takedown', label: 'Takedown cron', detail: 'scheduled expiry', group: 'output' },
      ],
      edges: [
        { from: 'crm', to: 'claim', label: 'transition' },
        { from: 'board', to: 'claim', label: 'transition' },
        { from: 'claim', to: 'pipeline', label: 'idempotent slug' },
        { from: 'pipeline', to: 'deliver', label: 'QA passed' },
        { from: 'deliver', to: 'takedown', label: 'scheduled expiry' },
      ],
    },
    outcomes: [
      {
        claim: 'Runs on its own Foreman instance dedicated to this pipeline.',
        source: 'scout-3 §B (second instance, icm-10-page-build checkout)',
        verified: '2026-10-02',
      },
      {
        claim: 'The poller contract is designed for exactly-once firing: edge-triggered transitions, claim by status flip and an idempotent slug.',
        source: 'icm-10-page-build commit 28a6b7e (2026-08-25), scout-3 §B',
        verified: '2026-10-02',
      },
      {
        claim: 'Demo links are written onto the CRM contact at delivery, and a daily cron takes old demos down.',
        source: 'foreman HEAD 50edeb9 message; crons.seed.yaml demo-takedown (scout-3 §A)',
        verified: '2026-10-02',
      },
    ],
    // Private repo; prospect demos and lead data are never shown.
    links: [],
    metric: { value: 'Exactly once', label: 'poller contract' },
    featured: false,
    showOnHome: true,
    status: 'published',
    clientConsent: false,
  },
  {
    slug: 'weekly-rate-report',
    title: 'Weekly rate report on autopilot',
    tagline: 'A mortgage team’s weekly market report: drafted by an agent, checked by code, published on a schedule.',
    summary:
      'A loan officer wanted a weekly page that tells clients and real estate agents where mortgage rates stand and why. An agent drafts it every Friday from primary data sources, a verifier checks every number on the page against the data, and it publishes to the client’s WordPress site on Monday morning. The client’s own scoring rules stay the source of truth, and a person is only pulled in when a check fails.',
    role: 'Designed, built and runs it',
    period: '2026',
    stack: ['Foreman', 'Claude Code', 'Python', 'WordPress', 'FRED API', 'JSON-LD'],
    highlights: [
      'Friday agent run researches the week and writes the draft; Monday job re-pulls final rates and publishes',
      'Every rate, APR, yield and the score on the page is checked against the data before it can go live',
      'The client’s own scoring and rules modules compute the score, so both systems always agree',
      'Each edition gets a dated archive page, FAQ structured data and a full source list',
      'Failures stop the publish and message a person; last week’s page stays up',
    ],
    problem:
      'A weekly market report is easy to start and hard to keep going. Someone has to pull rates from several sources every week, work out what moved and why, write it in plain language, stay inside mortgage advertising rules and get it on the site at the same time every Monday. Miss a week or publish a wrong number and the report loses the trust it was built to earn.',
    approach: [
      'Split the work by what each part is good at. Scripts fetch the numbers and do the math; the agent researches the week and writes the explanation around them; a verifier decides whether the result may publish.',
      'Pull data from primary sources: locked-loan rate indices and Treasury yields through public data APIs, the weekly industry survey for jumbo loans, and official inflation releases. The agent is not allowed to type a rate into the page.',
      'Run the client’s own scoring and rules code unchanged, and pull his repository before every run, so the score on the site always matches the one in his emails and social posts.',
      'Draft on Friday evening with preliminary rates. On Monday morning a second job re-fetches the final figures, rebuilds the page, runs the checks and publishes without anyone touching it.',
      'Make failure boring. If a source is missing or a check fails, nothing is published, last week’s page stays live and a message goes out saying exactly what broke.',
      'Handle the odd weeks in code: holiday weeks with no rate data, late government releases and months where an agency published nothing.',
      'Publish for search and answer engines as well as people: a dated archive page per edition, Article and FAQ structured data, and every source listed at the bottom.',
    ],
    architecture: {
      summary:
        'Scheduled jobs on Foreman fetch market data and the client’s rules. An agent writes the draft, a build step merges prose with computed numbers, and a verifier gates the publish to WordPress and the dated archive.',
      nodes: [
        { id: 'sources', label: 'Data sources', detail: 'rate indices, Treasury, surveys, CPI', group: 'input' },
        { id: 'rules', label: 'Client rules repo', detail: 'score, APR and judgment rules', group: 'input' },
        { id: 'friday', label: 'Friday draft', detail: 'agent researches and writes', group: 'core' },
        { id: 'monday', label: 'Monday refresh', detail: 're-fetch final rates, rebuild', group: 'core' },
        { id: 'verify', label: 'Verifier', detail: 'every number against the data', group: 'core' },
        { id: 'site', label: 'WordPress page', detail: 'live report', group: 'output' },
        { id: 'archive', label: 'Dated archive', detail: 'one page per edition', group: 'output' },
        { id: 'alert', label: 'Alert', detail: 'message on any failure', group: 'output' },
      ],
      edges: [
        { from: 'sources', to: 'friday', label: 'facts sheet' },
        { from: 'rules', to: 'friday', label: 'score rules' },
        { from: 'friday', to: 'monday', label: 'draft' },
        { from: 'sources', to: 'monday', label: 'final rates' },
        { from: 'monday', to: 'verify', label: 'rendered page' },
        { from: 'verify', to: 'site', label: 'pass' },
        { from: 'site', to: 'archive', label: 'sync' },
        { from: 'verify', to: 'alert', label: 'fail: nothing published' },
      ],
    },
    outcomes: [
      {
        claim: 'Eleven weekly editions published since late September 2026, each with its own dated archive page.',
        source: 'Foreman ~/rate-report/data/*/published.json (11 files, 2026-09-25 to 2026-12-04)',
        verified: '2026-12-07',
      },
      {
        claim: 'The Monday publish runs unattended: it re-fetches final rates, rebuilds, verifies and publishes, and stops with a message if any check fails.',
        source: 'Foreman crons refresh-rate-report and refresh-rate-report-retry; template-v2/refresh_v2.py',
        verified: '2026-12-07',
      },
      {
        claim: 'The score on the site is computed by the client’s own scoring code, and his repository is pulled before every run.',
        source: 'rate-report repo sync script and the client modules it runs; STATUS.md handoff record',
        verified: '2026-12-07',
      },
      {
        claim: 'A holiday week with no rate data was handled by a code change the same morning, and the edition still published that day.',
        source: 'STATUS.md 2026-12-07 entry (prior-week holiday fix, Dec 4 edition)',
        verified: '2026-12-07',
      },
    ],
    // Client work: no live link or client name until written consent is on file.
    links: [],
    metric: { value: '11', label: 'weekly editions published' },
    featured: false,
    showOnHome: true,
    status: 'published',
    clientConsent: false,
  },
  {
    slug: 'pi-orchestrator',
    title: 'pi orchestrator + /council',
    tagline: 'A policy-gated multi-model coding crew.',
    summary:
      'Routes planner, critic, executor and reviewer roles to different model labs, guarded by path allow-lists and file locks.',
    role: 'Designed and built it',
    period: '2026',
    stack: ['TypeScript', 'pi SDK', 'Claude', 'Codex', 'Kimi', 'GLM'],
    highlights: [
      'Role registry maps each job (plan, critique, build, integrate, review, test) to a model profile',
      'Cross-lab review is policy: every change gets an OpenAI and a non-OpenAI reviewer',
      'Child guard: path allow-lists, verify commands and a mutating flag per worker',
      'File locks so two workers never edit the same file',
      '/council: Claude and Codex debate a question for up to five rounds, an arbiter decides',
    ],
    problem:
      'One model writing, checking and approving its own code shares its own blind spots. Running several agents at once without rules is worse: they edit the same files, wander outside the task and report success without proof.',
    approach: [
      'Define roles, not agents. A JSON registry maps coordinator, planner, plan-critic, frontend and backend builders, integrator, test and review profiles to models from different labs, each with its own prompt. Frontend work routes to one pool of models, backend to another.',
      'Send the plan to a critic before anything executes. Make cross-lab review a policy switch, not a habit: one OpenAI reviewer and one from another lab, with at most two repair cycles.',
      'Spawn every executor as a guarded child: an allow-list of paths it may touch, a verify command it must pass, and a flag for whether it may write at all.',
      'Take a file lock before any edit, so parallel workers cannot collide.',
      'For decisions rather than code, run /council: read-only Claude and Codex agents argue a question over one to five rounds and an arbiter writes the verdict.',
    ],
    architecture: {
      summary:
        'A coordinator turns a task into a plan, a critic from another lab reviews it, and guarded executor children carry it out under path allow-lists and file locks before an integrator and reviewer close it out.',
      nodes: [
        { id: 'task', label: 'Task', group: 'input' },
        { id: 'coord', label: 'Coordinator', detail: 'role registry', group: 'core' },
        { id: 'planner', label: 'Planner', group: 'core' },
        { id: 'critic', label: 'Plan critic', detail: 'different model lab', group: 'core' },
        { id: 'exec', label: 'Executors', detail: 'child guard + file locks', group: 'core' },
        { id: 'integrate', label: 'Integrator', group: 'output' },
        { id: 'review', label: 'Reviewer + tests', group: 'output' },
      ],
      edges: [
        { from: 'task', to: 'coord' },
        { from: 'coord', to: 'planner', label: 'route' },
        { from: 'planner', to: 'critic', label: 'plan' },
        { from: 'critic', to: 'exec', label: 'approved plan' },
        { from: 'exec', to: 'integrate', label: 'verified changes' },
        { from: 'integrate', to: 'review' },
      ],
    },
    outcomes: [
      {
        claim: 'About 5.2k lines of TypeScript across the orchestrator and /council extensions.',
        source: 'verify.md: wc -l orchestrator/*.ts council/index.ts = 5,186',
        verified: '2026-10-02',
      },
      {
        claim: 'Routes roles across four model families (Claude, Codex, Kimi and GLM), with cross-lab review required by policy.',
        source: 'scout-2 §1; ~/.pi/agent/orchestrator/roles.json policy.requireCrossLabReview=true, maxRepairCycles=2',
        verified: '2026-10-02',
      },
    ],
    // Local only today; public repo pending the publication gate (excludes the third-party guidance port).
    links: [],
    metric: { value: '~5.2k', label: 'lines of TypeScript' },
    featured: false,
    showOnHome: false,
    status: 'published',
    clientConsent: false,
  },
  {
    slug: 'workers-data-platform',
    title: 'Multi-tenant data platform on Cloudflare Workers',
    tagline: 'Tenant data, reporting and background jobs with no servers to run. Built by Mike, used by Locafy.',
    summary:
      'A multi-tenant data and reporting platform that runs entirely on Cloudflare: TanStack Start on Workers, D1 with Drizzle for tenant data, Workflows for background jobs and Durable Objects for coordinated state. No servers to run, and every deploy is cut from a version tag.',
    role: 'Designed and built it',
    period: '2026',
    stack: ['TanStack Start', 'Cloudflare Workers', 'D1', 'Drizzle', 'Cloudflare Workflows', 'Durable Objects', 'pnpm'],
    highlights: [
      'Tenant-aware from the first table: every record belongs to an account',
      'Edge-native: Workers, D1, Workflows and Durable Objects, no servers to run',
      'Long-running jobs move to Workflows instead of blocking a request',
      'White-label reports rendered per tenant',
      'Tag-driven deploys with a CI gate on every push',
    ],
    problem:
      'A data product with many tenants needs heavy background jobs, per-tenant reports and a fast UI, without a fleet of servers to patch or a single box that falls over when a big job runs.',
    approach: [
      'Build one multi-tenant app from the start: every dataset, job and report is scoped to a tenant.',
      'Run the whole stack on Cloudflare. TanStack Start renders on Workers, and D1 with Drizzle holds the data close to it.',
      'Use Cloudflare Workflows for long-running background work and Durable Objects where state has to be coordinated, so nothing depends on a single server staying up.',
      'Render white-label reports per tenant from the same data the app shows.',
      'Ship with tag-driven deploys (a version tag goes to production, a moving staging tag goes to staging) and a CI check that gates every push.',
    ],
    architecture: {
      summary:
        'A TanStack Start app on Workers serves every tenant from D1. Background work runs as Cloudflare Workflows, coordinated state lives in Durable Objects, and reports render from the same tenant data.',
      nodes: [
        { id: 'users', label: 'Tenants', detail: 'account teams', group: 'input' },
        { id: 'app', label: 'TanStack Start', detail: 'Cloudflare Workers', group: 'core' },
        { id: 'd1', label: 'D1 + Drizzle', detail: 'tenant data', group: 'core' },
        { id: 'wf', label: 'Workflows', detail: 'background jobs', group: 'core' },
        { id: 'do', label: 'Durable Objects', detail: 'coordinated state', group: 'core' },
        { id: 'reports', label: 'White-label reports', group: 'output' },
      ],
      edges: [
        { from: 'users', to: 'app' },
        { from: 'app', to: 'd1', label: 'read/write' },
        { from: 'app', to: 'wf', label: 'start job' },
        { from: 'wf', to: 'do', label: 'coordinate' },
        { from: 'wf', to: 'd1', label: 'results' },
        { from: 'app', to: 'reports', label: 'render' },
      ],
    },
    outcomes: [
      {
        claim: 'Live in production, deployed by version tag with a CI gate on every push.',
        source: 'icm-assistant workspace project record for this platform; mine.md:52',
        verified: '2026-10-03',
      },
    ],
    // No repo link: Locafy private repo.
    links: [],
    metric: { value: 'Edge-native', label: 'Workers + D1' },
    featured: false,
    showOnHome: false,
    status: 'published',
    clientConsent: false,
  },
  {
    slug: 'onboarding-factory',
    title: 'onboarding-factory',
    tagline: 'Call to proposal to e-signature to CRM, with the owner in the loop.',
    summary:
      'A folder your AI agent runs that turns a sales call into a signed client with a running onboarding: a proposal drafted from the call, e-signature, CRM updated, a task list with due dates and a kickoff email. It configures itself to your business in a ten-minute interview. Public repo, built live.',
    role: 'Designed and built it',
    period: '2026',
    stack: ['ICM workspace', 'Claude Code / Codex / Cursor', 'Composio', 'Markdown'],
    highlights: [
      'Setup is an interview: your tools, your stages and your voice become the pipeline',
      'propose, onboard, check in, status: each step is one sentence to the agent',
      'Nothing external sends until the owner reads it',
      'Promises made on the call are tracked into scope and tasks with due dates',
      'Works with any file-reading agent; falls back to Sheets and folders without a CRM',
    ],
    problem:
      'Small service businesses lose time and goodwill between "yes" and kickoff. The proposal gets written from memory, promises made on the call get dropped, and the CRM and task list are updated late or not at all. No-code tools can automate the clicks, but they cost a subscription and do not read the call.',
    approach: [
      'Make the folder the program. CLAUDE.md and AGENTS.md tell any agent how to run it, and every client gets one consistent folder from first contact.',
      'Start with a setup interview that captures what you sell, your tools, your pricing and every step after a yes. Your answers build your factory.',
      'Draft the proposal from the actual call (recording, transcript or notes) in your voice, with every promise made on the call.',
      'Never invent prices. Use your packages or the number quoted on the call, and flag anything unknown loudly.',
      'Connect real tools through Composio (CRM, project tool, email) and fall back to Google Sheets and folders when there is no CRM.',
      'Keep the owner as the gate: proposals, kickoff emails and reminders are drafted, read, then sent by a person.',
    ],
    architecture: {
      summary:
        'A sales call goes into the client folder. The agent drafts the proposal, the owner approves the e-signature, and onboarding then updates the CRM, creates tasks and drafts the kickoff email for review.',
      nodes: [
        { id: 'call', label: 'Sales call', detail: 'recording, transcript or notes', group: 'input' },
        { id: 'folder', label: 'Client folder', detail: 'intake, brief, comms, tasks', group: 'core' },
        { id: 'proposal', label: 'Proposal draft', detail: 'in your voice, promises tracked', group: 'core' },
        { id: 'owner', label: 'Owner review', detail: 'nothing sends without it', group: 'core' },
        { id: 'esign', label: 'E-signature', group: 'output' },
        { id: 'crm', label: 'CRM + tasks', detail: 'via Composio or Sheets', group: 'output' },
        { id: 'email', label: 'Kickoff email draft', group: 'output' },
      ],
      edges: [
        { from: 'call', to: 'folder' },
        { from: 'folder', to: 'proposal', label: 'propose' },
        { from: 'proposal', to: 'owner' },
        { from: 'owner', to: 'esign', label: 'send' },
        { from: 'esign', to: 'crm', label: 'onboard' },
        { from: 'crm', to: 'email' },
      ],
    },
    outcomes: [
      {
        claim: 'Public on GitHub, built live on a public build call.',
        source: 'gh repo view Michael-Rathgeb/onboarding-factory: PUBLIC, non-fork, pushed 2026-08-26; README',
        verified: '2026-10-03',
      },
    ],
    links: [{ label: 'View source', href: `${GH}/onboarding-factory`, kind: 'repo' }],
    metric: { value: '1 folder', label: 'no database, no subscription' },
    featured: false,
    showOnHome: false,
    status: 'published',
    clientConsent: false,
  },
  {
    slug: 'agent-deployer',
    title: 'Agent Deployer',
    tagline: 'A folder your coding agent walks to deploy an always-on AI agent to a VPS.',
    summary:
      'Agent Deployer gets a non-technical owner from nothing to a self-hosted, always-on AI agent (Hermes or OpenClaw) they can message on Telegram, with Claude Code or Codex doing the server work. No SSH, no config files. Two VPS paths were deployed and verified end to end on 2026‑09‑19.',
    role: 'Designed and built it',
    period: '2026',
    stack: ['ICM workspace', 'Claude Code / Codex', 'Hermes', 'OpenClaw', 'Tailscale', 'Telegram', 'Composio'],
    highlights: [
      'The folder is the program: the coding agent reads CLAUDE.md and follows numbered stages',
      'The owner answers questions and pastes two secrets. The agent does the rest',
      'Private dashboard access over Tailscale',
      'Every card carries a verified: line saying whether that path has actually been run',
      'Verified end to end on 2026‑09‑19 for two VPS paths. Other paths are marked as not yet run',
    ],
    problem:
      'Self-hosted agents like Hermes and OpenClaw are powerful, but getting one running on a server means SSH, config files, secrets and networking. That is where most owners stop.',
    approach: [
      'Hand the server work to the coding agent the owner already has. The repo is a folder of stages it walks, with the owner reviewing each stage before the next runs.',
      'Ask for only what a person must provide: answers, a bot token, a model login, a few sign-in approvals on their phone.',
      'Keep the dashboard private with Tailscale instead of exposing it to the internet.',
      'Be honest about coverage. Each card is labeled verified or written from docs, and the README has a table of what is proven and what is not.',
      'When the coding agent finds a card wrong, it reads the upstream docs, fixes the card and logs the fix, so the repo improves with each run.',
    ],
    architecture: {
      summary:
        'The owner talks to their coding agent, which walks the staged folder, provisions the VPS, installs the chosen agent behind Tailscale and wires it to Telegram, with an owner review between stages.',
      nodes: [
        { id: 'owner', label: 'Owner', detail: 'answers, secrets, approvals', group: 'input' },
        { id: 'coder', label: 'Coding agent', detail: 'Claude Code or Codex', group: 'core' },
        { id: 'stages', label: 'Staged folder', detail: 'CLAUDE.md + verified cards', group: 'core' },
        { id: 'vps', label: 'VPS', detail: 'Ubuntu or Debian', group: 'output' },
        { id: 'agent', label: 'Hermes or OpenClaw', detail: 'always on', group: 'output' },
        { id: 'net', label: 'Tailscale + Telegram', detail: 'private dashboard, chat', group: 'output' },
      ],
      edges: [
        { from: 'owner', to: 'coder', label: '"Deploy an agent for me."' },
        { from: 'coder', to: 'stages', label: 'walk stages' },
        { from: 'stages', to: 'owner', label: 'review each stage' },
        { from: 'coder', to: 'vps', label: 'provision' },
        { from: 'vps', to: 'agent', label: 'install' },
        { from: 'agent', to: 'net', label: 'connect' },
      ],
    },
    outcomes: [
      {
        claim: 'Hermes on a VPS was deployed and verified end to end on 2026‑09‑19.',
        source: '7-Figure-CEO README "What is proven and what is not"',
        verified: '2026-09-19',
      },
      {
        claim: 'OpenClaw on a VPS was deployed and verified end to end on 2026‑09‑19.',
        source: '7-Figure-CEO README "What is proven and what is not"',
        verified: '2026-09-19',
      },
    ],
    links: [{ label: 'View source', href: `${GH}/7-Figure-CEO`, kind: 'repo' }],
    metric: { value: '2', label: 'VPS paths verified' },
    featured: false,
    showOnHome: false,
    status: 'published',
    clientConsent: false,
  },
  {
    slug: 'pocket-agent',
    title: 'Pocket Agent: personal AI',
    tagline: 'Mike’s extension of the open-source pocket-agent project.',
    summary:
      'Mike’s extension of the open-source pocket-agent project (MIT), not a from-scratch build. A menu-bar AI assistant that actually knows you. Persistent semantic memory, scheduled routines that run as full agent executions, browser automation with authenticated sessions, and multi-session isolation.',
    role: 'Extended an upstream open-source project',
    stack: ['TypeScript', 'Telegram', 'Playwright', 'Vector memory'],
    highlights: [
      'Persistent memory: extracts projects, people & preferences; recalls months later',
      'Scheduled routines/automations that execute with full tool + browser access',
      'Browser automation in your real Chrome session (no re-login)',
      'Multi-session isolation (up to 5 threads) + Telegram integration',
    ],
    problem: '',
    approach: [],
    outcomes: [],
    links: [{ label: 'View source', href: `${GH}/MR-Agentix-Agent`, kind: 'repo' }],
    featured: false,
    showOnHome: true,
    status: 'draft',
    upstreamCredit: {
      name: 'pocket-agent',
      href: 'https://github.com/KenKaiii/pocket-agent',
      license: 'MIT',
      note: 'Mike’s extension of the upstream project, not a from-scratch build.',
    },
    clientConsent: false,
  },
  // Poseidon Photo Processor: not listed, pending owner third-party check
  // (origin repo is under another account, final-plan-v4 F5).
];

/** Anonymized client work. No names, locations or repo links without consent. */
export const CLIENT_WORK: ClientWork[] = [
  {
    id: 'field-service-calendar',
    emoji: '📅',
    name: 'Field Service Calendar',
    industry: 'Custom operations software',
    type: 'React/Vite scheduling app for field teams',
    badge: 'Custom',
    links: [],
    clientConsent: false,
  },
];

export const getProject = (slug: string): Project | undefined => PROJECTS.find((p) => p.slug === slug);

export const publishedProjects = (): Project[] => PROJECTS.filter((p) => p.status === 'published');

export const featuredProject = (): Project | undefined => PROJECTS.find((p) => p.featured);

export const homeProjects = (): Project[] => PROJECTS.filter((p) => p.showOnHome);
