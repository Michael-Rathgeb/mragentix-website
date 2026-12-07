'use client';

import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import AnimatedContent from '@/components/ui/animated-content';
import SectionHeader from '@/components/ui/section-header';

type LineType = 'command' | 'success' | 'info' | 'accent' | 'text';
interface Line {
  type: LineType;
  text: string;
}

// Keep in sync with scenarioIdSchema in src/app/api/agent-demo/route.ts.
// `label` is the short chip text; `name` is the full name used in the terminal and aria-label.
const SCENARIOS = [
  { id: 'lead-follow-up', label: 'Lead follow-up', name: 'Lead follow-up' },
  { id: 'voice-call-intake', label: 'Voice call intake', name: 'Voice AI call intake' },
  { id: 'document-processing', label: 'Invoice processing', name: 'Invoice and document processing' },
  { id: 'sales-ops-pipeline', label: 'Sales ops', name: 'Sales ops pipeline' },
  { id: 'inbox-triage', label: 'Inbox triage', name: 'Inbox triage' },
  { id: 'customer-support', label: 'Customer support', name: 'Customer support agent' },
  { id: 'weekly-reporting', label: 'Weekly reports', name: 'Weekly reporting agent' },
  { id: 'managed-agent-ops', label: 'Managed agent ops', name: 'Managed agent ops' },
  { id: 'icm-workspace', label: 'ICM workspace', name: 'ICM workspace setup' },
  { id: 'workflow-audit', label: 'Workflow audit', name: 'AI workflow audit' },
] as const;

type Scenario = (typeof SCENARIOS)[number];

interface AgentPlan {
  plan: string[];
  summary: string;
  est: string;
}

export default function AgentDemo() {
  const [busy, setBusy] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [activeId, setActiveId] = useState<Scenario['id'] | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const autoRan = useRef(false);
  const inView = useInView(wrapRef, { once: true, amount: 0.35 });
  // prefers-reduced-motion: no timed reveal and no smooth scrolling; the plan renders in one step.
  const reduceMotion = useReducedMotion() ?? false;

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const run = async (scenario: Scenario) => {
    if (busy) return;
    setBusy(true);
    setActiveId(scenario.id);
    clearTimers();
    setLines([
      { type: 'command', text: `> ${scenario.name}` },
      { type: 'info', text: 'agent online · loading workflow…' },
    ]);

    try {
      const res = await fetch('/api/agent-demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenarioId: scenario.id }),
      });
      if (!res.ok) throw new Error('Scenario unavailable');
      const data = (await res.json()) as AgentPlan;
      const closing: Line[] = [
        { type: 'accent', text: `✓ ${data.summary}` },
        ...(data.est ? [{ type: 'info' as const, text: data.est }] : []),
      ];

      if (reduceMotion) {
        // Whole plan at once, no timers, no smooth scroll.
        setLines((l) => [...l, ...data.plan.map((step): Line => ({ type: 'success', text: step })), ...closing]);
        setBusy(false);
        return;
      }

      data.plan.forEach((step, i) => {
        const t = setTimeout(() => {
          setLines((l) => [...l, { type: 'success', text: step }]);
          scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
        }, 650 + i * 560);
        timers.current.push(t);
      });

      const done = setTimeout(() => {
        setLines((l) => [...l, ...closing]);
        setBusy(false);
      }, 650 + data.plan.length * 560 + 200);
      timers.current.push(done);
    } catch {
      setLines((l) => [...l, { type: 'text', text: '(demo offline, please try again)' }]);
      setBusy(false);
    }
  };

  // Auto-run the first preset once the demo scrolls into view, so the terminal is never an empty box.
  // Under reduced motion run() renders the plan instantly, so this is a static fill, not an animation.
  const autoRun = useEffectEvent(() => {
    if (autoRan.current || lines.length > 0) return;
    autoRan.current = true;
    run(SCENARIOS[0]);
  });
  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(autoRun, reduceMotion ? 0 : 250);
    return () => clearTimeout(t);
  }, [inView, reduceMotion]);

  // Clear pending step timers on unmount.
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const colorFor = (t: LineType) =>
    t === 'command'
      ? 'var(--text-primary)'
      : t === 'success'
        ? 'var(--text-secondary)'
        : t === 'accent'
          ? 'var(--accent)'
          : t === 'info'
            ? '#58a6ff'
            : 'var(--text-muted)';

  return (
    <section id="agent-demo" className="section section--surface">
      <div className="section__bg">
        <div className="glow-orb glow-orb--emerald" style={{ width: 380, height: 380, top: '0%', left: '-10%', opacity: 0.28 }} />
      </div>
      {/* The automation-flow section was merged into this demo; #automation still lands here. */}
      <span id="automation" className="absolute top-0" aria-hidden />
      <div className="container">
        <SectionHeader
          eyebrow="// talk to an agent"
          title={
            <>
              Pick a workflow. Watch it <span className="text-gradient">plan it back.</span>
            </>
          }
          lede="Choose a common automation scenario and watch the agent map the workflow, step by step."
        />

        <AnimatedContent delay={0.1}>
          {/* Full container width. lg+: presets panel left, terminal right. Below lg: terminal first. */}
          <div ref={wrapRef} className="grid gap-4 lg:gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-stretch">
            <div className="card overflow-hidden min-w-0 lg:order-2 flex flex-col">
              {/* Terminal header */}
              <div className="terminal__chrome">
                <span className="terminal__dot terminal__dot--red" />
                <span className="terminal__dot terminal__dot--yellow" />
                <span className="terminal__dot terminal__dot--green" />
                <span className="terminal__title">mragentix · agent-demo</span>
              </div>

              {/* Output */}
              <div
                ref={scrollRef}
                className="font-[var(--font-mono)] text-sm p-4 md:p-5 space-y-1.5 overflow-y-auto min-h-[220px] max-h-[300px] lg:max-h-none lg:flex-1 lg:h-0"
                aria-live="polite"
              >
                {lines.length === 0 && (
                  <p className="text-[var(--text-muted)]">{'// loading the first workflow…'}</p>
                )}
                {lines.map((line, i) => (
                  <div key={i} className="flex gap-2 leading-relaxed">
                    {line.type === 'success' && <span className="text-[var(--accent)]">✓</span>}
                    {line.type === 'info' && <span className="text-[#58a6ff]">→</span>}
                    <span style={{ color: colorFor(line.type) }} className={line.type === 'accent' ? 'font-semibold' : ''}>
                      {line.text}
                    </span>
                  </div>
                ))}
                {busy && (
                  <div className="flex gap-2 text-[var(--accent)]">
                    <span className="terminal__cursor">▮</span>
                    <span className="text-[var(--text-muted)]">working…</span>
                  </div>
                )}
              </div>
            </div>

            {/* Preset scenarios: equal-height chips that fill the available width */}
            <div className="min-w-0 lg:order-1">
              <p className="font-[var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[var(--text-muted)] mb-3">
                pick a workflow
              </p>
              <div className="grid gap-2 auto-rows-fr [grid-template-columns:repeat(auto-fill,minmax(160px,1fr))]">
                {SCENARIOS.map((scenario) => {
                  const active = activeId === scenario.id;
                  return (
                    <button
                      key={scenario.id}
                      type="button"
                      className={`pill text-xs text-left h-full min-h-11 flex items-center disabled:opacity-50 ${
                        active ? '!border-[var(--accent)] !text-[var(--accent)]' : ''
                      }`}
                      disabled={busy}
                      aria-pressed={active}
                      aria-label={`Run ${scenario.name} scenario`}
                      onClick={() => run(scenario)}
                    >
                      {scenario.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
