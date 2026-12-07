'use client';

import dynamic from 'next/dynamic';
import { motion, type Variants } from 'motion/react';
import AnimatedContent from '@/components/ui/animated-content';
import Terminal from '@/components/terminal';

const HeroScene = dynamic(() => import('@/components/hero-scene'), { ssr: false });

const HEADLINE = ['We', 'build', 'the', 'agents', 'that', 'do', 'the', 'work.'];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.025 },
  },
};

const word: Variants = {
  hidden: { opacity: 1, y: 0 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-24 pb-20"
    >
      {/* 3D WebGL background */}
      <HeroScene className="absolute inset-0 z-0 pointer-events-none" />

      {/* Decorative overlays */}
      <div className="hero-grid absolute inset-0 z-[1] pointer-events-none" aria-hidden />
      <div className="hero-vignette absolute inset-0 z-[1] pointer-events-none" aria-hidden />
      <div className="hero-glow absolute inset-0 z-[1] pointer-events-none" aria-hidden />
      <div
        className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_140%_80%_at_18%_48%,rgba(13,17,23,0.98)_0%,rgba(13,17,23,0.92)_48%,rgba(13,17,23,0.5)_64%,transparent_80%)] lg:bg-[radial-gradient(ellipse_70%_72%_at_18%_50%,rgba(13,17,23,0.98)_0%,rgba(13,17,23,0.92)_45%,rgba(13,17,23,0.48)_60%,transparent_74%)]"
        aria-hidden
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-8 items-center">
          {/* ---- Copy ---- */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative isolate max-w-2xl"
          >
            <motion.div variants={word} className="mb-6">
              <span className="hero-pill">
                <span className="hero-pill__dot" />
                Now booking builds · St. Louis &amp; remote
              </span>
            </motion.div>

            <h1
              aria-label={HEADLINE.join(' ')}
              className="text-[2.6rem] sm:text-6xl lg:text-[4.4rem] font-bold leading-[1.02] tracking-tight text-[var(--text-primary)]"
            >
              {HEADLINE.map((w, i) => (
                <motion.span
                  key={i}
                  variants={word}
                  className="inline-block mr-[0.28em]"
                >
                  {w}
                </motion.span>
              ))}
            </h1>

            <motion.p
              variants={word}
              className="mt-6 text-lg md:text-xl text-[var(--text-secondary)] max-w-xl leading-relaxed"
            >
              Custom AI agents, the workspaces they run on, and the web apps, internal tools and CRMs
              around them, for businesses ready to scale{' '}
              <span className="text-[var(--text-primary)]">without adding headcount.</span>
            </motion.p>

            <motion.div variants={word} className="mt-9 flex flex-wrap items-center gap-4">
              <a href="#contact" className="btn btn--primary h-14 whitespace-nowrap">
                Book a Free Discovery Call →
              </a>
              <a href="#services" className="btn btn--ghost h-14 whitespace-nowrap">
                See what we build
              </a>
            </motion.div>

            <motion.div variants={word} className="flex items-center gap-4 mt-8">
              <span className="text-sm text-[var(--text-secondary)]">
                Agents, apps and internal tools,{' '}
                <span className="text-[var(--text-primary)] font-semibold">built and run end to end</span>
              </span>
            </motion.div>

            <motion.p variants={word} className="mt-6 text-xs text-[var(--text-secondary)] font-[var(--font-mono)]">
              {'// free discovery call · no pitch deck · scoped before anything is built'}
            </motion.p>
          </motion.div>

          {/* ---- Floating terminal ---- */}
          <AnimatedContent delay={0.25} distance={30} className="relative">
            <div className="hero-terminal-wrap">
              <div>
                <div className="hero-terminal-card">
                  <Terminal
                    title="lead-agent"
                    animated
                    lines={[
                      { type: 'command', text: 'run lead-agent --preview' },
                      { type: 'success', text: 'New form lead received...' },
                      { type: 'success', text: 'Scoring intent: hot...' },
                      { type: 'success', text: 'Enriching CRM record...' },
                      { type: 'success', text: 'Drafting reply with booking link...' },
                      { type: 'info', text: 'Queued for your approval' },
                      { type: 'cursor' },
                    ]}
                  />
                </div>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>

      {/* Scroll cue */}
      <a href="#services" className="hero-scroll-cue" aria-label="Scroll to services">
        <span className="hero-scroll-cue__mouse">
          <span className="hero-scroll-cue__wheel" />
        </span>
        <span className="hero-scroll-cue__label">scroll</span>
      </a>
    </section>
  );
}
