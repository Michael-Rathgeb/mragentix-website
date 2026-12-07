/**
 * Content model for projects and case studies.
 *
 * Data only (no JSX) so it can be read by server components, generateStaticParams,
 * sitemap and opengraph-image without pulling client code. Card icons are mapped
 * by slug in the component that renders them.
 */

/** A claim that has been checked against the claim register. */
export interface Outcome {
  /** Plain-language claim, no em dashes, no unverified figures. */
  claim: string;
  /** Where it was verified (repo path, live system). Never rendered. */
  source: string;
  /** ISO date the claim was last verified. */
  verified: string;
}

export type LinkKind = 'repo' | 'live' | 'writeup' | 'demo';

export interface ProjectLink {
  label: string;
  href: string;
  /** 'repo' is source only and must never be labelled as live. */
  kind: LinkKind;
}

/** Credit for third-party open source a project is derived from. */
export interface UpstreamCredit {
  name: string;
  href: string;
  license: string;
  /** e.g. "Mike's extension of the upstream project, not a from-scratch build." */
  note?: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  detail?: string;
  /** Optional lane/column for the diagram layout, e.g. 'input', 'core', 'output'. */
  group?: string;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface Architecture {
  summary: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}

/** One-line headline shown on the card, e.g. { value: '13', label: 'parallel agents' }. Verified facts only. */
export interface CardMetric {
  value: string;
  label: string;
}

/**
 * 'published' renders a /work/[slug] case study and appears in the sitemap.
 * 'draft' is type-valid but not routed; content is still being written.
 */
export type ProjectStatus = 'published' | 'draft';

export interface Project {
  slug: string;
  title: string;
  /** Short line under the title. */
  tagline: string;
  /** Card paragraph and case-study intro. */
  summary: string;
  /** Mike's role, e.g. "Designed, built and runs it". */
  role: string;
  /** e.g. "2026". Omit when not confirmed. */
  period?: string;
  stack: string[];
  /** Card bullet list. */
  highlights: string[];
  problem: string;
  approach: string[];
  architecture?: Architecture;
  /** Claim-register-safe only. */
  outcomes: Outcome[];
  links: ProjectLink[];
  metric?: CardMetric;
  /** Renders as the flagship card on the homepage. Exactly one project should set it. */
  featured: boolean;
  /** Shown on the homepage project grid. */
  showOnHome: boolean;
  status: ProjectStatus;
  upstreamCredit?: UpstreamCredit;
  /** True only when written consent to name the client is on file. */
  clientConsent: boolean;
}

/** Smaller client-work cards. Anonymized unless clientConsent is true. */
export interface ClientWork {
  id: string;
  emoji: string;
  name: string;
  industry: string;
  type: string;
  badge: string;
  links: ProjectLink[];
  clientConsent: boolean;
}
