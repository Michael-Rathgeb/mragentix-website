import Link from 'next/link';
import PageShell from '@/components/page-shell';

export default function NotFound() {
  return (
    <PageShell>
      <main className="relative flex flex-1 items-center justify-center overflow-hidden px-6 py-16">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(0,229,160,0.10),transparent_38%)]"
          aria-hidden
        />
        <div className="relative z-10 max-w-lg text-center">
          <div className="mb-4 font-[var(--font-mono)] text-sm text-[var(--accent)]">{'// 404 · route_not_found'}</div>
          <h1 className="mb-4 text-balance text-5xl font-bold md:text-6xl">
            <span className="text-gradient">This page</span> took the day off.
          </h1>
          <p className="mb-8 text-balance text-[var(--text-secondary)]">
            It probably got automated. Let’s get you back to something useful.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn--primary">Back home →</Link>
            <Link href="/#contact" className="btn btn--ghost">Book a call</Link>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
