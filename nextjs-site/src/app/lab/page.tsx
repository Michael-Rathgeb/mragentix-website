import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/page-shell';
import AnimatedContent from '@/components/ui/animated-content';
import SectionHeader from '@/components/ui/section-header';
import { LAB_SECTIONS, LAB_STATUS_LABEL, STACK_I_RUN, type LabItem } from '@/content/lab';

export const metadata: Metadata = {
  title: 'Lab | MR Agentix',
  description:
    'The agent tooling Mike Rathgeb builds and runs for his own work: the ICM Assistant template, a multi-model pi orchestrator, Claude Code skills, terminal tools and public folder-as-program builds.',
  alternates: { canonical: '/lab' },
  openGraph: {
    title: 'Lab | MR Agentix',
    description: 'Agent harnesses, skills and small tools Mike builds for himself, plus public builds.',
    url: 'https://mragentix.ai/lab',
    type: 'website',
  },
};

/*
 * Span the last item so a row never ends on a lone card. Lookup tables keep every
 * class a literal string (Tailwind only generates classes it can see in source).
 * Key = number of items left over in the final row at that column count.
 */
const LAST_SPAN_LAB_LG: Record<number, string> = { 0: '', 1: 'lg:col-span-2' };
const LAST_SPAN_LAB_XL: Record<number, string> = { 0: 'xl:col-span-1', 1: 'xl:col-span-3', 2: 'xl:col-span-2' };
const LAST_SPAN_CHIP_SM: Record<number, string> = { 0: '', 1: 'sm:col-span-2' };
const LAST_SPAN_CHIP_MD: Record<number, string> = { 0: 'md:col-span-1', 1: 'md:col-span-3', 2: 'md:col-span-2' };
const LAST_SPAN_CHIP_LG: Record<number, string> = { 0: 'lg:col-span-1', 1: 'lg:col-span-4', 2: 'lg:col-span-3', 3: 'lg:col-span-2' };

const lastLabSpan = (n: number) => `${LAST_SPAN_LAB_LG[n % 2]} ${LAST_SPAN_LAB_XL[n % 3]}`;
const lastChipSpan = (n: number) => `${LAST_SPAN_CHIP_SM[n % 2]} ${LAST_SPAN_CHIP_MD[n % 3]} ${LAST_SPAN_CHIP_LG[n % 4]}`;

function LabCard({ item }: { item: LabItem }) {
  return (
    <div className="card p-6">
      {/* Kind + status share a wrapping row; the title gets the full card width. */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-2">
        <span className="font-[var(--font-mono)] text-[0.65rem] text-[var(--text-muted)] uppercase tracking-wide">
          {item.kind}
        </span>
        <span className="tag">{LAB_STATUS_LABEL[item.status]}</span>
      </div>
      <h3 className="text-lg font-semibold text-[var(--text-primary)] leading-tight mb-3">{item.name}</h3>
      <p className="text-sm text-[var(--text-secondary)] mb-4">{item.summary}</p>
      <ul className="space-y-2 mb-5">
        {item.details.map((d) => (
          <li key={d} className="text-sm text-[var(--text-secondary)] flex gap-2">
            <span className="text-[var(--accent)] mt-0.5 flex-shrink-0">▸</span>
            <span>{d}</span>
          </li>
        ))}
      </ul>
      <div>
        <div className="flex flex-wrap gap-2 mb-3">
          {item.stack.map((s) => (
            <span key={s} className="pill pill--sm">{s}</span>
          ))}
        </div>
        {item.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {item.links.map((l) =>
              l.href.startsWith('/') ? (
                <Link key={l.href} href={l.href} className="text-sm font-medium text-[var(--accent)] hover:underline">
                  {l.label} →
                </Link>
              ) : (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-[var(--accent)] hover:underline"
                >
                  {l.label} ↗
                </a>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function LabPage() {
  return (
    <PageShell>
      <main>
        <section className="section">
          <div className="section__bg">
            <div className="glow-orb glow-orb--emerald" style={{ width: 380, height: 380, top: '-5%', right: '-10%', opacity: 0.3 }} />
          </div>
          <div className="container">
            <AnimatedContent className="mb-4">
              <span className="eyebrow">{'// lab'}</span>
              <h1 className="section-heading">
                The tools I build <span className="text-gradient">for my own work.</span>
              </h1>
              <p className="section-lede">
                Client systems get the case studies. This is the workbench behind them: the harnesses, skills and small
                tools I run every day. Some are public already; the rest get a clean public export first, with no
                private data in the history.
              </p>
            </AnimatedContent>
          </div>
        </section>

        {LAB_SECTIONS.map((section, i) => (
          <section
            key={section.id}
            id={section.id}
            className={`section ${i % 2 === 0 ? 'section--surface' : ''}`}
            aria-labelledby={`${section.id}-title`}
          >
            <div className="container">
              <SectionHeader
                className="!mb-10"
                eyebrow={section.eyebrow}
                title={<span id={`${section.id}-title`}>{section.title}</span>}
                lede={section.lede}
              />
              <ul className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
                {section.items.map((item, j) => (
                  <li
                    key={item.id}
                    className={`list-none min-w-0 ${j === section.items.length - 1 ? lastLabSpan(section.items.length) : ''}`}
                  >
                    <AnimatedContent delay={(j % 3) * 0.08}>
                      <LabCard item={item} />
                    </AnimatedContent>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        <section id="stack-i-run" className="section" aria-labelledby="stack-i-run-title">
          <div className="container">
            <SectionHeader
              className="!mb-8"
              eyebrow="// stack I run"
              title={<span id="stack-i-run-title">Other people&apos;s work I build on.</span>}
              lede="Third-party tools I run or learned from. They belong to their authors; I just use them, and say so."
            />
            <AnimatedContent>
              {/* Equal-width, equal-height chips: 2 / 3 / 4 columns; the last chip spans any leftover cells. */}
              <ul className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {STACK_I_RUN.map((t, k) => {
                  const body = (
                    <>
                      <span className="font-semibold text-[var(--text-primary)]">{t.name}</span>
                      <span className="text-[var(--text-secondary)]">{t.what}</span>
                    </>
                  );
                  const className = 'card px-4 py-3 flex flex-col gap-0.5 text-sm no-underline h-full';
                  return (
                    <li
                      key={t.name}
                      className={`list-none min-w-0 ${k === STACK_I_RUN.length - 1 ? lastChipSpan(STACK_I_RUN.length) : ''}`}
                    >
                      {t.href ? (
                        <a href={t.href} target="_blank" rel="noopener noreferrer" className={`${className} hover:border-[var(--accent)]`}>
                          {body}
                        </a>
                      ) : (
                        <div className={className}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </AnimatedContent>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
