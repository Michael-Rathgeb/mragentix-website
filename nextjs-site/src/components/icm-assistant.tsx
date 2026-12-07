import Link from 'next/link';
import Terminal from '@/components/terminal';
import SpotlightCard from '@/components/ui/spotlight-card';
import AnimatedContent from '@/components/ui/animated-content';
import SectionHeader from '@/components/ui/section-header';

interface Layer {
  id: string;
  name: string;
  path: string;
  role: string;
  points: string[];
}

const LAYERS: Layer[] = [
  {
    id: 'brain',
    name: 'Brain',
    path: 'workspace/',
    role: 'Everything the assistant knows and does, as plain markdown folders.',
    points: [
      'CLAUDE.md routes each request to the right folder',
      'Every job has a CONTEXT.md contract: inputs, steps, output, done-check',
      'Templates, voice, people and project records live beside the jobs that use them',
      'Model-agnostic: Claude, Codex or Gemini can drive the same folders',
    ],
  },
  {
    id: 'runtime',
    name: 'Runtime',
    path: 'runtime/',
    role: 'Plumbing only. About 1.5k lines of Python with no assistant behavior in it.',
    points: [
      'Telegram to the Claude Agent SDK, started inside the workspace',
      'Allowlisted senders only. Unknown chats are ignored, and it fails closed',
      'Sessions persist in SQLite and rotate before context goes stale',
      'Guardrails: dangerous-command hook, per-message budget and turn caps, timeouts',
    ],
  },
  {
    id: 'deploy',
    name: 'Deploy',
    path: 'deploy/',
    role: 'One image, two services, the same workspace mounted into both.',
    points: [
      'chat: the Telegram bot',
      'scheduler: cron runs each pipeline headless against its CONTEXT.md',
      'A missed morning brief is caught up on restart',
      'Git is the sync layer, and a shared lock means one writer at a time',
    ],
  },
];

const RULES = [
  'Edit a markdown file and the behavior changes. No redeploy.',
  'The contract is the program. The cron line is just the trigger.',
  'Nothing sends, ships or deletes until I have read it.',
];

export default function IcmAssistant() {
  return (
    <section id="icm-assistant" className="section">
      <div className="section__bg">
        <div className="glow-orb glow-orb--emerald" style={{ width: 440, height: 440, top: '10%', left: '-12%', opacity: 0.3 }} />
        <div className="bg-grid-faint absolute inset-0" />
      </div>
      <div className="container">
        <SectionHeader
          eyebrow="// featured build: icm assistant"
          title={
            <>
              The folder is the program. <span className="text-gradient">The runtime is just plumbing.</span>
            </>
          }
          lede="ICM Assistant is the personal AI assistant I run my own week on. The behavior lives in folders of markdown contracts an agent can walk. A thin runtime connects those folders to a chat app and a scheduler. It is the same setup I offer as a service."
        />

        {/* items-stretch: both columns end on the same line at lg+ */}
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-6 lg:gap-8 items-stretch mb-10">
          <AnimatedContent delay={0.1} className="min-w-0 h-full">
            <Terminal
              title="icm-assistant"
              // Keep the tree glyphs on one line; scroll sideways on narrow screens instead of wrapping.
              // (Structural selectors: Tailwind reads "_" in arbitrary variants as a space, so
              // ".terminal__body" can't be targeted by class name here.)
              className="h-full [&>div:last-child]:overflow-x-auto [&>div:last-child_span]:whitespace-pre"
              lines={[
                { type: 'command', text: 'tree -L 1' },
                { type: 'text', text: '├── workspace/   brain: routing + job contracts' },
                { type: 'text', text: '├── runtime/     plumbing: chat bridge, guardrails' },
                { type: 'text', text: '└── deploy/      docker: chat + scheduler' },
                { type: 'command', text: 'head -1 workspace/briefing/CONTEXT.md' },
                { type: 'accent', text: '# briefing: one morning brief per day' },
                { type: 'success', text: 'contract read. executing exactly as written.' },
                { type: 'cursor' },
              ]}
            />
          </AnimatedContent>

          <AnimatedContent delay={0.15} className="min-w-0 h-full">
            <ul className="h-full flex flex-col justify-between gap-3">
              {RULES.map((rule) => (
                <li key={rule} className="card p-4 flex gap-3 text-sm text-[var(--text-primary)]">
                  <span className="text-[var(--accent)] flex-shrink-0" aria-hidden>▸</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </AnimatedContent>
        </div>

        {/* One column until lg: three columns were cramped at tablet widths */}
        <div className="grid lg:grid-cols-3 gap-5 mb-10">
          {LAYERS.map((layer, i) => (
            <AnimatedContent key={layer.id} delay={i * 0.08} className="h-full min-w-0">
              <SpotlightCard className="card p-6 h-full" spotlightColor="rgba(0, 229, 160, 0.06)">
                <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 mb-3">
                  <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                    <span className="font-[var(--font-mono)] text-xs text-[var(--text-muted)] mr-2">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {layer.name}
                  </h3>
                  <code className="font-[var(--font-mono)] text-xs text-[var(--accent)]">{layer.path}</code>
                </div>
                <p className="text-sm text-[var(--text-secondary)] mb-4">{layer.role}</p>
                <ul className="space-y-2">
                  {layer.points.map((point) => (
                    <li key={point} className="text-xs text-[var(--text-secondary)] leading-relaxed flex gap-2">
                      <span className="text-[var(--accent)] flex-shrink-0" aria-hidden>·</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>

        <AnimatedContent delay={0.2}>
          {/* One inline row that wraps: buttons first, the status note flows after them */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <Link href="/work/icm-assistant" className="btn btn--outline btn--sm">
              Read the case study{'\u00a0'}→
            </Link>
            <Link href="/services#workspace" className="btn btn--ghost btn--sm">
              Get one set up
            </Link>
            <span className="inline-flex items-center gap-2 font-[var(--font-mono)] text-xs text-[var(--text-secondary)]">
              <span className="divider-status__led" aria-hidden />
              Public template repo coming soon, with example contracts and fresh history.
            </span>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
