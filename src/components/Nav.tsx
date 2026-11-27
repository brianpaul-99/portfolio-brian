"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";
import { ArrowDownIcon } from "./icons";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-ink/80 backdrop-blur-md border-b border-ink-line" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="text-[15px] font-semibold tracking-tight text-paper">
          brian<span className="text-ember">.</span>paul
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <ul className="hidden items-center gap-1 sm:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="rounded-full px-3 py-2 text-sm text-muted-ink transition-colors hover:text-paper"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <a
            href={site.resumeHref}
            download="Brian-Paul-Resume.pdf"
            className="group flex items-center gap-2 rounded-full bg-paper py-1.5 pl-4 pr-1.5 text-sm font-medium text-ink transition-transform hover:scale-[1.03]"
          >
            Resume
            <span className="grid size-7 place-items-center rounded-full bg-ember text-white transition-transform group-hover:translate-y-0.5">
              <ArrowDownIcon className="size-3.5" />
            </span>
          </a>
        </div>
      </nav>
    </header>
  );
}
