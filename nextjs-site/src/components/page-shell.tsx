'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/work', label: 'Work' },
  { href: '/lab', label: 'Lab' },
  { href: '/about', label: 'About' },
];

/**
 * Chrome for standalone routes (/services, /work, /lab, /about, /book, /privacy). The homepage Nav and
 * Footer use in-page hash anchors, so subpages get this lighter shell whose
 * links all resolve from any route.
 */
export default function PageShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const dismissMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') dismissMenu();
    };

    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [dismissMenu, menuOpen]);

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--bg-base)]/95">
        <div className="container relative z-50 flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center text-lg font-bold text-[var(--text-primary)] no-underline">
            MR Agentix<span className="text-[var(--accent)] animate-pulse">_</span>
          </Link>

          <button
            id="page-nav-toggle"
            ref={toggleRef}
            type="button"
            className="flex flex-col gap-1.5 p-2 sm:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
            aria-controls="page-nav-menu"
            aria-expanded={menuOpen}
          >
            <span
              className={`block h-0.5 w-6 bg-[var(--text-primary)] transition-transform duration-300 ${
                menuOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-[var(--text-primary)] transition-opacity duration-300 ${
                menuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-[var(--text-primary)] transition-transform duration-300 ${
                menuOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>

          <nav
            id="page-nav-menu"
            className={`absolute top-16 right-0 left-0 z-50 flex-col gap-2 border-b border-[var(--border)] bg-[var(--bg-base)]/98 p-6 shadow-2xl backdrop-blur-md sm:static sm:flex sm:flex-row sm:items-center sm:gap-4 sm:border-0 sm:bg-transparent sm:p-0 sm:shadow-none md:gap-6 ${
              menuOpen ? 'flex' : 'hidden'
            }`}
            aria-label="Primary"
          >
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="py-2 text-sm text-[var(--text-secondary)] no-underline transition-colors hover:text-[var(--text-primary)] sm:py-0"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/book" onClick={closeMenu} className="btn btn--outline btn--sm mt-2 justify-center sm:mt-0">
              Book a call →
            </Link>
          </nav>
        </div>

        {menuOpen && (
          <button
            type="button"
            className="fixed inset-0 top-16 z-40 bg-black/60 backdrop-blur-sm sm:hidden"
            onClick={dismissMenu}
            aria-label="Close navigation"
          />
        )}
      </header>

      <div className="flex flex-1 flex-col">{children}</div>

      <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg-surface)]/40">
        <div className="container py-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <Link href="/" className="text-base font-bold text-[var(--text-primary)] no-underline">
              MR Agentix<span className="text-[var(--accent)]">_</span>
            </Link>
            <p className="text-sm text-[var(--text-secondary)] mt-1">St. Louis, MO. Working nationwide.</p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Footer navigation">
            {LINKS.map((link) => (
              <Link key={link.href} className="footer-link" href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link className="footer-link" href="/book">Book</Link>
            <Link className="footer-link" href="/privacy">Privacy</Link>
            <Link className="footer-link" href="/terms">Terms of Service</Link>
            <a className="footer-link" href="mailto:hello@mragentix.ai">hello@mragentix.ai</a>
          </nav>
        </div>
        <div className="container pb-8">
          <span className="text-xs text-[var(--text-muted)]">© 2026 MR Agentix LLC</span>
        </div>
      </footer>
    </div>
  );
}
