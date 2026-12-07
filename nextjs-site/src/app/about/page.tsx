import type { Metadata } from 'next';
import { Fragment } from 'react';
import Link from 'next/link';
import PageShell from '@/components/page-shell';
import SectionHeader from '@/components/ui/section-header';
import AnimatedContent from '@/components/ui/animated-content';
import { OFFER_GROUPS, offersInGroup } from '@/content/offers';

export const metadata: Metadata = {
  title: 'About | MR Agentix',
  description:
    'Mike Rathgeb, founder of MR Agentix. AI and automation engineer in St. Louis who builds AI agents, web applications, internal tools and CRM systems, runs them in production, and sets teams up to use AI themselves.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Mike Rathgeb | MR Agentix',
    description:
      'Founder of MR Agentix. I build AI agents and the software around them, keep them running, and help teams set up their own.',
    url: 'https://mragentix.ai/about',
    type: 'profile',
  },
};

const GITHUB = 'https://github.com/Michael-Rathgeb';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://mragentix.ai/about#mike',
  name: 'Michael Rathgeb',
  alternateName: 'Mike Rathgeb',
  url: 'https://mragentix.ai/about',
  jobTitle: 'Founder, AI & Automation Engineer',
  email: 'mailto:hello@mragentix.ai',
  worksFor: {
    '@type': 'Organization',
    '@id': 'https://mragentix.ai/#organization',
    name: 'MR Agentix',
    url: 'https://mragentix.ai',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'St. Louis',
    addressRegion: 'MO',
    addressCountry: 'US',
  },
  knowsAbout: [
    'Agentic AI',
    'Automation engineering',
    'Claude and LLM engineering',
    'ICM (folder-structured agent workspaces)',
    'Web application development',
    'Internal tools',
    'CRM and follow-up automation',
    'Voice AI agents',
    'Document and back-office automation',
    'Model Context Protocol (MCP) servers',
    'AI coding workflows for dev teams',
  ],
  sameAs: [GITHUB],
};

const TIMELINE = [
  {
    when: 'Now',
    title: 'Founder, MR Agentix',
    body: 'Build, run and advise: AI agents, web applications, internal tools and CRM systems built for one workflow at a time, kept running after launch, plus workspace setup, audits and training for teams that want to do it themselves.',
  },
  {
    when: 'Feb 2026 to now',
    title: 'AI & Automation Engineer (contract), Locafy',
    body: 'AI and automation engineering for a publicly listed technology company. I built and shipped a complete SaaS platform end to end, plus CRM and sales-pipeline systems, agentic workflows that run from an inbound lead to a delivered result, and multi-agent pipelines that stitch CRM, project management and deployment into one flow.',
  },
  {
    when: 'Before',
    title: 'Medical field service engineer',
    body: 'Installing, calibrating and maintaining precision medical equipment in clinics, where "close enough" is a failure. That is where the habits came from: verify, document, leave it better than you found it.',
  },
];

const PRINCIPLES = [
  {
    title: 'Mechanical work runs on its own. Judgement stays with a human.',
    body: 'Every system I build draws that line on purpose. Writes to the outside world are tiered by risk: higher-risk ones wait for a person to approve them, and every external write is logged.',
  },
  {
    title: 'Verified by read-back, not assumed.',
    body: 'A step is done when I have checked the result, not when the script exited zero. Claims on this site follow the same rule.',
  },
  {
    title: 'Use what ships fastest and breaks least.',
    body: 'I do not chase frameworks. Python, TypeScript, SQLite, Postgres, Claude and Codex, Docker and a cron job will carry most businesses a long way.',
  },
];

const WHOAMI: [string, string][] = [
  ['name', 'Mike Rathgeb'],
  ['role', 'founder, ai + automation engineer'],
  ['base', 'St. Louis, MO'],
  ['reach', 'nationwide, remote'],
  ...OFFER_GROUPS.map((g): [string, string] => [
    g.label.toLowerCase(),
    offersInGroup(g.id)
      .map((o) => o.shortName)
      .join(', '),
  ]),
  ['contact', 'hello@mragentix.ai'],
];

export default function AboutPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
      <main>
        <section className="section">
          <div className="section__bg">
            <div className="glow-orb glow-orb--emerald" style={{ width: 380, height: 380, top: '-5%', right: '-10%', opacity: 0.3 }} />
          </div>
          {/* minmax(0, …) tracks + min-w-0 children: the terminal can never widen the page */}
          <div className="container grid grid-cols-1 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-10 lg:gap-16 items-start">
            <div className="min-w-0">
              <SectionHeader
                className="!mb-8"
                eyebrow="// about"
                title={
                  <>
                    I&apos;m Mike. I build the systems that <span className="text-gradient">do the work.</span>
                  </>
                }
              />
              <AnimatedContent>
                <div className="space-y-4 text-[var(--text-secondary)] leading-relaxed max-w-[62ch]">
                  <p>
                    MR Agentix is me: an AI and automation engineer in St. Louis, working with businesses nationwide. I build custom AI agents and the workspaces they run on, plus the web applications, internal tools and CRM follow-up systems around them, and I run them in production.
                  </p>
                  <p>
                    Day to day that means multi-agent pipelines on Claude and Codex, the integrations that stitch CRM, project management and deployment into one flow, and the web apps and internal tools people use to steer it all. The systems in the case studies are mine: I designed them, wrote them and keep them running. Where something builds on open source, it says so.
                  </p>
                  <p>
                    I came to software from medical field service, so I treat a production system the way I treated a calibrated machine. It gets checked, documented and handed over in a state someone else can run.
                  </p>
                </div>
              </AnimatedContent>
              <AnimatedContent delay={0.1} className="flex flex-wrap gap-3 mt-8">
                <Link href="/work" className="btn btn--primary">See the work →</Link>
                <Link href="/book" className="btn btn--ghost">Book a call</Link>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                  GitHub ↗
                </a>
              </AnimatedContent>
            </div>

            <AnimatedContent delay={0.1} className="min-w-0 w-full max-w-full">
              <div className="terminal w-full max-w-full" aria-label="Quick facts">
                <div className="terminal__chrome">
                  <span className="terminal__dot terminal__dot--red" />
                  <span className="terminal__dot terminal__dot--yellow" />
                  <span className="terminal__dot terminal__dot--green" />
                  <span className="terminal__title">whoami</span>
                </div>
                {/* Fixed key column; values wrap inside their own column */}
                <dl className="terminal__body font-[var(--font-mono)] text-sm grid grid-cols-[8ch_minmax(0,1fr)] gap-x-3 gap-y-1.5">
                  {WHOAMI.map(([key, value]) => (
                    <Fragment key={key}>
                      <dt className="text-[var(--accent)]">{key}</dt>
                      <dd className="min-w-0 break-words">{value}</dd>
                    </Fragment>
                  ))}
                </dl>
              </div>
            </AnimatedContent>
          </div>
        </section>

        <section className="section section--surface" aria-labelledby="path-title">
          <div className="container">
            <span className="eyebrow">{'// path'}</span>
            <h2 id="path-title" className="section-heading mb-10">How I got here.</h2>
            <ol className="grid lg:grid-cols-3 gap-5 items-start">
              {TIMELINE.map((item, i) => (
                <li key={item.title} className="list-none">
                  <AnimatedContent delay={i * 0.08} className="card p-6 h-full">
                    <span className="font-[var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[var(--accent)]">
                      {item.when}
                    </span>
                    <h3 className="text-lg font-semibold text-[var(--text-primary)] mt-2 mb-2">{item.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{item.body}</p>
                  </AnimatedContent>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section" aria-labelledby="rules-title">
          <div className="container">
            <span className="eyebrow">{'// how i work'}</span>
            <h2 id="rules-title" className="section-heading mb-10">Three rules I build by.</h2>
            <div className="grid lg:grid-cols-3 gap-5 items-start">
              {PRINCIPLES.map((p, i) => (
                <AnimatedContent key={p.title} delay={i * 0.08}>
                  <div className="card p-6 h-full">
                    <h3 className="text-base font-semibold text-[var(--text-primary)] mb-2">{p.title}</h3>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{p.body}</p>
                  </div>
                </AnimatedContent>
              ))}
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
