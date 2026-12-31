export const SITE = {
  name: "OnPlusOne Skills",
  domain: "skills.onplusone.in",
  url: "https://skills.onplusone.in",
  byline: "Raghav Raja",
  role: "0-to-1 GTM & AI Operator",
  description:
    "AI skills for EIR & Founder's Office: playbooks with send gates, verification rules, and failure modes.",
  homeTitle: "AI skills for EIR & Founder's Office",
} as const;

export const NEWSLETTER = {
  name: "Fast Forward",
  url: "https://onplusoneskills.substack.com",
  subscribeUrl: "https://onplusoneskills.substack.com/subscribe",
} as const;

export const UMAMI = {
  scriptSrc: "https://cloud.umami.is/script.js",
  websiteId: "39474968-e322-47d0-b403-ea07776e4f13",
} as const;

export const CATEGORIES = {
  "founders-office": {
    slug: "founders-office",
    label: "Founder's Office",
    blurb: "Writing, briefing, and operator craft for the office of the founder.",
  },
  "gtm-outbound": {
    slug: "gtm-outbound",
    label: "GTM Outbound",
    blurb: "Cold outreach, sequencing, and send-quality gates.",
  },
  "research-intel": {
    slug: "research-intel",
    label: "Research & Intel",
    blurb: "Account research, verification, and competitor teardowns.",
  },
  "ops-decision-making": {
    slug: "ops-decision-making",
    label: "Ops & Decision-Making",
    blurb: "Structured stress-tests for plans, specs, and strategy.",
  },
} as const;

export const LANES = {
  lived: {
    slug: "lived",
    label: "Lived Skill",
    blurb: "Written from operating practice.",
  },
  curated: {
    slug: "curated",
    label: "Curated from GitHub",
    blurb: "Adapted from a public GitHub skill, with operator notes.",
  },
} as const;

export type CategorySlug = keyof typeof CATEGORIES;
export type LaneSlug = keyof typeof LANES;

export function categoryLabel(slug: string): string {
  return CATEGORIES[slug as CategorySlug]?.label ?? slug;
}

export function laneLabel(slug: string): string {
  return LANES[slug as LaneSlug]?.label ?? slug;
}

export function laneBadge(slug: string): string {
  if (slug === "lived") return "Lived";
  if (slug === "curated") return "Curated";
  return slug;
}

export function skillPath(category: string, slug: string): string {
  return `/skills/${category}/${slug}/`;
}

export function rawSkillPath(category: string, slug: string): string {
  return `/raw/${category}/${slug}.md`;
}

export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).toString();
}

export function formatVerifiedDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}
