'use client';

import AnimatedContent from '@/components/ui/animated-content';

// Qualitative only: no figures until they are verified (T04).
const STATS = [
  { value: 'Agents', label: 'built + operated' },
  { value: 'Automations', label: 'end to end' },
  { value: 'Integrations', label: 'CRM + APIs' },
  { value: 'Reporting', label: 'briefs + dashboards' },
];

export default function ProofBar() {
  return (
    <section id="proof-bar" className="relative border-y border-[var(--border)] bg-[var(--bg-surface)]/40">
      {/* top accent hairline */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', opacity: 0.5 }}
        aria-hidden
      />
      <div className="container py-10">
        {/* Live tag */}
        <AnimatedContent delay={0}>
          <div className="mb-6 flex items-center gap-2">
            <span className="divider-status__led" />
            <span className="font-[var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[var(--text-secondary)]">
              systems · operational
            </span>
          </div>
        </AnimatedContent>

        <div className="grid grid-cols-2 items-start gap-x-6 gap-y-8 md:grid-cols-3 xl:grid-cols-5">
          {STATS.map((stat, i) => (
            <AnimatedContent key={i} delay={0.05 * (i + 1)}>
              <div className="space-y-1">
                <div className="whitespace-nowrap text-xl font-bold leading-tight text-gradient md:text-2xl">
                  {stat.value}
                </div>
                <span className="block text-xs text-[var(--text-muted)] font-[var(--font-mono)] uppercase tracking-wide">
                  {stat.label}
                </span>
              </div>
            </AnimatedContent>
          ))}

          <AnimatedContent className="col-span-2 md:col-span-1" delay={0.3}>
            <div className="space-y-1 xl:text-right">
              <div className="whitespace-nowrap text-lg font-bold leading-tight text-[var(--text-primary)]">
                St. Louis <span className="text-[var(--accent)]">→</span> Nationwide
              </div>
              <span className="block text-xs text-[var(--text-muted)] font-[var(--font-mono)] uppercase tracking-wide">
                reach
              </span>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
