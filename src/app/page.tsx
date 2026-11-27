import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Panel } from "@/components/Panel";
import { Reveal } from "@/components/Reveal";
import { WorkGrid } from "@/components/WorkGrid";
import { Footer } from "@/components/Footer";
import { heroIndex, posts } from "@/content/posts";
import { site } from "@/content/site";
import { ArrowRightIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero index={heroIndex} />

        {/* Shipped at */}
        <Panel tone="ink-2" z={25}>
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-10 sm:flex-row sm:items-center sm:gap-12 sm:px-6">
            <p className="shrink-0 text-xs font-medium leading-snug text-faint-ink">
              Where I&apos;ve
              <br className="hidden sm:block" /> shipped
            </p>
            <ul className="flex flex-wrap items-center gap-x-10 gap-y-3">
              {site.shippedAt.map((c, i) => (
                <li
                  key={c}
                  className={`text-lg font-semibold tracking-tight sm:text-xl ${
                    i === 0 ? "text-paper" : "text-faint-ink"
                  }`}
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </Panel>

        {/* Work */}
        <Panel id="work" tone="surface" z={20}>
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
            <Reveal className="mb-12 grid gap-6 md:grid-cols-2 md:items-end">
              <div>
                <p className="font-medium text-accent">Selected work</p>
                <h2 className="mt-2 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">
                  Features I led,
                  <br />
                  and how they work
                </h2>
              </div>
              <p className="max-w-md text-lg leading-relaxed text-on-surface-muted md:justify-self-end">
                Deep dives into the product decisions, frontend architecture and backend wiring behind the work —
                the parts a resume can&apos;t show.
              </p>
            </Reveal>
            <WorkGrid posts={posts} />
          </div>
        </Panel>

        {/* About */}
        <Panel id="about" tone="ink" z={15}>
          <div className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-6 sm:py-28 md:grid-cols-[1.1fr_1fr]">
            <Reveal>
              <p className="font-medium text-ember">About</p>
              <h2 className="mt-2 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{site.about.heading}</h2>
              <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-ink">
                {site.about.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-8 rounded-2xl border border-ink-line bg-ink-2 p-5">
                <p className="text-sm font-medium text-ember">What I&apos;m looking for</p>
                <p className="mt-2 leading-relaxed text-paper">{site.about.lookingFor}</p>
              </div>
              <ul className="mt-8 flex flex-wrap gap-2">
                {site.about.interests.map((i) => (
                  <li key={i} className="rounded-full border border-ink-line px-3.5 py-1.5 text-sm text-muted-ink">
                    {i}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1}>
              <ol className="divide-y divide-ink-line border-y border-ink-line">
                {site.timeline.map((t) => (
                  <li key={t.company} className="group flex items-baseline justify-between gap-4 py-5">
                    <div>
                      <p
                        className={`text-lg font-semibold tracking-tight transition-colors ${
                          t.highlight ? "text-ember" : "text-paper group-hover:text-ember"
                        }`}
                      >
                        {t.company}
                      </p>
                      <p className="text-sm text-muted-ink">{t.title}</p>
                      <p className="mt-1 text-sm text-faint-ink">{t.what}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-faint-ink">{t.years}</span>
                  </li>
                ))}
              </ol>
              <a
                href={site.resumeHref}
                download="Brian-Paul-Resume.pdf"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-paper"
              >
                Download full resume
                <ArrowRightIcon className="size-4 text-ember transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </Panel>

        {/* Contact */}
        <Panel id="contact" tone="ember" z={10}>
          <div className="relative mx-auto max-w-6xl overflow-hidden px-4 py-20 sm:px-6 sm:py-28">
            <Reveal className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-end">
              <div>
                <h2 className="text-5xl font-bold leading-[0.95] tracking-[-0.03em] sm:text-7xl">
                  {site.contact.heading}
                </h2>
                <p className="mt-6 max-w-md text-lg text-white/80">{site.contact.body}</p>
              </div>
              <div className="flex flex-col gap-3">
                <ContactLink href={site.links.email} label="Email me" icon={<MailIcon className="size-5" />} />
                <ContactLink href={site.links.linkedin} label="LinkedIn" icon={<LinkedInIcon className="size-5" />} />
                <ContactLink href={site.links.github} label="GitHub" icon={<GitHubIcon className="size-5" />} />
              </div>
            </Reveal>
          </div>
        </Panel>

        <Footer />
      </main>
    </>
  );
}

function ContactLink({ href, label, icon }: { href: string; label: string; icon: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group flex items-center justify-between rounded-2xl bg-white/10 px-5 py-4 font-medium transition-colors hover:bg-ink"
    >
      <span className="flex items-center gap-3">
        {icon}
        {label}
      </span>
      <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}
