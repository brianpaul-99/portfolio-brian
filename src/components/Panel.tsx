import type { ReactNode } from "react";

const tones = {
  ink: "bg-ink text-paper",
  "ink-2": "bg-ink-2 text-paper",
  surface: "bg-surface text-on-surface",
  ember: "bg-ember text-white",
} as const;

/**
 * Stacked, rounded-bottom panel. Each panel tucks under the one above it,
 * which gives the page its layered "cards sliding up" feel.
 */
export function Panel({
  id,
  tone,
  z,
  children,
  className = "",
  last = false,
}: {
  id?: string;
  tone: keyof typeof tones;
  z: number;
  children: ReactNode;
  className?: string;
  last?: boolean;
}) {
  return (
    <section
      id={id}
      style={{ zIndex: z }}
      className={`relative -mt-14 scroll-mt-0 pt-14 sm:-mt-16 sm:pt-16 ${
        last ? "" : "rounded-b-[40px] sm:rounded-b-[56px]"
      } ${tones[tone]} ${className}`}
    >
      {children}
    </section>
  );
}
