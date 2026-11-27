// Registry of deep-dive posts. Each slug has a matching MDX body in
// src/content/posts/<slug>.mdx, registered in src/content/bodies.ts.

export type PostMeta = {
  slug: string;
  index?: string; // label in the hero index row; only the posts listed in heroIndex use it
  title: string;
  subtitle: string;
  summary: string; // one line on the home-page card
  company: string;
  year?: string; // TODO: shipping year for each Coinbase post (2024 or 2025)
  tags: string[];
  readingTime: string;
  kind: "case-study" | "system-design";
  featured?: boolean;
  glance: { label: string; value: string }[];
  /** Hidden in production until the open questions are answered. Visible in dev. */
  hidden?: boolean;
};

const allPosts: PostMeta[] = [
  {
    slug: "staking-and-wrapping",
    index: "Config driven staking",
    title: "One config, many assets: staking and wrapping at Coinbase",
    subtitle: "How a configuration driven design let ETH→cbETH and BTC→cbBTC share one flow",
    summary:
      "A configuration driven architecture that lets new assets like cbETH and cbBTC launch without new code.",
    company: "Coinbase",
    tags: ["React", "TypeScript", "Architecture", "Staking"],
    readingTime: "5 min",
    kind: "case-study",
    featured: true,
    glance: [
      { label: "Role", value: "Frontend owner, planning to production" },
      { label: "Stack", value: "React, TypeScript" },
      { label: "Status", value: "Shipped" },
    ],
  },
  {
    slug: "exchange-futures-transfers",
    index: "Exchange to Futures transfers",
    title: "Moving funds between Coinbase Exchange and Futures",
    subtitle: "A multi step transfer modal built from scratch, where every path has to keep balances correct",
    summary:
      "Built a branching multi step modal that moves funds between Coinbase Exchange and Futures accounts.",
    company: "Coinbase",
    tags: ["React", "TypeScript", "GraphQL", "Trading"],
    readingTime: "7 min",
    kind: "case-study",
    glance: [
      { label: "Role", value: "Frontend lead, built the modal from scratch" },
      { label: "Stack", value: "React, TypeScript, GraphQL" },
      { label: "Status", value: "Shipped" },
    ],
  },
  {
    slug: "transaction-states",
    index: "Transaction states",
    title: "Designing transaction states people can trust",
    subtitle: "Quotes, validation, failures, retries and recovery in money movement flows",
    summary:
      "Quotes, validation, failures, retries and recovery, designed so users always know where their money is.",
    company: "Coinbase",
    tags: ["React", "State management", "Error handling", "Fintech"],
    readingTime: "4 min",
    kind: "case-study",
    glance: [
      { label: "Role", value: "Designed and built the state handling" },
      { label: "Stack", value: "React, TypeScript" },
      { label: "Status", value: "Shipped" },
    ],
  },
  {
    slug: "defi-pool-charts",
    index: "DeFi pool charts",
    title: "Reliable charts from messy data",
    subtitle: "Price and volume charts for DeFi liquidity pools, and the layer that made them trustworthy",
    summary:
      "A normalization layer that turns inconsistent API responses into accurate price and volume charts.",
    company: "Coinbase",
    tags: ["React", "Data visualization", "DeFi", "TypeScript"],
    readingTime: "4 min",
    kind: "case-study",
    glance: [
      { label: "Role", value: "Built the charts and the normalization layer" },
      { label: "App", value: "Verified Pools" },
      { label: "Status", value: "Shipped" },
    ],
  },
  {
    slug: "transaction-history-table",
    title: "One history table, several APIs",
    subtitle: "Merging data sources, infinite scroll, and cutting duplicate requests",
    summary: "Merged several data sources into one infinite scroll table and removed duplicate requests.",
    company: "Coinbase",
    tags: ["React", "Pagination", "Data fetching", "APIs"],
    readingTime: "3 min",
    kind: "case-study",
    glance: [
      { label: "Role", value: "Built the table and its data fetching" },
      { label: "Stack", value: "React, TypeScript" },
      { label: "Status", value: "Shipped" },
    ],
    // TODO: confirm whether this is the same table as in the staking post (content file 4.5).
    hidden: true,
  },
  {
    slug: "design-system-upgrade",
    title: "Upgrading a design system without breaking wallets",
    subtitle: "Leading a Coinbase Design System upgrade and untangling its conflicts with OnchainKit",
    summary: "Led a Coinbase Design System upgrade and resolved its conflicts with OnchainKit.",
    company: "Coinbase",
    tags: ["Design systems", "CSS", "OnchainKit", "Debugging"],
    readingTime: "3 min",
    kind: "case-study",
    glance: [
      { label: "Role", value: "Led the CDS upgrade" },
      { label: "App", value: "Verified Pools" },
      { label: "Status", value: "Shipped" },
    ],
    // TODO: needs the one-sentence cause of the conflict (content file 4.6.5).
    hidden: true,
  },
  {
    slug: "realtime-food-ordering",
    title: "Designing real time order tracking for a busy takeout restaurant",
    subtitle: "A system design deep dive: state machine, realtime transport, idempotent payments, and what changes at 10×",
    summary:
      "Order state machine, realtime transport, idempotent payments and what breaks at 10× scale.",
    company: "System design",
    tags: ["Postgres", "Supabase Realtime", "Stripe webhooks"],
    readingTime: "6 min",
    kind: "system-design",
    glance: [
      { label: "Type", value: "System design exercise" },
      { label: "Scale", value: "200 to 500 orders a day" },
      { label: "Stack", value: "Next.js, Postgres, Stripe" },
    ],
  },
];

const isProd = process.env.NODE_ENV === "production";

/** Posts that are live. Hidden posts only show up in development. */
export const posts: PostMeta[] = allPosts.filter((p) => !(isProd && p.hidden));

export const heroIndex: PostMeta[] = [
  "staking-and-wrapping",
  "exchange-futures-transfers",
  "transaction-states",
  "defi-pool-charts",
].map((slug) => allPosts.find((p) => p.slug === slug)!);

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
