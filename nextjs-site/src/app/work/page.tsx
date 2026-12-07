import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/page-shell';
import AnimatedContent from '@/components/ui/animated-content';
import SpotlightCard from '@/components/ui/spotlight-card';
import { publishedProjects } from '@/content/projects';

export const metadata: Metadata = {
  title: 'Work | MR Agentix',
  description:
    'Case studies of agent systems, automation pipelines and web apps built and run by Mike Rathgeb: the problem, the approach, the architecture and what shipped.',
  alternates: { canonical: '/work' },
  openGraph: {
    title: 'Work | MR Agentix',
    description: 'Case studies: the problem, the approach, the architecture and what shipped.',
    url: 'https://mragentix.ai/work',
    type: 'website',
  },
};

export default function WorkIndexPage() {
  const projects = publishedProjects();

  return (
    <PageShell>
      <main>
        <section className="section">
          <div className="section__bg">
            <div className="glow-orb glow-orb--emerald" style={{ width: 380, height: 380, top: '-5%', left: '-10%', opacity: 0.35 }} />
          </div>
          <div className="container">
            <AnimatedContent className="mb-12">
              <span className="eyebrow">{'// work'}</span>
              <h1 className="section-heading">
                Systems I built and <span className="text-gradient">still run.</span>
              </h1>
              <p className="section-lede">
                Each case study covers the problem, the approach, the architecture and what it does today. No client
                data, no made-up numbers. Where a project builds on open source, the upstream gets the credit.
              </p>
            </AnimatedContent>

            {projects.length === 0 ? (
              <div className="card p-8 text-center">
                <p className="text-[var(--text-secondary)] mb-4">Case studies are being written up. In the meantime:</p>
                <Link href="/#projects" className="btn btn--ghost">See the builds on the homepage</Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((p, i) => (
                  <AnimatedContent key={p.slug} delay={(i % 2) * 0.08} className="h-full">
                    <SpotlightCard className="card h-full" spotlightColor="rgba(0, 229, 160, 0.06)">
                      <Link href={`/work/${p.slug}`} className="group flex flex-col h-full p-6 no-underline">
                        <span className="font-[var(--font-mono)] text-[0.65rem] text-[var(--text-muted)] uppercase tracking-wide mb-2">
                          case {String(i + 1).padStart(2, '0')}
                          {p.upstreamCredit ? ` · extends ${p.upstreamCredit.name}` : ''}
                        </span>
                        <h2 className="text-lg font-semibold text-[var(--text-primary)] leading-tight mb-2 group-hover:text-[var(--accent)] transition-colors">
                          {p.title}
                        </h2>
                        <p className="text-sm text-[var(--text-secondary)] mb-5">{p.tagline}</p>
                        <div className="mt-auto flex flex-wrap gap-2 mb-4">
                          {p.stack.slice(0, 5).map((s) => (
                            <span key={s} className="pill pill--sm">{s}</span>
                          ))}
                        </div>
                        <span className="text-sm font-medium text-[var(--accent)] group-hover:underline">
                          Read the case study →
                        </span>
                      </Link>
                    </SpotlightCard>
                  </AnimatedContent>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
