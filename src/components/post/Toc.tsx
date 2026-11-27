"use client";

import { useEffect, useState } from "react";

type Item = { id: string; text: string };

/** Sticky section list built from the post's h2s, highlighting the one in view. */
export function Toc() {
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const heads = Array.from(document.querySelectorAll<HTMLHeadingElement>("h2[data-toc]"));
    // Reading headings from the DOM after mount is the point of this effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setItems(heads.map((h) => ({ id: h.id, text: h.textContent ?? "" })));

    // Active = the last heading that has scrolled past 30% of the viewport.
    const onScroll = () => {
      const line = window.innerHeight * 0.3;
      let current = heads[0]?.id ?? "";
      for (const h of heads) if (h.getBoundingClientRect().top <= line) current = h.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!items.length) return null;

  return (
    <nav aria-label="On this page" className="text-sm">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-on-surface-faint">On this page</p>
      <ul className="space-y-1 border-l border-surface-line">
        {items.map((it) => (
          <li key={it.id}>
            <a
              href={`#${it.id}`}
              className={`-ml-px block border-l-2 py-1 pl-3 transition-colors ${
                active === it.id
                  ? "border-ember text-on-surface"
                  : "border-transparent text-on-surface-faint hover:text-on-surface"
              }`}
            >
              {it.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
