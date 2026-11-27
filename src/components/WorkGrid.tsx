import Link from "next/link";
import type { PostMeta } from "@/content/posts";
import { ArrowUpRightIcon } from "./icons";
import { Reveal } from "./Reveal";

const postLabel = (p: PostMeta) =>
  [p.company, p.year, p.hidden ? "Hidden in production" : null].filter(Boolean).join(" · ");

export function WorkGrid({ posts }: { posts: PostMeta[] }) {
  const featured = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p !== featured);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Reveal className="md:row-span-2">
        <FeaturedCard post={featured} />
      </Reveal>
      {rest.map((p, i) => (
        <Reveal key={p.slug} delay={0.06 * (i + 1)}>
          <WorkCard post={p} />
        </Reveal>
      ))}
    </div>
  );
}

function FeaturedCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/work/${post.slug}`}
      className="group relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] bg-ink p-7 text-paper transition-transform duration-500 hover:-translate-y-1 sm:p-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-ember/40 blur-3xl transition-all duration-700 group-hover:bg-ember/60 group-hover:scale-125"
      />
      <div className="relative flex items-center justify-between">
        <span className="text-sm font-medium text-ember">
          {postLabel(post)}
        </span>
        <span className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-ember">
          <ArrowUpRightIcon className="size-5 transition-transform group-hover:rotate-45" />
        </span>
      </div>
      <div className="relative">
        <p className="font-mono text-xs uppercase tracking-widest text-faint-ink">Featured case study</p>
        <h3 className="mt-3 max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
          {post.title}
        </h3>
        <p className="mt-4 max-w-md text-muted-ink">{post.summary}</p>
        <Tags tags={post.tags} readingTime={post.readingTime} dark />
      </div>
    </Link>
  );
}

function WorkCard({ post }: { post: PostMeta }) {
  const isDesign = post.kind === "system-design";
  return (
    <Link
      href={`/work/${post.slug}`}
      className={`group relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-[24px] border bg-surface-raised p-6 transition-all duration-500 hover:-translate-y-1 hover:border-ember/60 ${
        isDesign ? "border-dashed border-ember/50" : "border-surface-line"
      }`}
    >
      <span
        aria-hidden
        className="absolute inset-x-6 top-0 h-[3px] origin-left scale-x-0 rounded-b-full bg-ember transition-transform duration-500 group-hover:scale-x-100"
      />
      <div className="flex items-start justify-between gap-4">
        <span className="text-sm font-medium text-accent">
          {postLabel(post)}
        </span>
        <ArrowUpRightIcon className="size-5 text-on-surface-faint transition-all group-hover:rotate-45 group-hover:text-accent" />
      </div>
      <div>
        <h3 className="text-xl font-semibold leading-snug tracking-tight text-on-surface">{post.title}</h3>
        {/* Summary reveals on hover for pointer devices, always visible on touch */}
        <div className="grid transition-all duration-500 [grid-template-rows:1fr] [@media(hover:hover)]:[grid-template-rows:0fr] [@media(hover:hover)]:group-hover:[grid-template-rows:1fr] [@media(hover:hover)]:group-focus-visible:[grid-template-rows:1fr]">
          <p className="overflow-hidden pt-2 text-sm leading-relaxed text-on-surface-muted">{post.summary}</p>
        </div>
        <Tags tags={post.tags} readingTime={post.readingTime} />
      </div>
    </Link>
  );
}

function Tags({ tags, readingTime, dark }: { tags: string[]; readingTime: string; dark?: boolean }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
      {tags.map((t) => (
        <span
          key={t}
          className={`rounded-full px-2.5 py-1 ${dark ? "bg-white/10 text-paper" : "bg-chip text-chip-fg"}`}
        >
          {t}
        </span>
      ))}
      <span className={dark ? "text-faint-ink" : "text-on-surface-faint"}>{readingTime} read</span>
    </div>
  );
}
