import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/components/page-shell';
import AnimatedContent from '@/components/ui/animated-content';
import ArchitectureDiagram from '@/components/work/architecture-diagram';
import { getProject, publishedProjects } from '@/content/projects';

// Only published case studies are routed; drafts and unknown slugs 404.
export const dynamicParams = false;

// Non-compete: shown as engineering case studies only, with no offer or booking CTA.
const ENGINEERING_ONLY = new Set(['multi-tenant-saas-platform', 'workers-data-platform', 'site-factory']);

export function generateStaticParams() {
  return publishedProjects().map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.status !== 'published') return {};
  const title = `${project.title} | MR Agentix`;
  return {
    title,
    description: project.tagline,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title,
      description: project.tagline,
      url: `https://mragentix.ai/work/${project.slug}`,
      type: 'article',
    },
  };
}

function Block({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return (
    <AnimatedContent>
      <section className="py-10 border-t border-[var(--border)]" aria-label={title}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 className="text-xl md:text-2xl font-semibold text-[var(--text-primary)] mb-5">{title}</h2>
        {children}
      </section>
    </AnimatedContent>
  );
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project || project.status !== 'published') notFound();

  const published = publishedProjects();
  const idx = published.findIndex((p) => p.slug === project.slug);
  const engineeringOnly = ENGINEERING_ONLY.has(project.slug);
  const next = published.length > 1 ? published[(idx + 1) % published.length] : undefined;

  return (
    <PageShell>
      <main>
        {/* overflow-hidden keeps the closing card's glow inside the page; extra room before the footer */}
        <article className="section overflow-hidden !pb-20 md:!pb-24">
          <div className="section__bg">
            <div className="glow-orb glow-orb--emerald" style={{ width: 380, height: 380, top: '-5%', right: '-10%', opacity: 0.3 }} />
          </div>
          <div className="container max-w-4xl">
            <AnimatedContent>
              <Link href="/work" className="block w-fit mb-6 text-sm text-[var(--text-muted)] hover:text-[var(--accent)] no-underline">
                ← All work
              </Link>
              <span className="eyebrow">{'// case study'}</span>
              <h1 className="section-heading">{project.title}</h1>
              <p className="section-lede">{project.tagline}</p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-6 text-sm text-[var(--text-secondary)]">
                <span>
                  <span className="font-[var(--font-mono)] text-xs uppercase text-[var(--text-muted)] mr-2">role</span>
                  {project.role}
                </span>
                {project.period && (
                  <span>
                    <span className="font-[var(--font-mono)] text-xs uppercase text-[var(--text-muted)] mr-2">when</span>
                    {project.period}
                  </span>
                )}
              </div>
              {project.upstreamCredit && (
                <p className="mt-4 text-sm text-[var(--text-secondary)]">
                  Builds on{' '}
                  <a href={project.upstreamCredit.href} target="_blank" rel="noopener noreferrer" className="text-[var(--accent)]">
                    {project.upstreamCredit.name}
                  </a>{' '}
                  ({project.upstreamCredit.license}).{project.upstreamCredit.note ? ` ${project.upstreamCredit.note}` : ''}
                </p>
              )}
              <p className="mt-8 text-[var(--text-secondary)] leading-relaxed max-w-[68ch]">{project.summary}</p>
            </AnimatedContent>

            <div className="mt-10">
              {project.problem && (
                <Block eyebrow="// 01 problem" title="The problem">
                  <p className="text-[var(--text-secondary)] leading-relaxed max-w-[68ch]">{project.problem}</p>
                </Block>
              )}

              {project.approach.length > 0 && (
                <Block eyebrow="// 02 approach" title="The approach">
                  <ol className="space-y-3">
                    {project.approach.map((step, i) => (
                      <li key={i} className="flex gap-3 text-[var(--text-secondary)] leading-relaxed">
                        <span className="font-[var(--font-mono)] text-sm text-[var(--accent)] mt-0.5 flex-shrink-0">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </Block>
              )}

              {project.architecture && project.architecture.nodes.length > 0 && (
                <Block eyebrow="// 03 architecture" title="How it fits together">
                  <ArchitectureDiagram architecture={project.architecture} id={project.slug} />
                </Block>
              )}

              {project.outcomes.length > 0 && (
                <Block eyebrow="// 04 results" title="What it does today">
                  <ul className="grid sm:grid-cols-2 gap-4">
                    {project.outcomes.map((o, i, all) => (
                      <li
                        key={o.claim}
                        // An odd last card spans the row instead of sitting alone at half width.
                        className={`card p-5 ${i === all.length - 1 && all.length % 2 === 1 ? 'sm:col-span-2' : ''}`}
                      >
                        <p className="text-sm text-[var(--text-primary)] leading-relaxed mb-3">{o.claim}</p>
                        <span className="font-[var(--font-mono)] text-[0.65rem] text-[var(--text-muted)]">
                          verified {o.verified}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Block>
              )}

              {project.stack.length > 0 && (
                <Block eyebrow="// 05 stack" title="Built with">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <span key={s} className="pill pill--sm">{s}</span>
                    ))}
                  </div>
                </Block>
              )}

              {project.links.length > 0 && (
                <Block eyebrow="// 06 links" title="See for yourself">
                  <ul className="flex flex-wrap gap-3">
                    {project.links.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn--ghost btn--sm">
                          {l.label}
                          {'\u00a0'}
                          <span aria-hidden>↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </Block>
              )}
            </div>

            <AnimatedContent>
              <div className="card card--accent p-6 md:p-8 mt-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                {engineeringOnly ? (
                  <div>
                    <p className="text-lg font-semibold text-[var(--text-primary)]">An engineering case study.</p>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">
                      Shown for its architecture. This build itself is not for sale.
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-lg font-semibold text-[var(--text-primary)]">Want something like this for your workflow?</p>
                    <p className="text-sm text-[var(--text-secondary)] mt-1">A free discovery call, no pitch deck.</p>
                  </div>
                )}
                {/* Below md: stacked, equal-width buttons. The next case title is a small subline, so long titles never wrap inside the button label. */}
                <div className="flex flex-col md:flex-row md:items-stretch gap-3 w-full md:w-auto md:flex-shrink-0">
                  {!engineeringOnly && (
                    <Link href="/book" className="btn btn--primary w-full md:w-auto">
                      Book a call{'\u00a0'}→
                    </Link>
                  )}
                  {next && (
                    <Link
                      href={`/work/${next.slug}`}
                      className="btn btn--ghost w-full md:w-auto !flex-col !items-start !gap-0.5 text-left md:max-w-[18rem]"
                    >
                      <span>Next case study{'\u00a0'}→</span>
                      <span className="text-xs font-normal text-[var(--text-secondary)] leading-snug">{next.title}</span>
                    </Link>
                  )}
                </div>
              </div>
            </AnimatedContent>
          </div>
        </article>
      </main>
    </PageShell>
  );
}
