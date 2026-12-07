import type { PropsWithChildren } from 'react';

interface SpotlightCardProps extends PropsWithChildren {
  className?: string;
  /** Kept so existing call sites compile; the cursor spotlight was removed 2026-12-07. */
  spotlightColor?: string;
}

/** A plain card wrapper. Hover feedback is the border change on `.card`. */
export default function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
  return <div className={`relative overflow-hidden ${className}`}>{children}</div>;
}
