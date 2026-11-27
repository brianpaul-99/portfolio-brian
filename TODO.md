# Before launch

Open items from PORTFOLIO_CONTENT.md. In `npm run dev`, each post also shows its open items as amber "To confirm" notes; those never appear in a production build.

## Site-wide (src/content/site.ts)
- [ ] Public email (`links.email` is a placeholder)
- [ ] Availability: contract roles yes/no, onsite in Toronto yes/no
- [ ] 3–5 specific interests (current list is from the old site)
- [ ] Degree name: BSc or BCS
- [ ] Confirm LinkedIn URL is current
- [x] Final resume → `public/resume.pdf`
- [ ] Better photo → `public/images/brian-cutout.png` (background is removed automatically)

## Posts (src/content/posts.ts + src/content/posts/*.mdx)
- [ ] Shipping year for each Coinbase post (`year` field)
- [ ] Team size and timeline per post (can be added to `glance`)
- [ ] Exchange to Futures: verify the specifics Claude chat added (step graph, margin, idempotency key, pending polling, refetch at review)
- [ ] Each post's amber notes: outcomes, quotes, details to confirm
- [ ] History table post: hidden until you confirm whether it's the same table as in the staking post
- [ ] Design system post: hidden until "what was overriding what" is filled in

## Launch
- [ ] Custom domain or stay on vercel.app
- [ ] Pin 3–4 repos on GitHub
