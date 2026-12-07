import Link from 'next/link';
import AnimatedContent from '@/components/ui/animated-content';
import SpotlightCard from '@/components/ui/spotlight-card';
import SectionHeader from '@/components/ui/section-header';
import { CLIENT_WORK, featuredProject, homeProjects } from '@/content/projects';
import { PROOF, type ProofItem } from '@/content/proof';
import type { ClientWork, Project, ProjectLink } from '@/content/types';

// Server component on purpose: project data (including outcome `source` notes)
// stays on the server. Only the rendered markup reaches the client.

const svg = (children: React.ReactNode) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {children}
  </svg>
);

const ICONS: Record<string, React.ReactNode> = {
  'multi-tenant-saas-platform': svg(<><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4M10 10h4M10 14h4M10 18h4"/></>),
  'pocket-agent': svg(<><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2"/></>),
  foreman: svg(<><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><path d="m7 8 3 3-3 3M13 14h4"/></>),
  'icm-assistant': svg(<><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><circle cx="12" cy="13" r="2"/></>),
  'weekly-rate-report': svg(<><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/></>),
  'site-factory': svg(<><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></>),
  'pi-orchestrator': svg(<><circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v4M12 11l-6 6M12 11l6 6"/></>),
  'workers-data-platform': svg(<><path d="M12 2v20"/><path d="M5 6c0 4 3 6 7 6s7-2 7-6"/><path d="M5 2v4M19 2v4"/></>),
  'onboarding-factory': svg(<><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></>),
  'agent-deployer': svg(<><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></>),
};
const DEFAULT_ICON = svg(<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>);

const iconFor = (slug: string) => ICONS[slug] ?? DEFAULT_ICON;
const hasCaseStudy = (p: Project) => p.status === 'published';

const ArrowUpRight = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>
);

/** External link with a label that matches what it points at: a repo is "source", never "live". */
function ExternalLink({ link }: { link: ProjectLink }) {
  const label = link.kind === 'repo' ? 'View source' : link.label;
  return (
    <a
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
    >
      {label}
      <ArrowUpRight />
    </a>
  );
}

function CardLinks({ project }: { project: Project }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {hasCaseStudy(project) && (
        <Link href={`/work/${project.slug}`} className="text-sm font-medium text-[var(--accent)] hover:underline">
          Read the case study →
        </Link>
      )}
      {project.links.map((l) => (
        <ExternalLink key={l.href} link={l} />
      ))}
      {project.upstreamCredit && (
        <a
          href={project.upstreamCredit.href}
          target="_blank"
          rel="noopener noreferrer"
          className="tag no-underline"
          title="Derived from this upstream open-source project"
        >
          Extends {project.upstreamCredit.name} ({project.upstreamCredit.license})
        </a>
      )}
    </div>
  );
}

function CardTitle({ project, className }: { project: Project; className: string }) {
  return (
    <h3 className={className}>
      {hasCaseStudy(project) ? (
        <Link href={`/work/${project.slug}`} className="no-underline text-inherit hover:text-[var(--accent)] transition-colors">
          {project.title}
        </Link>
      ) : (
        project.title
      )}
    </h3>
  );
}

/**
 * One metric slot, always in the same place (under the card header). Only real
 * measurements render: a value with a number in it. Category words such as
 * "Full-stack" or "Edge-native" are not metrics, so those cards show no slot.
 */
function MetricLine({ metric, size }: { metric: Project['metric']; size: 'lg' | 'md' }) {
  if (!metric || !/\d/.test(metric.value)) return null;
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 mb-3">
      <span className={`${size === 'lg' ? 'text-2xl' : 'text-xl'} font-bold text-[var(--accent)] leading-none`}>{metric.value}</span>
      <span className="text-xs text-[var(--text-secondary)] font-[var(--font-mono)] uppercase tracking-wide">{metric.label}</span>
    </p>
  );
}

// Line icons for client work (no emoji), keyed by client id with a generic fallback.
const CLIENT_ICONS: Record<string, React.ReactNode> = {
  'field-service-calendar': svg(<><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01"/></>),
};
const CLIENT_ICON_DEFAULT = svg(<><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></>);

function ClientCard({ client: c }: { client: ClientWork }) {
  const link = c.links[0];
  const body = (
    <>
      <div className="icon-chip flex-shrink-0">{CLIENT_ICONS[c.id] ?? CLIENT_ICON_DEFAULT}</div>
      <div className="min-w-0 flex-1">
        <div className="text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
          {c.name}
        </div>
        <div className="text-xs text-[var(--text-secondary)] font-[var(--font-mono)]">{c.industry}</div>
        <div className="text-sm text-[var(--text-secondary)] mt-1">{c.type}</div>
      </div>
      <span className="tag self-start sm:self-center">{c.badge}</span>
    </>
  );
  // Horizontal row: works full width when there is a single client card.
  const className = 'card p-5 no-underline group flex items-start sm:items-center gap-4';
  return link ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  ) : (
    <div className={className}>{body}</div>
  );
}

/** Proof register items keyed by the case study they verify (href /work/<slug>). */
const proofBySlug = new Map<string, ProofItem>(
  PROOF.filter((p) => p.href.startsWith('/work/')).map((p) => [p.href.slice('/work/'.length), p])
);

/** Receipt badge on a card: the verified claim as a tooltip, the check date visible. */
function VerifiedBadge({ slug }: { slug: string }) {
  const proof = proofBySlug.get(slug);
  if (!proof) return null;
  return (
    <span className="tag whitespace-nowrap" title={proof.claim}>
      ✓ verified {proof.verified.replaceAll('-', '‑')}
    </span>
  );
}

export default function Projects() {
  const featured = featuredProject();
  const rest = homeProjects().filter((p) => p.slug !== featured?.slug);
  const shown = new Set([featured?.slug, ...rest.map((p) => p.slug)]);
  // Receipts for builds that have no card here (folded in from the old Results section).
  const moreProof = PROOF.filter((p) => !(p.href.startsWith('/work/') && shown.has(p.href.slice('/work/'.length))));

  return (
    <section id="projects" className="section section--surface">
      {/* The separate Results/receipts section was folded into this one; #results still lands here. */}
      <span id="results" className="absolute top-0" aria-hidden />
      <div className="section__bg">
        <div className="glow-orb glow-orb--emerald" style={{ width: 380, height: 380, top: '5%', left: '-10%', opacity: 0.3 }} />
      </div>
      <div className="container">
        <SectionHeader
          eyebrow="// what Mike has shipped"
          title={
            <>
              Real systems, <span className="text-gradient">running in production.</span>
            </>
          }
          lede="Not mockups. Systems Mike built, deployed, and maintains, plus client work. Badges mark claims checked against code or a running system, with the date they were checked."
        />

        {/* Featured */}
        {featured && (
          <AnimatedContent delay={0.15}>
            <SpotlightCard className="card card--accent p-6 md:p-8 mb-6" spotlightColor="rgba(0, 229, 160, 0.06)">
              <div className="flex items-center gap-3 mb-4">
                <div className="icon-chip flex-shrink-0">{iconFor(featured.slug)}</div>
                <div className="min-w-0">
                  <div className="font-[var(--font-mono)] text-[0.65rem] text-[var(--text-muted)] uppercase tracking-wide">case 01 · flagship</div>
                  <CardTitle project={featured} className="text-xl font-semibold text-[var(--text-primary)] leading-tight" />
                </div>
              </div>
              <MetricLine metric={featured.metric} size="lg" />
              <p className="text-sm text-[var(--text-secondary)] mb-4 max-w-3xl line-clamp-4 md:line-clamp-none">{featured.summary}</p>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <VerifiedBadge slug={featured.slug} />
                {featured.stack.map((s) => (
                  <span key={s} className="pill pill--sm max-md:!hidden">{s}</span>
                ))}
              </div>
              <CardLinks project={featured} />
            </SpotlightCard>
          </AnimatedContent>
        )}

        {/* Supporting: compact on the homepage; highlights and the full stack live on /work/<slug>. */}
        <div className="grid md:grid-cols-2 gap-5 items-start">
          {rest.map((project, i) => (
            <AnimatedContent key={project.slug} delay={0.2 + (i % 2) * 0.08}>
              {/* The ICM Assistant card is also the target of the nav's "Assistant" link (#icm-assistant). */}
              <div id={project.slug === 'icm-assistant' ? 'icm-assistant' : undefined} className="scroll-mt-24">
                <SpotlightCard className="card p-5 md:p-6" spotlightColor="rgba(0, 229, 160, 0.06)">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="icon-chip flex-shrink-0">{iconFor(project.slug)}</div>
                    <div className="min-w-0">
                      <div className="font-[var(--font-mono)] text-[0.65rem] text-[var(--text-muted)] uppercase tracking-wide">
                        case {String(i + 2).padStart(2, '0')}
                      </div>
                      <CardTitle project={project} className="text-lg font-semibold text-[var(--text-primary)] leading-tight" />
                    </div>
                  </div>
                  <MetricLine metric={project.metric} size="md" />
                  <p className="text-sm text-[var(--text-secondary)] mb-4 line-clamp-3">{project.summary}</p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <VerifiedBadge slug={project.slug} />
                    <CardLinks project={project} />
                  </div>
                </SpotlightCard>
              </div>
            </AnimatedContent>
          ))}
        </div>

        {/* More receipts: verified builds without a card above (from the proof register), plus the /work link. */}
        <AnimatedContent delay={0.2}>
          <div className="mt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-3">
              <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                {moreProof.length > 0 ? '// more verified builds' : '// every case study'}
              </p>
              <Link href="/work" className="text-sm font-medium text-[var(--accent)] hover:underline whitespace-nowrap">
                All case studies{'\u00a0'}→
              </Link>
            </div>
            {moreProof.length > 0 && (
              <ul className="flex flex-wrap gap-2">
                {moreProof.map((p) => {
                  const external = p.href.startsWith('http');
                  return (
                    <li key={p.id}>
                      {external ? (
                        <a href={p.href} target="_blank" rel="noopener noreferrer" className="tag no-underline hover:text-[var(--accent)]" title={p.claim}>
                          {p.project} · {p.stat}{'\u00a0'}↗
                        </a>
                      ) : (
                        <Link href={p.href} className="tag no-underline hover:text-[var(--accent)]" title={p.claim}>
                          {p.project} · {p.stat}{'\u00a0'}→
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </AnimatedContent>

        {/* Client work */}
        {CLIENT_WORK.length > 0 && (
          <AnimatedContent delay={0.2}>
            <div className="mt-10">
              <div className="flex items-baseline gap-3 mb-4">
                <span className="eyebrow !mb-0">{'// client work'}</span>
                {CLIENT_WORK.every((c) => !c.clientConsent) && (
                  <span className="text-xs text-[var(--text-secondary)] font-[var(--font-mono)]">anonymized</span>
                )}
              </div>
              {/* A single card spans the full width; with more, they share a grid. */}
              <div className={`grid gap-5 ${CLIENT_WORK.length > 1 ? 'md:grid-cols-2 lg:grid-cols-3' : ''}`}>
                {CLIENT_WORK.map((c) => (
                  <ClientCard key={c.id} client={c} />
                ))}
              </div>
            </div>
          </AnimatedContent>
        )}
      </div>
    </section>
  );
}
