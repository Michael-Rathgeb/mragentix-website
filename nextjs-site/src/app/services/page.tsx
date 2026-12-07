import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/page-shell';
import SectionHeader from '@/components/ui/section-header';
import AnimatedContent from '@/components/ui/animated-content';
import { OFFER_GROUPS, offersInGroup, type Offer } from '@/content/offers';

const DESCRIPTION =
  'Build: custom AI agents, web applications, internal tools, CRMs, voice agents, back-office and sales ops automation, MCP integrations. Run: managed agent ops and an owner AI assistant. Advise: ICM workspaces, workflow audits, AI coding setup and workshops.';

export const metadata: Metadata = {
  title: 'Services | MR Agentix',
  description: `${DESCRIPTION} Built and run by Mike Rathgeb in St. Louis, working nationwide.`,
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services | MR Agentix',
    description: DESCRIPTION,
    url: 'https://mragentix.ai/services',
    type: 'website',
  },
};

const NBSP_ARROW = ' →';

function IncludedList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item) => (
        <li key={item} className="text-sm text-[var(--text-secondary)] flex gap-2">
          <span className="text-[var(--accent)] mt-0.5 flex-shrink-0" aria-hidden>▸</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article id={offer.id} className="card p-5 md:p-6 scroll-mt-24" aria-labelledby={`${offer.id}-title`}>
      <h3 id={`${offer.id}-title`} className="text-lg font-semibold text-[var(--text-primary)] mb-2">
        {offer.title}
      </h3>
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">{offer.outcome}</p>

      {/* Narrow screens: collapsed by default (native <details>, no JS). md+: always open. */}
      <details className="md:hidden group mb-4">
        <summary className="cursor-pointer list-none flex items-center justify-between gap-3 py-1 font-[var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[var(--text-secondary)] [&::-webkit-details-marker]:hidden">
          what&apos;s included
          <span className="text-[var(--accent)] text-base leading-none transition-transform group-open:rotate-45" aria-hidden>+</span>
        </summary>
        <div className="pt-2">
          <IncludedList items={offer.included} />
        </div>
      </details>
      <div className="hidden md:block mb-5">
        <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-2">
          what&apos;s included
        </p>
        <IncludedList items={offer.included} />
      </div>

      <div className="pt-4 border-t border-[var(--border)]">
        {offer.proof.length > 0 ? (
          <>
            <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[var(--accent)] mb-2">
              built + running
            </p>
            {/* Narrow screens: compact link chips. md+: label plus one-line detail. */}
            <ul className="flex flex-wrap gap-2 md:hidden">
              {offer.proof.map((p) => (
                <li key={p.label}>
                  <Link href={p.href} className="tag no-underline hover:text-[var(--accent)]">
                    {p.label}
                    {NBSP_ARROW}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="hidden md:block space-y-3">
              {offer.proof.map((p) => (
                <li key={p.label}>
                  <Link href={p.href} className="text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] no-underline transition-colors">
                    {p.label}
                    <span className="text-[var(--accent)]" aria-hidden>{NBSP_ARROW}</span>
                  </Link>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed mt-0.5">{p.detail}</p>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-xs text-[var(--text-secondary)]">No public case study yet. Ask on the call what this looks like for you.</p>
        )}
        {offer.links?.map((l) => (
          <Link key={l.href} href={l.href} className="inline-block mt-3 text-sm font-medium text-[var(--accent)] hover:underline">
            {l.label}
            {NBSP_ARROW}
          </Link>
        ))}
      </div>
    </article>
  );
}

// Per-group columns: Run has 2 offers, Advise 4 (2x2); Build keeps 3-up at lg.
const GROUP_GRID: Record<string, string> = {
  build: 'md:grid-cols-2 lg:grid-cols-3',
  run: 'md:grid-cols-2',
  advise: 'md:grid-cols-2',
};

export default function ServicesPage() {
  return (
    <PageShell>
      <main>
        <section className="section">
          <div className="section__bg">
            <div className="glow-orb glow-orb--emerald" style={{ width: 380, height: 380, top: '-5%', left: '-10%', opacity: 0.35 }} />
          </div>
          <div className="container">
            <SectionHeader
              eyebrow="// services"
              title={
                <>
                  I build the agents that <span className="text-gradient">do the work.</span>
                </>
              }
              lede="Three ways to work together: I build it, I run it, or I help your team do it. Where a system I built proves the offer, it is linked. No packages or price sheet: every engagement is scoped to the workflow in front of us."
            />
          </div>
        </section>

        {/* Group jump control: sticks under the 64px PageShell header while the offers scroll. */}
        <nav
          aria-label="Service groups"
          className="sticky top-16 z-40 border-y border-[var(--border)] bg-[var(--bg-base)]/95"
        >
          <div className="container flex items-center gap-2 overflow-x-auto py-2.5">
            <span className="font-[var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mr-1 flex-shrink-0">
              jump to
            </span>
            {OFFER_GROUPS.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="tag no-underline flex-shrink-0 hover:text-[var(--accent)]">
                {g.label} · {offersInGroup(g.id).length}
              </a>
            ))}
          </div>
        </nav>

        {OFFER_GROUPS.map((group, gi) => (
          <section
            key={group.id}
            id={group.id}
            className={`section scroll-mt-12 ${gi % 2 === 0 ? 'section--surface' : ''}`}
            aria-labelledby={`${group.id}-title`}
          >
            <div className="container">
              <AnimatedContent className="mb-10">
                <span className="eyebrow">{`${String(gi + 1).padStart(2, '0')} // ${group.label.toLowerCase()}`}</span>
                <h2 id={`${group.id}-title`} className="section-heading !max-w-[28ch]">
                  {group.title}
                </h2>
                <p className="section-lede">{group.lede}</p>
              </AnimatedContent>

              <ul className={`grid gap-5 items-start ${GROUP_GRID[group.id] ?? 'md:grid-cols-2 lg:grid-cols-3'}`}>
                {offersInGroup(group.id).map((offer, i) => (
                  <li key={offer.id} className="list-none min-w-0">
                    <AnimatedContent delay={(i % 3) * 0.06}>
                      <OfferCard offer={offer} />
                    </AnimatedContent>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        {/* overflow-hidden keeps the card's glow inside this band; extra bottom room before the footer */}
        <section className="section overflow-hidden !pb-20 md:!pb-24">
          <div className="container">
            <AnimatedContent className="card card--accent p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)] mb-2">
                  Bring one workflow. We will scope it on the call.
                </h2>
                <p className="text-[var(--text-secondary)] max-w-[60ch]">
                  Tell me what eats your week. I will tell you what can run on its own, what should keep a human in the loop, and what is not worth automating.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link href="/book" className="btn btn--primary">Book a call{NBSP_ARROW}</Link>
                <Link href="/#contact" className="btn btn--ghost">Send a message</Link>
              </div>
            </AnimatedContent>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
