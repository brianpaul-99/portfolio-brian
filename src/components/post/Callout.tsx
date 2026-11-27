import type { ReactNode } from "react";

export function Callout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <aside className="rounded-2xl border border-surface-line bg-surface-raised px-5 py-4 text-[0.95rem]">
      {title && <p className="mb-1 font-semibold text-accent">{title}</p>}
      <div className="text-on-surface-muted [&>p]:m-0">{children}</div>
    </aside>
  );
}
