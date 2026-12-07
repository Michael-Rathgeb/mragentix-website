import Link from 'next/link';
import AnimatedContent from '@/components/ui/animated-content';
import SectionHeader from '@/components/ui/section-header';
import SpotlightCard from '@/components/ui/spotlight-card';
import { PROOF, publishedTestimonials, type ProofItem } from '@/content/proof';

// Server component on purpose: the register's `source` notes stay out of the
// client bundle. Only the rendered fields reach the browser.

function ProofCard({ item }: { item: ProofItem }) {
  const external = item.href.startsWith('http');
  const cta = external ? 'View the repo ↗' : 'Read the case study →';
  const body = (
    <>
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="tag">{item.kind === 'case-study' ? 'case study' : 'public build'}</span>
        <span className="font-[var(--font-mono)] text-[0.65rem] text-[var(--text-muted)]">
          verified {item.verified}
        </span>
      </div>
      <p className="text-2xl font-bold text-[var(--accent)] mb-1">{item.stat}</p>
      <p className="text-sm font-semibold text-[var(--text-primary)] mb-2">{item.project}</p>
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5">{item.claim}</p>
      <span className="mt-auto text-sm font-medium text-[var(--accent)] group-hover:underline">{cta}</span>
    </>
  );

  return (
    <SpotlightCard className="card h-full" spotlightColor="rgba(0, 229, 160, 0.08)">
      {external ? (
        <a
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col h-full p-6 no-underline"
        >
          {body}
        </a>
      ) : (
        <Link href={item.href} className="group flex flex-col h-full p-6 no-underline">
          {body}
        </Link>
      )}
    </SpotlightCard>
  );
}

export default function Results() {
  const testimonials = publishedTestimonials();

  return (
    <section id="results" className="section section--surface">
      <div className="section__bg">
        <div className="glow-orb glow-orb--emerald" style={{ width: 460, height: 460, top: '0%', right: '-15%', opacity: 0.28 }} />
      </div>
      <div className="container">
        <SectionHeader
          eyebrow="// the proof"
          title={
            <>
              Receipts, not <span className="text-gradient">testimonials.</span>
            </>
          }
          lede="Every number here was read from code, a public repo or a running system, and carries the date it was checked. Each one links to the build behind it."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROOF.map((item, i) => (
            <AnimatedContent key={item.id} delay={(i % 3) * 0.08} className="h-full">
              <ProofCard item={item} />
            </AnimatedContent>
          ))}
        </div>

        {testimonials.length > 0 && (
          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {testimonials.map((t, i) => (
              <AnimatedContent key={t.name} delay={(i % 2) * 0.08}>
                <figure className="card p-6 h-full">
                  <blockquote className="text-[var(--text-primary)] leading-relaxed mb-4">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="text-sm text-[var(--text-secondary)]">
                    <span className="font-semibold text-[var(--text-primary)]">{t.name}</span>, {t.role}
                  </figcaption>
                </figure>
              </AnimatedContent>
            ))}
          </div>
        )}

        <AnimatedContent delay={0.2}>
          <div className="mt-10 flex flex-wrap justify-center items-center gap-3">
            <Link href="/work" className="btn btn--ghost">See all case studies</Link>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
