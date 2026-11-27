"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

type Step = { label: string; detail: string };
type Branch = { from: string; to: string; label: string };

/**
 * Interactive box-and-arrow diagram. The main path runs left to right;
 * `branches` are extra arrows (loops back, side exits) listed underneath.
 * Hover or tap a step or a branch to see what it does.
 */
export function Flow({ steps, branches = [], caption }: { steps: Step[]; branches?: Branch[]; caption?: string }) {
  const [active, setActive] = useState<{ kind: "step" | "branch"; i: number }>({ kind: "step", i: 0 });

  const activeBranch = active.kind === "branch" ? branches[active.i] : null;
  const lit = (label: string) =>
    active.kind === "step" ? steps[active.i].label === label : activeBranch?.from === label || activeBranch?.to === label;

  return (
    <figure className="not-prose my-10 overflow-hidden rounded-[24px] bg-ink p-5 text-paper sm:p-7">
      <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
        {steps.map((s, i) => (
          <li key={s.label} className="flex flex-col items-center gap-2 md:flex-1 md:flex-row">
            <button
              type="button"
              onMouseEnter={() => setActive({ kind: "step", i })}
              onFocus={() => setActive({ kind: "step", i })}
              onClick={() => setActive({ kind: "step", i })}
              aria-pressed={active.kind === "step" && active.i === i}
              className={`w-full rounded-xl border px-3 py-3 text-center text-sm font-medium transition-all duration-300 ${
                lit(s.label)
                  ? "border-ember bg-ember/15 text-paper"
                  : "border-ink-line text-muted-ink hover:border-faint-ink"
              }`}
            >
              <span className="mb-1 block font-mono text-[10px] text-ember">{String(i + 1).padStart(2, "0")}</span>
              {s.label}
            </button>
            {i < steps.length - 1 && (
              <span aria-hidden className="shrink-0 rotate-90 text-lg leading-none text-faint-ink md:rotate-0">
                →
              </span>
            )}
          </li>
        ))}
      </ol>

      {branches.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Other paths">
          {branches.map((b, i) => (
            <li key={`${b.from}-${b.to}-${b.label}`}>
              <button
                type="button"
                onMouseEnter={() => setActive({ kind: "branch", i })}
                onFocus={() => setActive({ kind: "branch", i })}
                onClick={() => setActive({ kind: "branch", i })}
                aria-pressed={active.kind === "branch" && active.i === i}
                className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  active.kind === "branch" && active.i === i
                    ? "border-ember text-paper"
                    : "border-ink-line text-faint-ink hover:text-muted-ink"
                }`}
              >
                <span className="text-ember">↺</span> {b.from} → {b.to}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="relative mt-4 min-h-[4.5rem] rounded-xl bg-ink-2 px-4 py-3" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p
            key={`${active.kind}-${active.i}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="text-sm leading-relaxed text-muted-ink"
          >
            {activeBranch ? (
              <>
                <span className="font-medium text-paper">
                  {activeBranch.from} → {activeBranch.to}.
                </span>{" "}
                {activeBranch.label}
              </>
            ) : (
              <>
                <span className="font-medium text-paper">{steps[active.i].label}.</span> {steps[active.i].detail}
              </>
            )}
          </motion.p>
        </AnimatePresence>
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs text-faint-ink">{caption} · Hover or tap a step or path</figcaption>
      )}
    </figure>
  );
}
