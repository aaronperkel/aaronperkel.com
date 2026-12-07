import Link from "next/link";
import { identity } from "@/data/identity";

// YouTube/Instagram stay in the layout's Person schema (sameAs) but not here:
// the footer is for the links a hiring manager or client actually wants.
// Internal links use <Link> so they navigate in place like the header's.
const internal = [
  { href: "/services", label: "Freelance services" },
  { href: "/resume", label: "Resume" },
];
const external = [
  { href: identity.github, label: "GitHub" },
  { href: identity.linkedin, label: "LinkedIn" },
];

export default function Footer() {
  const item = "inline-block py-2 text-muted no-underline hover:text-ink";
  return (
    <footer className="wrap mt-16 md:mt-24">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-rule py-6 text-[0.9rem] text-muted">
      <p>
        © {new Date().getFullYear()} {identity.name} · Burlington, Vermont
      </p>
      <ul className="flex flex-wrap gap-x-5">
        {internal.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={item}>
              {l.label}
            </Link>
          </li>
        ))}
        {external.map((l) => (
          <li key={l.href}>
            <a href={l.href} target="_blank" rel="noopener noreferrer" className={item}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      </div>
    </footer>
  );
}
