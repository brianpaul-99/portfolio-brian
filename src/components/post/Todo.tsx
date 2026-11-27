import type { ReactNode } from "react";

/**
 * A note for Brian about something still to confirm. Visible in `npm run dev`
 * only; production builds render nothing, so a stray TODO can never ship.
 */
export function Todo({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === "production") return null;
  return (
    <aside className="rounded-xl border border-dashed border-amber-500/70 bg-amber-400/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-300 [&>p]:m-0 [&>p]:text-inherit">
      <span className="mr-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider">To confirm</span>
      {children}
    </aside>
  );
}
