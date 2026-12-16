"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// "Work" goes to the top of the home page, not to its #work anchor: the
// project list starts right under the hero, and people reach for this link
// to get home. It lights up there and on every case study. /services lives in
// the footer and on /about — the nav is for the work itself.
const links = [
  { href: "/", label: "Work", active: (p: string) => p === "/" || p.startsWith("/projects") },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="flex items-center gap-1 text-[0.95rem] font-medium max-sm:gap-0">
      {links.map((link) => {
        const on = link.active ? link.active(pathname) : pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={on ? (pathname === "/" || !link.active ? "page" : "true") : undefined}
            className={`rounded-full px-3 py-2 max-sm:px-2 no-underline transition-colors duration-150 ${
              on ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
      <Link
        href="/contact"
        aria-current={pathname === "/contact" ? "page" : undefined}
        className="ml-2 rounded-full border border-rule bg-surface px-4 py-2 text-ink no-underline transition-colors duration-150 hover:border-accent max-sm:ml-1 max-sm:px-3"
      >
        Contact
      </Link>
    </nav>
  );
}
