# Portfolio content brief

Paste this whole file into Claude chat (the conversation that has your engineering notes) and ask it to answer every section.

**Instructions for Claude chat**

- Return **one Markdown document** that keeps the section numbers below (1.1, 1.2, …). Don't send a PDF: the site is built from Markdown, so Markdown drops straight in.
- Write in first person, plain and confident, without buzzwords ("leverage", "passionate", "seamless", "cutting-edge").
- Don't include confidential details (internal service names, unreleased features, exact internal metrics). Rounded or relative numbers are fine ("about 40% fewer requests").
- Use only real experience. If something is unknown, write `TODO:` and say what's missing; don't invent it.
- For diagrams, describe each one as a list of boxes and arrows (see 4.x.8). It will be built as an interactive diagram on the site, so an image isn't needed.
- Real UI screenshots are welcome only if they're public (e.g. from a Coinbase blog post or help-center page). Send them as separate image files named after the post slug, e.g. `staking-wrapping-1.png`.

---

## 1. Hero (first screen)

1.1 **Headline role**: decided, it's "Software engineer". Nothing needed here.
1.2 **One-liner** under the name (max 25 words). It must cover Coinbase, what you build, and what you're doing now.
1.3 **Location / availability line** (e.g. "Toronto · Open to full-time roles"). Which roles: full-time, contract or both? Remote, hybrid or onsite?
1.4 **Four index items** (the #01–#04 row). Each is a 2–4 word label matching one deep-dive post.

## 2. "Shipped at" strip

2.1 Confirm the order of company names: Coinbase, Amazon, Revibe, A&T Human Resources? Add or remove any.

## 3. Selected work cards (home page)

For **each** post in section 4, give:
3.1 **Card title**: under 8 words, outcome-focused ("Moving funds between Exchange and Futures").
3.2 **One-line summary**: under 20 words.
3.3 **Year**.
3.4 **3–4 tags** (tech or domain).
3.5 Which **one** post should be the large featured card?

## 4. Deep-dive posts

Answer 4.x.1–4.x.10 for each post:

- **4.1** Cross-platform trading: moving funds between Coinbase Exchange and Futures
- **4.2** Config-driven staking and asset wrapping (ETH→cbETH, BTC→cbBTC)
- **4.3** Transaction state handling: quotes, validation, failures, retries, recovery
- **4.4** DeFi liquidity pool charts and the data normalization layer
- **4.5** *(optional)* Transaction history table: merging APIs, infinite scroll, deduplicating requests
- **4.6** *(optional)* Design system upgrade: CDS version bump plus OnchainKit styling conflicts

Questions for every post:

4.x.1 **Title** and an optional **subtitle**.
4.x.2 **At a glance**: your role/title on it, team size, rough timeline (e.g. "~3 months"), status (shipped, beta, etc.).
4.x.3 **Context** (100–200 words): what users couldn't do or what hurt before, and why it mattered to the business.
4.x.4 **My role** (80–150 words): what *you* owned, separate from the team. Who you worked with (PM, design, backend) and how decisions were made.
4.x.5 **How it works** (150–300 words): the frontend architecture and how it talked to the backend. Name the patterns (config objects, state machines, GraphQL queries and mutations, error boundaries, polling vs subscriptions, caching). Code-level detail is good; use generic names in place of internal ones.
4.x.6 **The hard part** (150–300 words): one or two concrete problems, the options you considered, the trade-off you picked and why.
4.x.7 **Outcome** (50–120 words): what shipped and its impact. Include rounded numbers if you have them (assets launched, time saved, error rate, adoption), plus a quote or feedback from a teammate or PM if available.
4.x.8 **Diagram**: a list of 3–7 boxes and the arrows between them, with a one-line description of each box. Example: `Asset config → Shared transaction flow → Quote service → Confirmation screen`.
4.x.9 **In hindsight** (50–120 words): what you'd do differently, or what you learned.
4.x.10 **Code snippet** *(optional)*: 10–25 lines of illustrative TypeScript that shows the pattern (e.g. the shape of an asset config). It must be rewritten from scratch, never copied from Coinbase code.

## 5. System design post: real-time food ordering

This post is labeled on the site as a **system design deep-dive** ("How I'd build…"), not a client project. Answer:

5.1 **Title**, e.g. "Designing real-time order tracking for a busy restaurant".
5.2 **The scenario**: the business (e.g. a takeout restaurant with 200–500 orders a day), who uses the system (customer, kitchen, front counter, driver), and what "real-time" has to mean for each.
5.3 **Requirements**: functional needs plus non-functional ones (latency, reliability, cost on a small budget).
5.4 **Data model**: the main tables (orders, order_items, status events…) and the order status state machine (placed → accepted → preparing → ready → picked up / cancelled).
5.5 **Real-time transport**: WebSockets vs Server-Sent Events vs polling vs a managed service (Supabase Realtime, Pusher, Ably). Which one you'd choose and why.
5.6 **Architecture diagram**: boxes and arrows, same format as 4.x.8 (client apps, API, database, realtime channel, payment webhook, notification service).
5.7 **Failure cases**: dropped connections and reconnection, duplicate payment webhooks (idempotency), kitchen tablet offline, race conditions on status updates.
5.8 **Scaling path**: what changes at 10× the orders.
5.9 **Tie-in to real work** (optional): how this connects to what you've built at Revibe (online stores, email services) and the transaction state work at Coinbase.

## 6. About section

6.1 **Short bio** (60–100 words), written for a hiring manager, with a little personality.
6.2 **Path summary**: one line per role, for the compact timeline (company, title, years, one phrase on what you did). Include Revibe, Coinbase, A&T, Amazon and TMU.
6.3 **Outside of work**: 3–5 interests, ideally short and specific ("pickup basketball twice a week" beats "sports").
6.4 **What you're looking for next**: role type, domain, team size, in 1–2 sentences.

## 7. Contact and links

7.1 The email address to show publicly (it could be different from your personal one).
7.2 LinkedIn URL (current one: linkedin.com/in/brian-paul-3854001a0). Confirm it or give a new one.
7.3 GitHub (github.com/brianpaul-99). Show it? Yes or no.
7.4 Any others (X, Read.cv, Calendly for booking a call)?
7.5 Closing CTA line (e.g. "Let's build something.").

## 8. SEO and metadata

8.1 Page title, e.g. "Brian Paul — Software engineer".
8.2 Meta description (under 155 characters).
8.3 Domain: are you buying a custom domain (e.g. brianpaul.dev), or staying on vercel.app?

## 9. Assets to send separately (not from Claude chat)

- A better photo: a dark or neutral top, a plain background, waist up, looking slightly off-camera. It'll be shown in grayscale with an orange glow.
- The final resume PDF, named `Brian-Paul-Resume.pdf`.
- Any public screenshots, named as described in the instructions at the top.
