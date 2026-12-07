"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// "Work" is the home page's project section, so it lights up there and on
// every case study. /services lives in the footer and on /about — the nav is
// for hiring managers.
const links = [
  { href: "/#work", label: "Work", active: (p: string) => p === "/" || p.startsWith("/projects") },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex items-center gap-1 text-[0.95rem] font-medium">
      {links.map((link) => {
        const on = link.active ? link.active(pathname) : pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={on ? "page" : undefined}
            className={`rounded-full px-3 py-1.5 no-underline transition-colors duration-150 ${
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
        className="ml-2 rounded-full border border-rule bg-surface px-4 py-1.5 text-ink no-underline transition-colors duration-150 hover:border-accent max-sm:ml-1 max-sm:px-3"
      >
        Contact
      </Link>
    </nav>
  );
}
