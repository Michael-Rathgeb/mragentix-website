'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';

// '#' links are homepage sections; '/' links are standalone routes.
// Automation, Process, Stack, agent demo and ROI stay reachable via ⌘K.
const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#projects', label: 'Projects' },
  { href: '#icm-assistant', label: 'Assistant' },
  { href: '#faq', label: 'FAQ' },
  { href: '/work', label: 'Work' },
  { href: '/lab', label: 'Lab' },
  { href: '/about', label: 'About' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  // Escape and backdrop dismissals hand focus back to the toggle, so keyboard users aren't stranded.
  const toggleRef = useRef<HTMLButtonElement>(null);
  const dismissMenu = useCallback(() => {
    setMenuOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest('#nav-menu') && !target.closest('#nav-toggle')) {
        closeMenu();
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissMenu();
    };
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen, closeMenu, dismissMenu]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[var(--bg-base)]/95 border-b border-[var(--border)]'
          : 'bg-transparent'
      }`}
    >
      {/* Dimmed click-to-close backdrop under the open mobile menu (inside the header's stacking context, below its content). */}
      {menuOpen && (
        <div
          className="lg:hidden fixed inset-x-0 top-16 bottom-0 -z-10 bg-black/60"
          onClick={dismissMenu}
          aria-hidden
        />
      )}
      <div className="container flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-0 text-lg font-bold text-[var(--text-primary)] no-underline">
          MR Agentix
          <span className="text-[var(--accent)]">_</span>
        </a>

        <button
          id="nav-toggle"
          ref={toggleRef}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          <span
            className={`block w-6 h-0.5 bg-[var(--text-primary)] transition-transform duration-300 ${
              menuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[var(--text-primary)] transition-opacity duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[var(--text-primary)] transition-transform duration-300 ${
              menuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>

        <nav
          id="nav-menu"
          className={`${
            menuOpen
              ? 'flex flex-col absolute top-16 left-0 right-0 bg-[var(--bg-base)] border-y border-[var(--border)] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.7)] p-6 gap-4'
              : 'hidden'
          } lg:flex lg:static lg:flex-row lg:items-center lg:gap-6 lg:p-0 lg:bg-transparent lg:border-0 lg:shadow-none`}
        >
          {NAV_LINKS.map((link) => {
            const className = `text-sm transition-colors duration-200 no-underline ${
              link.href.startsWith('#') && activeSection === link.href.slice(1)
                ? 'text-[var(--accent)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`;
            return link.href.startsWith('/') ? (
              <Link key={link.href} href={link.href} onClick={closeMenu} className={className}>
                {link.label}
              </Link>
            ) : (
              <a key={link.href} href={link.href} onClick={closeMenu} className={className}>
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            onClick={closeMenu}
            className="btn btn--outline"
          >
            Book a call →
          </a>
        </nav>
      </div>
    </header>
  );
}
