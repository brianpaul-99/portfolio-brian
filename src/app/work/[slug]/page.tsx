import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Panel } from "@/components/Panel";
import { Footer } from "@/components/Footer";
import { ReadingProgress } from "@/components/post/ReadingProgress";
import { Toc } from "@/components/post/Toc";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { getPost, posts } from "@/content/posts";
import { bodies } from "@/content/bodies";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

// Every post is prerendered from generateStaticParams, so reading the slug
// before the shell is fine; opt out of the dev-only instant-navigation check.
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.summary } : {};
}

export default async function PostPage({ params }: PageProps<"/work/[slug]">) {
  "use cache"; // Posts are static content, so each slug is cached as a whole page.
  const { slug } = await params;
  const post = getPost(slug);
  const Body = bodies[slug];
  if (!post || !Body) notFound();
  const i = posts.indexOf(post);
  const next = posts[(i + 1) % posts.length];

  return (
    <>
      <ReadingProgress />
      <Nav />
      <main>
        <header className="relative z-30 overflow-hidden rounded-b-[40px] bg-ink text-paper sm:rounded-b-[56px]">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-40 -top-40 size-[36rem] rounded-full bg-ember/30 blur-[120px]"
          />
          <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-32 sm:px-6 sm:pb-20 sm:pt-40">
            <Link
              href="/#work"
              className="group inline-flex items-center gap-2 text-sm text-muted-ink transition-colors hover:text-paper"
            >
              <ArrowLeftIcon className="size-4 transition-transform group-hover:-translate-x-1" /> All work
            </Link>
            <p className="mt-8 text-sm font-medium text-ember">
              {[post.kind === "system-design" ? "System design deep dive" : post.company, post.year, `${post.readingTime} read`]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-ink">{post.subtitle}</p>
            <dl className="mt-10 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3">
              {post.glance.map((g) => (
                <div key={g.label} className="rounded-2xl border border-ink-line bg-ink-2 px-4 py-3">
                  <dt className="text-xs text-faint-ink">{g.label}</dt>
                  <dd className="mt-0.5 font-medium">{g.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </header>

        <Panel tone="surface" z={20}>
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16">
            <aside className="hidden lg:block">
              <div className="sticky top-28">
                <Toc />
              </div>
            </aside>
            <article className="prose-post max-w-[68ch]">
              <Body />
            </article>
          </div>
        </Panel>

        <Panel tone="ink" z={10}>
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="text-sm text-faint-ink">Next up</p>
            <Link href={`/work/${next.slug}`} className="group mt-3 flex items-end justify-between gap-6">
              <span className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-paper transition-colors group-hover:text-ember sm:text-5xl">
                {next.title}
              </span>
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-ember text-white transition-transform group-hover:translate-x-1">
                <ArrowRightIcon className="size-6" />
              </span>
            </Link>
          </div>
        </Panel>
        <Footer />
      </main>
    </>
  );
}
