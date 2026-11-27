"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import type { PostMeta } from "@/content/posts";
import { ArrowRightIcon, PinIcon } from "./icons";

export function Hero({ index }: { index: PostMeta[] }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  // Photo drifts gently against the cursor; the glow follows it.
  const photoX = useTransform(sx, (v) => v * -14);
  const photoY = useTransform(sy, (v) => v * -8);
  const glowX = useTransform(sx, (v) => `${50 + v * 12}%`);
  const glowY = useTransform(sy, (v) => `${45 + v * 10}%`);
  const glow = useTransform(
    [glowX, glowY],
    ([x, y]) =>
      `radial-gradient(60% 70% at ${x} ${y}, #ff5a24 0%, #e8471c 25%, #9e2a0c 55%, rgba(20,17,16,0) 85%)`,
  );

  function onMove(e: React.PointerEvent<HTMLElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
    my.set(((e.clientY - r.top) / r.height) * 2 - 1);
  }

  return (
    <section
      onPointerMove={onMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative z-30 overflow-hidden rounded-b-[40px] bg-ink text-paper sm:rounded-b-[56px]"
    >
      {/* Orange glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-[-20%] w-[110%] opacity-90 sm:right-[-10%] sm:w-[75%]"
        style={{ backgroundImage: glow }}
      />
      {/* Grain-free vignette to keep text readable */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent"
      />

      <div className="relative mx-auto grid min-h-[100svh] max-w-6xl grid-rows-[1fr_auto] px-4 pt-24 sm:px-6">
        <div className="grid items-end gap-8 md:grid-cols-[1.15fr_1fr]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 self-center pb-6 md:pb-16"
          >
            <p className="mb-4 text-lg font-medium text-ember">Hey, I&apos;m</p>
            <h1 className="text-[clamp(3.75rem,12vw,8.5rem)] font-bold leading-[0.88] tracking-[-0.04em]">
              Brian
              <br />
              Paul
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-ink">
              <span className="font-medium text-paper">{site.role}.</span> {site.intro}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/#work"
                className="group flex items-center gap-2 rounded-full bg-ember py-2 pl-5 pr-2 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
              >
                Read my work
                <span className="grid size-8 place-items-center rounded-full bg-white text-ember transition-transform group-hover:translate-x-0.5">
                  <ArrowRightIcon className="size-4" />
                </span>
              </Link>
              <span className="flex items-center gap-1.5 text-sm text-faint-ink">
                <PinIcon className="size-4" /> {site.location} · {site.availability}
              </span>
            </div>
          </motion.div>

          <motion.div
            style={{ x: photoX, y: photoY }}
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="pointer-events-none relative -mx-4 h-[52svh] self-end md:mx-0 md:h-[78svh]"
          >
            <Image
              src="/images/brian-cutout.png"
              alt="Portrait of Brian Paul"
              fill
              priority
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-contain object-bottom [filter:grayscale(1)_contrast(1.15)_brightness(0.95)] drop-shadow-[0_0_60px_rgba(232,71,28,0.35)]"
            />
          </motion.div>
        </div>

        {/* Index row */}
        <ol className="relative z-10 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 py-6 sm:grid-cols-4">
          {index.map((p, i) => (
            <li key={p.slug}>
              <Link href={`/work/${p.slug}`} className="group block text-sm">
                <span className="font-mono text-xs text-ember">#{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1 flex items-center gap-1.5 text-muted-ink transition-colors group-hover:text-paper">
                  {p.index}
                  <ArrowRightIcon className="size-3.5 -translate-x-1 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
