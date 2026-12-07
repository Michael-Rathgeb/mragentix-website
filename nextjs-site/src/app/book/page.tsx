import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/page-shell';
import SectionHeader from '@/components/ui/section-header';
import AnimatedContent from '@/components/ui/animated-content';
import { OFFER_GROUPS } from '@/content/offers';

export const metadata: Metadata = {
  title: 'Book a call | MR Agentix',
  description:
    'Book a call with Mike Rathgeb at MR Agentix to scope an AI agent or software build, managed agent ops, or an ICM workspace, workflow audit or team setup.',
  alternates: { canonical: '/book' },
  openGraph: {
    title: 'Book a call | MR Agentix',
    description: 'Bring one workflow. We will scope it on the call.',
    url: 'https://mragentix.ai/book',
    type: 'website',
  },
};

// Provider-agnostic: point this at any scheduler (Cal.com, Calendly, Google
// appointment page). Inlined at build time; unset falls back to the contact form.
const BOOKING_URL = (() => {
  const raw = process.env.NEXT_PUBLIC_BOOKING_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
})();

const AGENDA = [
  'What the workflow is today, step by step, and who touches it',
  'Which steps are mechanical and which need your judgement',
  `Where to start (${OFFER_GROUPS.map((g) => g.label.toLowerCase()).join(', ')}), and what is not worth building`,
  'Next step: a written scope, or an honest "you do not need me for this"',
];

export default function BookPage() {
  return (
    <PageShell>
      <main>
        <section className="section">
          <div className="section__bg">
            <div className="glow-orb glow-orb--emerald" style={{ width: 380, height: 380, top: '-5%', left: '-10%', opacity: 0.3 }} />
          </div>
          <div className="container grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-start">
            <div>
              <SectionHeader
                className="!mb-8"
                eyebrow="// book a call"
                title={
                  <>
                    Bring one workflow. <span className="text-gradient">We will scope it on the call.</span>
                  </>
                }
                lede="A short call with me, not a sales team. You leave knowing what can run on its own, what should keep a human in the loop, and whether it is worth building."
              />
              <AnimatedContent className="flex flex-wrap gap-3">
                {BOOKING_URL ? (
                  <>
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">
                      Pick a time ↗
                    </a>
                    <Link href="/#contact" className="btn btn--ghost btn--lg">Send a message instead</Link>
                  </>
                ) : (
                  <>
                    <Link href="/#contact" className="btn btn--primary btn--lg">Request a call →</Link>
                    <a href="mailto:hello@mragentix.ai?subject=Book%20a%20call" className="btn btn--ghost btn--lg">
                      hello@mragentix.ai
                    </a>
                  </>
                )}
              </AnimatedContent>
              {!BOOKING_URL && (
                <p className="mt-4 text-sm text-[var(--text-muted)]">
                  Send a short note about the workflow and I will reply with times that work.
                </p>
              )}
            </div>

            <AnimatedContent delay={0.1}>
              <div className="card p-6">
                <h2 className="mb-4 font-[var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[var(--accent)]">
                  what we cover
                </h2>
                <ol className="space-y-3">
                  {AGENDA.map((item, i) => (
                    <li key={item} className="flex gap-3 text-sm text-[var(--text-secondary)]">
                      <span className="font-[var(--font-mono)] text-[var(--text-muted)] flex-shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 pt-4 border-t border-[var(--border)] text-sm text-[var(--text-secondary)]">
                  Not sure yet? <Link href="/services" className="text-[var(--accent)] hover:underline">See what I build</Link> or{' '}
                  <Link href="/work" className="text-[var(--accent)] hover:underline">read the case studies</Link>.
                </p>
              </div>
            </AnimatedContent>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
