'use client';

import { useState, useEffect } from 'react';

function isInViewport(element: Element | null) {
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight;
}

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [ctaVisible, setCtaVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const contactCard = document.querySelector('#contact .card');
      const blocked = isInViewport(contactCard) || isInViewport(document.querySelector('footer'));
      setVisible(window.scrollY > window.innerHeight && !blocked);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleCtaVisibility = (event: Event) => {
      setCtaVisible((event as CustomEvent<boolean>).detail);
    };

    const frame = window.requestAnimationFrame(() => {
      const cta = document.querySelector<HTMLElement>('[data-sticky-cta]');
      setCtaVisible(cta?.dataset.visible === 'true');
    });
    window.addEventListener('sticky-cta-visibility', handleCtaVisibility);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('sticky-cta-visibility', handleCtaVisibility);
    };
  }, []);

  const show = visible && !ctaVisible;

  return (
    <a
      href="#hero"
      className={`fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-[var(--bg-surface)] border border-[var(--border)] flex items-center justify-center text-[var(--accent)] shadow-lg transition-all duration-300 no-underline hover:bg-[var(--bg-elevated)] hover:border-[var(--accent)] ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-label="Back to top"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
    >
      <span className="text-lg">↑</span>
    </a>
  );
}
