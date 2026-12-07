'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import AnimatedContent from '@/components/ui/animated-content';
import SectionHeader from '@/components/ui/section-header';
import { OFFER_ICONS } from '@/components/offer-icons';
import { OFFER_GROUPS, offersInGroup, type Offer, type OfferGroupId, type OfferId } from '@/content/offers';

/**
 * Homepage services, tabbed. One group on screen at a time: a list of offer
 * names on the left and a single detail panel on the right, so tags, proof and
 * the "included" list only ever show for the selected offer. Below lg the list
 * becomes an accordion and the detail opens under the tapped row.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

function OfferDetail({ offer }: { offer: Offer }) {
  return (
    <div>
      <p className="text-[var(--text-secondary)] leading-relaxed">{offer.outcome}</p>
      <ul className="mt-5 space-y-2">
        {offer.included.map((item) => (
          <li key={item} className="flex gap-2 text-sm text-[var(--text-secondary)]">
            <span className="mt-1 flex-shrink-0 text-[var(--accent)]" aria-hidden>
              ▸
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {offer.proof.length > 0 && (
        <div className="mt-5">
          <p className="mb-2 font-[var(--font-mono)] text-xs uppercase tracking-wide text-[var(--text-muted)]">proof</p>
          <ul className="flex flex-wrap gap-2">
            {offer.proof.map((p) => (
              <li key={p.label} className="list-none">
                <Link href={p.href} className="tag no-underline hover:text-[var(--accent)]">
                  {p.label} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[var(--border)] pt-4">
        <p className="mr-auto font-[var(--font-mono)] text-xs text-[var(--text-muted)]">{offer.tags.join(' · ')}</p>
        {offer.links?.map((l) => (
          <Link key={l.href} href={l.href} className="text-sm font-medium text-[var(--accent)] hover:underline">
            {l.label} →
          </Link>
        ))}
        <Link href={`/services#${offer.id}`} className="text-sm font-medium text-[var(--accent)] hover:underline">
          Details →
        </Link>
        <a href="#contact" className="text-sm font-medium text-[var(--accent)] hover:underline">
          Talk to us about this →
        </a>
      </div>
    </div>
  );
}

export default function ServicesTabs({ id = 'services' }: { id?: string }) {
  const [group, setGroup] = useState<OfferGroupId>(OFFER_GROUPS[0].id);
  const offers = offersInGroup(group);
  const [active, setActive] = useState<OfferId>(offers[0].id);
  /** Below lg the detail sits under the row and can be closed again. */
  const [openMobile, setOpenMobile] = useState<OfferId | null>(null);

  const current = offers.find((o) => o.id === active) ?? offers[0];
  const groupMeta = OFFER_GROUPS.find((g) => g.id === group)!;

  const pickGroup = (next: OfferGroupId) => {
    setGroup(next);
    setActive(offersInGroup(next)[0].id);
    setOpenMobile(null);
  };

  return (
    <section id={id} className="section">
      <div className="section__bg">
        <div className="glow-orb glow-orb--emerald" style={{ width: 380, height: 380, top: '-5%', left: '-10%', opacity: 0.35 }} />
      </div>
      <div className="container">
        <SectionHeader
          eyebrow="// what we build"
          title={
            <>
              Build it, run it, <span className="text-gradient">or teach it.</span>
            </>
          }
          lede="Three ways to work with me. Pick one, then pick an offer to see what is included and the system that proves it."
          className="mb-8"
        />

        <AnimatedContent>
          <div
            role="tablist"
            aria-label="Service groups"
            className="inline-flex max-w-full gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-surface)] p-1"
          >
            {OFFER_GROUPS.map((g) => {
              const selected = g.id === group;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  id={`${id}-tab-${g.id}`}
                  aria-selected={selected}
                  aria-controls={`${id}-panel`}
                  onClick={() => pickGroup(g.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition-colors sm:px-6 ${
                    selected ? 'text-[var(--bg-base)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId={`${id}-tab-pill`}
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="relative z-10">
                    {g.label}
                    <span className={`ml-2 font-[var(--font-mono)] text-xs ${selected ? 'opacity-70' : 'text-[var(--text-muted)]'}`}>
                      {offersInGroup(g.id).length}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={group}
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${group}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="mt-6"
            >
              <p className="mb-5 text-[var(--text-secondary)]">
                <span className="text-[var(--text-primary)]">{groupMeta.title}</span> {groupMeta.lede}
              </p>

              <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <ul className="m-0 list-none border-t border-[var(--border)] p-0">
                  {offers.map((offer) => {
                    const isActive = offer.id === current.id;
                    const isOpen = openMobile === offer.id;
                    return (
                      <li key={offer.id} className="border-b border-[var(--border)]">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={`${id}-offer-${offer.id}`}
                          onMouseEnter={() => setActive(offer.id)}
                          onFocus={() => setActive(offer.id)}
                          onClick={() => {
                            setActive(offer.id);
                            setOpenMobile(isOpen ? null : offer.id);
                          }}
                          className="group relative flex w-full cursor-pointer items-center gap-3 px-3 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          {isActive && (
                            <motion.span
                              layoutId={`${id}-row`}
                              className="absolute inset-0 hidden rounded-lg border-l-2 border-[var(--accent)] bg-[var(--accent-glow)] lg:block"
                              transition={{ type: 'spring', stiffness: 480, damping: 40 }}
                            />
                          )}
                          <span
                            className={`relative z-10 flex-shrink-0 transition-colors ${
                              isActive ? 'text-[var(--accent)]' : 'text-[var(--text-muted)] group-hover:text-[var(--accent)]'
                            }`}
                            aria-hidden
                          >
                            {OFFER_ICONS[offer.id]}
                          </span>
                          <span
                            className={`relative z-10 flex-1 font-medium transition-colors ${
                              isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {offer.title}
                          </span>
                          <span
                            className="relative z-10 text-xl leading-none text-[var(--text-muted)] transition-transform duration-300 lg:hidden"
                            style={{ transform: isOpen ? 'rotate(45deg)' : 'none' }}
                            aria-hidden
                          >
                            +
                          </span>
                          <span
                            className={`relative z-10 hidden text-[var(--accent)] transition-opacity lg:inline ${isActive ? 'opacity-100' : 'opacity-0'}`}
                            aria-hidden
                          >
                            →
                          </span>
                        </button>
                        {/* Accordion body, small screens only. */}
                        <div
                          id={`${id}-offer-${offer.id}`}
                          inert={!isOpen}
                          className="grid transition-[grid-template-rows,opacity] duration-300 lg:hidden"
                          style={{ gridTemplateRows: isOpen ? '1fr' : '0fr', opacity: isOpen ? 1 : 0 }}
                        >
                          <div className="overflow-hidden">
                            <div className="px-3 pb-5 pt-1">
                              <OfferDetail offer={offer} />
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                {/* Detail panel, large screens only. Follows hover, focus and click. */}
                <div className="card card--accent hidden min-h-[430px] p-7 lg:block" aria-live="polite">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.18, ease: EASE }}
                    >
                      <div className="mb-4 flex items-center gap-3">
                        <div className="icon-chip flex-shrink-0">{OFFER_ICONS[current.id]}</div>
                        <h3 className="text-xl font-semibold text-[var(--text-primary)]">{current.title}</h3>
                      </div>
                      <OfferDetail offer={current} />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </AnimatedContent>

        <AnimatedContent delay={0.1} className="mt-10">
          <Link href="/services" className="btn btn--ghost">
            See every service in detail →
          </Link>
        </AnimatedContent>
      </div>
    </section>
  );
}
