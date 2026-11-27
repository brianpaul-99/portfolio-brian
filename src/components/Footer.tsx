import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="relative z-0 -mt-14 bg-ink pt-14 text-faint-ink sm:-mt-16 sm:pt-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>
          © 2026 {site.name}. Built with Next.js.
        </p>
        <p className="text-faint-ink/70">{site.location}</p>
      </div>
    </footer>
  );
}
