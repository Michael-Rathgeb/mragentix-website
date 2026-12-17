import Link from 'next/link';
import { OFFER_GROUPS, offersInGroup } from '@/content/offers';

export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] bg-[var(--bg-surface)]/40 overflow-hidden">
      {/* pb-28: the copyright row ends above the fixed back-to-top button (48px, 32px from the bottom).
          max-sm:!px-6: wider phone gutter (the .container padding is unlayered, hence the !). */}
      <div className="container pt-14 pb-28 max-sm:!px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          {/* Brand */}
          <div>
            <a href="#hero" className="inline-flex items-center text-lg font-bold text-[var(--text-primary)] no-underline mb-3">
              MR Agentix<span className="text-[var(--accent)] animate-pulse">_</span>
            </a>
            <p className="text-sm text-[var(--text-secondary)] max-w-xs mb-5">
              Custom AI agents, the workspaces they run on, and the web apps, internal tools and CRMs around them.
            </p>
            <div className="flex items-center gap-2">
              <span className="divider-status__led" />
              <span className="font-[var(--font-mono)] text-xs uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                all systems operational
              </span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <span className="block font-[var(--font-mono)] text-xs uppercase tracking-wide text-[var(--text-muted)] mb-3">explore</span>
            <nav className="grid grid-cols-2 gap-x-6 gap-y-2 sm:flex sm:flex-col text-sm" aria-label="Footer navigation">
              <a className="footer-link" href="#services">Services</a>
              <a className="footer-link" href="#agent-demo">Agent demo</a>
              <a className="footer-link" href="#how-it-works">Process</a>
              <a className="footer-link" href="#projects">Projects</a>
              <a className="footer-link" href="#faq">FAQ</a>
              <Link className="footer-link" href="/work">Work</Link>
              <Link className="footer-link" href="/lab">Lab</Link>
              <Link className="footer-link" href="/about">About</Link>
            </nav>
          </div>

          {/* Services */}
          <div>
            <span className="block font-[var(--font-mono)] text-xs uppercase tracking-wide text-[var(--text-muted)] mb-3">services</span>
            <nav className="flex flex-col gap-2 text-sm" aria-label="Services">
              {OFFER_GROUPS.map((g) => (
                <Link key={g.id} className="footer-link" href={`/services#${g.id}`}>
                  {g.label}: {offersInGroup(g.id).length} offers
                </Link>
              ))}
              <Link className="footer-link" href="/services">All services</Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <span className="block font-[var(--font-mono)] text-xs uppercase tracking-wide text-[var(--text-muted)] mb-3">contact</span>
            <a className="footer-link block mb-2" href="mailto:hello@mragentix.ai">hello@mragentix.ai</a>
            <p className="text-sm text-[var(--text-secondary)] mb-1">St. Louis, MO</p>
            <p className="text-sm text-[var(--text-secondary)]">Working nationwide</p>
            <a href="#contact" className="btn btn--outline btn--sm mt-4 whitespace-nowrap">Book a discovery call{'\u00a0'}→</a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[var(--border)] flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-xs text-[var(--text-muted)]">© 2026 MR Agentix LLC</span>
          <div className="flex flex-wrap items-center gap-4">
            <Link className="footer-link text-xs" href="/privacy">Privacy</Link>
            <Link className="footer-link text-xs" href="/terms">Terms of Service</Link>
            <span className="text-xs font-[var(--font-mono)] text-[var(--text-muted)]">mragentix.ai</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
