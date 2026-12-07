'use client';

import { type ReactNode, useEffect, useRef, useState } from 'react';
import { useInView } from 'motion/react';
import AnimatedContent from '@/components/ui/animated-content';
import SectionHeader from '@/components/ui/section-header';

type FlowIconName =
  | 'capture'
  | 'agent'
  | 'enrich'
  | 'route'
  | 'message'
  | 'complete'
  | 'call'
  | 'document'
  | 'approve'
  | 'sign'
  | 'tasks'
  | 'mail'
  | 'data'
  | 'clean'
  | 'analyze'
  | 'chart'
  | 'clock'
  | 'send';

interface FlowNode {
  icon: FlowIconName;
  title: string;
  sub: string;
}
interface Flow {
  id: string;
  label: string;
  nodes: FlowNode[];
  caption: string;
}

const FLOWS: Flow[] = [
  {
    id: 'lead',
    label: 'Lead flow',
    caption: 'Every inbound lead → instant qualify → enrich → route → reply → booked. No human in the loop until it matters.',
    nodes: [
      { icon: 'capture', title: 'Lead captured', sub: 'web · form' },
      { icon: 'agent', title: 'AI qualifies', sub: 'intent · score' },
      { icon: 'enrich', title: 'Enrich lead', sub: 'CRM · data' },
      { icon: 'route', title: 'Route lead', sub: 'priority lane' },
      { icon: 'message', title: 'SMS reply', sub: 'Twilio · <60s' },
      { icon: 'complete', title: 'Book & log', sub: 'CRM · calendar' },
    ],
  },
  {
    id: 'onboarding',
    label: 'Onboarding',
    caption: 'Sales call → proposal → owner approval → e-signature → CRM + tasks → welcome email. The owner signs off; the agent does the paperwork.',
    nodes: [
      { icon: 'call', title: 'Call ends', sub: 'notes · transcript' },
      { icon: 'document', title: 'Draft proposal', sub: 'AI · template' },
      { icon: 'approve', title: 'Owner review', sub: 'human approval' },
      { icon: 'sign', title: 'Send to sign', sub: 'contract · track' },
      { icon: 'tasks', title: 'Create tasks', sub: 'CRM · board' },
      { icon: 'mail', title: 'Send welcome', sub: 'draft · review' },
    ],
  },
  {
    id: 'report',
    label: 'Reports',
    caption: 'Raw data → clean → analyze → visualize → schedule → distribute. The weekly brief that writes itself.',
    nodes: [
      { icon: 'data', title: 'Pull data', sub: 'APIs · sheets · DB' },
      { icon: 'clean', title: 'Clean data', sub: 'merge · dedupe' },
      { icon: 'analyze', title: 'Analyze', sub: 'AI · trends' },
      { icon: 'chart', title: 'Visualize', sub: 'dashboard' },
      { icon: 'clock', title: 'Schedule', sub: 'cron · cadence' },
      { icon: 'send', title: 'Distribute', sub: 'email · Slack' },
    ],
  },
];

function FlowIcon({ name }: { name: FlowIconName }) {
  const paths: Record<FlowIconName, ReactNode> = {
    capture: <><path d="M4 5h16v14H4z" /><path d="m4 13 4-3 4 3 4-3 4 3" /></>,
    agent: <><rect x="5" y="6" width="14" height="12" rx="3" /><path d="M9 11h.01M15 11h.01M9 15h6M12 3v3" /></>,
    enrich: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" /></>,
    route: <><circle cx="5" cy="5" r="2" /><circle cx="19" cy="5" r="2" /><circle cx="19" cy="19" r="2" /><path d="M7 5h4a4 4 0 0 1 4 4v6a4 4 0 0 0 4 4M15 9a4 4 0 0 1 4-4" /></>,
    message: <><path d="M4 5h16v11H8l-4 4z" /><path d="M8 9h8M8 12h5" /></>,
    complete: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
    call: <path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-4-1-2 2c-4-1.5-7.5-5-9-9l2-2z" />,
    document: <><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v5h5M9 12h6M9 16h6" /></>,
    approve: <><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0M16 12l2 2 4-5" /></>,
    sign: <><path d="M4 18c4-5 7-8 9-8 1.5 0 1.4 2-.2 4-1.4 1.8-.5 3 1.2 2 2.2-1.3 3.5-.7 6 0" /><path d="m15 5 2-2 4 4-2 2z" /></>,
    tasks: <><path d="M9 6h11M9 12h11M9 18h11" /><path d="m3 6 1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    data: <><ellipse cx="12" cy="5" rx="8" ry="3" /><path d="M4 5v7c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12v7c0 1.7 3.6 3 8 3s8-1.3 8-3v-7" /></>,
    clean: <><path d="m4 4 16 16M18 3l3 3-9 9-3-3z" /><path d="M4 15h5v5H4z" /></>,
    analyze: <><path d="M9 3a4 4 0 0 0-4 4v2a4 4 0 0 0 0 6v2a4 4 0 0 0 4 4M15 3a4 4 0 0 1 4 4v2a4 4 0 0 1 0 6v2a4 4 0 0 1-4 4M9 8h6M9 16h6M12 3v18" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    send: <><path d="m3 11 18-8-8 18-2-8z" /><path d="m11 13 5-5" /></>,
  };

  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {paths[name]}
    </svg>
  );
}

const CYCLE = 9000; // ms per full pipeline run

export default function AutomationFlow() {
  const [active, setActive] = useState(0);
  const flow = FLOWS[active];

  const wrapRef = useRef<HTMLDivElement>(null);
  const dNode = useRef<Array<HTMLDivElement | null>>([]);
  const mNode = useRef<Array<HTMLDivElement | null>>([]);
  const dPacket = useRef<Array<HTMLSpanElement | null>>([]);
  const vPacket = useRef<Array<HTMLSpanElement | null>>([]);

  const inView = useInView(wrapRef, { amount: 0.3, margin: '0px 0px -15% 0px' });
  const inViewRef = useRef(inView);
  useEffect(() => {
    inViewRef.current = inView;
  }, [inView]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = FLOWS[0].nodes.length; // constant across flows
    const seg = 1 / N;
    const fire = seg * 0.45;

    const setNode = (k: number, activeNode: boolean) => {
      dNode.current[k]?.classList.toggle('flow__node--active', activeNode);
      mNode.current[k]?.classList.toggle('flow__node--active', activeNode);
    };
    const setPacket = (k: number, progress: number, vis: boolean) => {
      const op = vis ? '1' : '0';
      const pct = `${progress * 100}%`;
      const dh = dPacket.current[k];
      if (dh) {
        dh.style.left = pct;
        dh.style.opacity = op;
      }
      const vv = vPacket.current[k];
      if (vv) {
        vv.style.top = pct;
        vv.style.opacity = op;
      }
    };
    const renderPhase = (phase: number) => {
      for (let k = 0; k < N; k++) {
        const start = k * seg;
        setNode(k, phase >= start && phase < start + fire);
      }
      for (let k = 0; k < N - 1; k++) {
        const start = k * seg;
        const local = (phase - start) / seg;
        setPacket(k, Math.max(0, Math.min(1, local)), local >= 0 && local <= 1);
      }
    };

    if (reduce) {
      renderPhase(0.0001);
      return;
    }

    let raf = 0;
    const startT = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!inViewRef.current) return;
      const phase = ((now - startT) % CYCLE) / CYCLE;
      renderPhase(phase);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section id="automation" className="section">
      <div className="section__bg">
        <div className="glow-orb glow-orb--emerald" style={{ width: 420, height: 420, top: '10%', right: '-6%' }} />
        <div className="glow-orb glow-orb--emerald" style={{ width: 360, height: 360, bottom: '0%', left: '-8%', opacity: 0.4 }} />
        <div className="bg-grid-faint absolute inset-0" />
      </div>
      <div className="container">
        <SectionHeader
          eyebrow="// automations in motion"
          title={
            <>
              Watch a workflow <span className="text-gradient">fire end-to-end.</span>
            </>
          }
          lede="Three real pipelines we build. Switch between them: each one captures, decides, and acts in seconds."
        />

        {/* Tabs */}
        <AnimatedContent delay={0.1}>
          <div className="grid grid-cols-3 gap-2 mb-8">
            {FLOWS.map((f, i) => (
              <button
                key={f.id}
                onClick={() => setActive(i)}
                className="pill w-full justify-center px-2 sm:px-4 whitespace-nowrap"
                style={
                  i === active
                    ? { borderColor: 'var(--accent)', color: 'var(--accent)', background: 'rgba(0,229,160,0.08)' }
                    : undefined
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        </AnimatedContent>

        <AnimatedContent delay={0.15}>
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <span className="flow__hud">
              <span className="divider-status__led" /> demo workflow
            </span>
            <span
              className="flow__hud"
              style={{ background: 'rgba(139,148,158,0.05)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
            >
              step-by-step
            </span>
          </div>
        </AnimatedContent>

        <div ref={wrapRef} className={`flow ${inView ? 'flow--running' : ''}`} key={flow.id}>
          {/* Desktop: horizontal row */}
          <div className="flow__row">
            {flow.nodes.map((node, i) => (
              <div className="contents" key={`r-${i}`}>
                <div ref={(el) => { dNode.current[i] = el; }} className="flow__node">
                  <span className="flow__led" />
                  <div className="flow__node-icon"><FlowIcon name={node.icon} /></div>
                  <div className="flow__node-title">{node.title}</div>
                  <div className="flow__node-sub">{node.sub}</div>
                </div>
                {i < flow.nodes.length - 1 && (
                  <div className="flow__wire">
                    <span className="flow__packet" ref={(el) => { dPacket.current[i] = el; }} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile: vertical column */}
          <div className="flow__col">
            {flow.nodes.map((node, i) => (
              <div key={`c-${i}`}>
                <div ref={(el) => { mNode.current[i] = el; }} className="flow__node" style={{ width: '100%' }}>
                  <span className="flow__led" />
                  <div className="flow__node-icon"><FlowIcon name={node.icon} /></div>
                  <div className="flow__node-title">{node.title}</div>
                  <div className="flow__node-sub">{node.sub}</div>
                </div>
                {i < flow.nodes.length - 1 && (
                  <div className="flow__wire-v">
                    <span className="flow__packet-v" ref={(el) => { vPacket.current[i] = el; }} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <AnimatedContent delay={0.2}>
          <p className="mt-12 text-sm text-[var(--text-muted)] font-[var(--font-mono)] max-w-2xl">
            {`// ${flow.caption}`}
          </p>
        </AnimatedContent>
      </div>
    </section>
  );
}
