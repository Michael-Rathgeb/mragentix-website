'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const VISIBILITY_EVENT = 'sticky-cta-visibility';

function isInViewport(element: Element | null) {
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
}

/**
 * Offers a compact CTA after the hero without covering content as visitors
 * scroll down. It returns on upward scroll and clears conversion/footer areas.
 */
export default function StickyCtaBar() {
  const [visiblePath, setVisiblePath] = useState<string | null>(null);
  const previousY = useRef(0);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname === '/book') return;

    previousY.current = window.scrollY;
    let routeSettled = false;
    const settleTimer = window.setTimeout(() => {
      previousY.current = window.scrollY;
      routeSettled = true;
    }, 500);

    const onScroll = () => {
      const currentY = window.scrollY;
      if (!routeSettled) {
        previousY.current = currentY;
        setVisiblePath(null);
        return;
      }

      const pastHero = currentY > window.innerHeight * 0.85;
      const scrollingUp = currentY < previousY.current - 2;
      const contactCard = document.querySelector('#contact .card');
      const blocked = isInViewport(contactCard) || isInViewport(document.querySelector('footer'));

      setVisiblePath(pastHero && scrollingUp && !blocked ? pathname : null);
      previousY.current = currentY;
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.clearTimeout(settleTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pathname]);

  const visible = visiblePath === pathname && pathname !== '/book';

  useEffect(() => {
    window.dispatchEvent(new CustomEvent(VISIBILITY_EVENT, { detail: visible }));
    return () => {
      window.dispatchEvent(new CustomEvent(VISIBILITY_EVENT, { detail: false }));
    };
  }, [visible]);

  return (
    <div
      className={`fixed right-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-3 z-[55] flex items-center justify-between gap-3 rounded-[14px] border border-[var(--border-accent)] bg-[var(--bg-elevated)] py-2 pr-2 pl-[0.9rem] shadow-[0_18px_50px_-20px_rgba(0,0,0,0.8),0_0_0_1px_rgba(0,229,160,0.06)] backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:right-auto sm:bottom-5 sm:left-1/2 sm:justify-start sm:rounded-full sm:bg-[rgba(13,17,23,0.82)] sm:pl-4 ${
        visible
          ? 'pointer-events-auto translate-y-0 sm:-translate-x-1/2'
          : 'pointer-events-none translate-y-[160%] sm:-translate-x-1/2 sm:translate-y-[140%]'
      }`}
      role="region"
      aria-label="Book a discovery call"
      aria-hidden={!visible}
      data-sticky-cta
      data-visible={visible}
    >
      <span className="whitespace-nowrap text-[0.82rem] text-[var(--text-secondary)]">
        <strong className="text-[var(--text-primary)]">Free discovery call</strong>
        <span className="hidden sm:inline"> · responds in &lt;24h</span>
      </span>
      {/* '/#contact' so the bar also works on subpages, where #contact doesn't exist. */}
      <Link href="/#contact" className="btn btn--primary btn--sm shrink-0 whitespace-nowrap" tabIndex={visible ? 0 : -1}>
        Book a call →
      </Link>
    </div>
  );
}
