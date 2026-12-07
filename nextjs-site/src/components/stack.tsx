'use client';

import AnimatedContent from '@/components/ui/animated-content';
import ScrollVelocity from '@/components/ui/scroll-velocity';
import SectionHeader from '@/components/ui/section-header';

const GROUPS = [
  { label: 'AI', pills: ['Claude API', 'OpenAI API', 'LangChain', 'MCP Protocol'] },
  { label: 'Backend', pills: ['Python', 'FastAPI', 'PostgreSQL'] },
  { label: 'Frontend', pills: ['React', 'Ink 6', 'TypeScript'] },
  { label: 'Infra', pills: ['Docker', 'Google Cloud', 'pnpm', 'Vitest', 'n8n', 'Twilio', 'Playwright'] },
];

const ALL_TECH = GROUPS.flatMap((g) => g.pills);

/** The category rows on their own: the homepage shows only this (inside Process); the marquee section is not used there. */
export function StackGroups() {
  return (
    // One label column at every width: the label never flips between inline and stacked.
    <div className="space-y-3 max-w-4xl">
      {GROUPS.map((group) => (
        <div key={group.label} className="grid grid-cols-[5.5rem_minmax(0,1fr)] sm:grid-cols-[6rem_minmax(0,1fr)] items-start gap-3">
          <span className="font-[var(--font-mono)] text-xs font-semibold text-[var(--accent)] uppercase tracking-wide pt-1">
            {group.label}
          </span>
          <div className="flex flex-wrap gap-2">
            {group.pills.map((pill) => (
              <span key={pill} className="pill pill--sm">{pill}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Stack() {
  return (
    <section id="stack" className="section">
      <div className="section__bg">
        <div className="bg-grid-faint absolute inset-0" />
      </div>

      <div className="container">
        <SectionHeader
          eyebrow="// under the hood"
          title={
            <>
              Tools that <span className="text-gradient">ship and don&apos;t break.</span>
            </>
          }
          lede="We don’t chase frameworks. We pick what ships fastest, fails least, and is easiest for your team to own after handoff."
        />
      </div>

      {/* Marquee */}
      <div className="mb-12 overflow-hidden border-y border-[var(--border)] py-5 bg-[var(--bg-surface)]/30">
        <ScrollVelocity
          // Trailing separator so the loop seam reads "Playwright · Claude API", not "Playwright Claude API".
          texts={[`${ALL_TECH.join('  ·  ')}  ·  `, `${ALL_TECH.join('  ·  ')}  ·  `]}
          velocity={36}
          className="text-[var(--text-muted)] font-mono"
          scrollerClassName="font-mono text-base md:text-lg font-medium tracking-wide text-[var(--text-secondary)]"
        />
      </div>

      <div className="container">
        <AnimatedContent delay={0.1}>
          <StackGroups />
        </AnimatedContent>
      </div>
    </section>
  );
}
