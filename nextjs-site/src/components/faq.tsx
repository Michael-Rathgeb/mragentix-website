'use client';

import { useState } from 'react';
import Link from 'next/link';
import AnimatedContent from '@/components/ui/animated-content';
import SectionHeader from '@/components/ui/section-header';

const FAQS = [
  {
    q: 'What do you build?',
    a: 'Custom AI agents and the automations, internal tools and integrations around them: I build them, run them for you, or help your team do it themselves.',
    link: { href: '/services', label: 'See every service' },
  },
  {
    q: 'We are not sure where AI fits. Where do we start?',
    a: 'With an AI workflow audit: a fixed-fee, one-to-two-week paid discovery that maps how your work actually flows, orders the opportunities by ROI, and ends with a roadmap of what to build first and what to leave alone. The ROI calculator on this page gives you a rough first number before we talk.',
  },
  {
    q: 'Do you work with software teams?',
    a: 'Yes. I set up Claude Code and Codex for how a dev team ships: shared workflows, multi-model PR review that verifies findings before posting, and agent teams where a lead and workers coordinate on one change. Workshops are hands-on, on your own repos and workflows.',
  },
  {
    q: 'What is an ICM workspace?',
    a: 'A folder structure that holds what an agent needs to know about your business: a routing file that sends each request to the right place, one contract per job (inputs, steps, output, done-check), and the templates and records those jobs use. Claude, Codex or Gemini can walk it, and changing a file changes what the agent does, with no redeploy.',
  },
  {
    q: 'What does an engagement actually look like?',
    a: 'A free discovery call, then a four-step loop: Discovery, Architecture, Build, Deploy. You see everything the whole way: no black boxes. You get a real timeline once the workflow is scoped.',
  },
  {
    q: 'How fast can we go live?',
    a: 'It depends on the build: a single agent and a multi-tenant web application are very different jobs. You get a real timeline once the workflow is scoped on the discovery call, not a guess up front.',
  },
  {
    q: 'Do you work with our existing tools?',
    a: 'Yes. We commonly wire into HubSpot, GoHighLevel, Slack, Stripe, Calendly, task boards and custom or internal APIs. If your tools have an API (or even just email), we can probably connect them.',
  },
  {
    q: 'Who owns the code and IP?',
    a: 'You do, 100%. Everything we build is handed off with documentation and source. No lock-in, no platform fees.',
  },
  {
    q: 'What does it cost?',
    a: 'Every build is scoped after a free discovery call, based on what the workflow actually needs, and the AI workflow audit is a fixed fee. Managed agent ops is an optional retainer: you own the code either way, and there is no package list to buy into.',
  },
  {
    q: 'Do you offer ongoing support?',
    a: 'Two ways: managed agent ops, where I host, monitor and maintain it on a retainer and run the approval queue for writes that need a person, or a full handoff with docs so your team owns it. Your call.',
  },
];

function FaqJsonLd() {
  const json = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, '\\u003c') }}
    />
  );
}

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <FaqJsonLd />
      <div className="section__bg">
        <div className="glow-orb glow-orb--emerald" style={{ width: 360, height: 360, bottom: '0%', right: '-10%', opacity: 0.25 }} />
      </div>
      <div className="container max-w-3xl">
        <SectionHeader
          eyebrow="// questions"
          title={
            <>
              The things <span className="text-gradient">people ask.</span>
            </>
          }
        />

        <div className="flex flex-col gap-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <AnimatedContent key={i} delay={i * 0.05} distance={16}>
                <div className={`card overflow-hidden ${isOpen ? '!border-[var(--border-accent)]' : ''}`}>
                  <button
                    className="w-full flex items-center justify-between gap-4 text-left p-5"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-[var(--text-primary)] font-medium text-sm md:text-base">{item.q}</span>
                    <span
                      className="text-[var(--text-muted)] text-xl leading-none transition-transform duration-300 flex-shrink-0"
                      style={{ transform: isOpen ? 'rotate(45deg)' : 'none' }}
                      aria-hidden
                    >
                      +
                    </span>
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-400 ease-out"
                    style={{ maxHeight: isOpen ? 240 : 0, opacity: isOpen ? 1 : 0 }}
                  >
                    <p className="px-5 pb-5 text-sm text-[var(--text-secondary)] leading-relaxed">
                      {item.a}
                      {'link' in item && item.link && (
                        <>
                          {' '}
                          <Link href={item.link.href} className="text-[var(--accent)] link-underline whitespace-nowrap">
                            {item.link.label}{'\u00a0'}→
                          </Link>
                        </>
                      )}
                    </p>
                  </div>
                </div>
              </AnimatedContent>
            );
          })}
        </div>

        <AnimatedContent delay={0.2}>
          <p className="mt-8 text-center text-sm text-[var(--text-muted)]">
            Still wondering about something?{' '}
            <a href="#contact" className="text-[var(--accent)] link-underline">
              Just ask us directly{'\u00a0'}→
            </a>
          </p>
        </AnimatedContent>
      </div>
    </section>
  );
}
