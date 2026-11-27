// All home-page copy lives here. Source: PORTFOLIO_CONTENT.md (answers to CONTENT_BRIEF.md).
// Values still marked TODO need Brian's confirmation before launch.

export const site = {
  name: "Brian Paul",
  role: "Software engineer",
  location: "Toronto",
  // TODO: confirm contract roles are in scope, and whether onsite in Toronto is OK.
  availability: "Open to full time and contract roles · Remote or hybrid",
  intro:
    "I spent almost two years building trading and staking products at Coinbase. Now I build full stack Next.js sites for Toronto small businesses.",
  resumeHref: "/resume.pdf",
  meta: {
    title: "Brian Paul — Software engineer",
    description:
      "Brian Paul is a Toronto software engineer. Formerly at Coinbase building trading and staking products, now shipping full stack web apps.",
  },
  links: {
    email: "mailto:hello@example.com", // TODO: public email (content brief 7.1)
    linkedin: "https://www.linkedin.com/in/brian-paul-3854001a0/",
    github: "https://github.com/brianpaul-99",
  },
  shippedAt: ["Coinbase", "Amazon", "Revibe", "A&T Human Resources"],
  about: {
    heading: "I care most about the work where details matter.",
    body: [
      "I'm a software engineer in Toronto. I spent almost two years at Coinbase building trading, staking and DeFi products in React and TypeScript, plus internal Go APIs for admin tooling.",
      "The work I care most about is the kind where details matter: transaction states that never leave someone guessing, charts that never plot the wrong number, and architecture the next engineer can extend.",
      "These days I run engineering at Revibe, a small studio I started with a friend, shipping full stack Next.js sites for local businesses. I like owning things end to end.",
    ],
    lookingFor:
      "I'm looking for a frontend, full stack or product engineering role, ideally in fintech, AI or developer tools, on a small to mid sized team where engineers own features end to end. Remote or in Toronto.",
    // TODO: replace with 3–5 specific interests (content brief 6.3). These are from the old site.
    interests: ["Gym", "Hiking", "Music", "Basketball", "Art"],
  },
  timeline: [
    {
      company: "Revibe",
      title: "Lead engineer",
      years: "2026 — now",
      what: "Full stack Next.js sites, online stores and email services for Toronto small businesses",
    },
    {
      company: "Coinbase",
      title: "Software engineer",
      years: "2024 — 2025",
      what: "Staking, trading transfers, DeFi charts and Go admin APIs",
      highlight: true,
    },
    {
      company: "A&T Human Resources",
      title: "Software developer",
      years: "2023",
      what: "Accessible UI components in Next.js and TypeScript",
    },
    {
      company: "Amazon",
      title: "Software development engineer",
      years: "2022",
      what: "Cypress integration tests and system documentation",
    },
    {
      company: "Toronto Metropolitan University",
      title: "BSc, Computer Science", // TODO: confirm BSc vs BCS
      years: "2017 — 2021",
      what: "Computer science degree",
    },
  ],
  contact: {
    heading: "Let's talk.",
    body: "Building something that moves money, data or ideas? Have a role or a project in mind? My inbox is open.",
  },
};

export type Site = typeof site;
