import type { MDXComponents } from "mdx/types";
import type { ReactNode } from "react";
import { Flow } from "@/components/post/Flow";
import { Callout } from "@/components/post/Callout";
import { Todo } from "@/components/post/Todo";

function slugify(children: ReactNode): string {
  const text = Array.isArray(children) ? children.join("") : String(children ?? "");
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 id={slugify(children)} data-toc>
      {children}
    </h2>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto rounded-2xl border border-surface-line">
      <table>{children}</table>
    </div>
  ),
  Flow,
  Callout,
  Todo,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
