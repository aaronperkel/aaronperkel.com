import type { Metadata } from "next";
import Link from "next/link";
import { openGraph } from "@/app/og";
import { ArrowDown, GitHub, LinkedIn, Mail } from "@/components/Icons";
import { PageHeader } from "@/components/Section";
import { lede } from "@/components/ui";
import { identity } from "@/data/identity";

// The public contact page. No phone number — that lives only on /me.
export const metadata: Metadata = {
  title: "Aaron Perkel – Contact",
  description: `Get in touch with ${identity.name}: email, LinkedIn, GitHub, and resume.`,
  alternates: { canonical: "/contact" },
  openGraph: openGraph("/contact"),
};

const rows = [
  { label: "Email", value: identity.email, href: `mailto:${identity.email}`, Icon: Mail },
  { label: "LinkedIn", value: identity.linkedin.replace(/^https:\/\//, ""), href: identity.linkedin, Icon: LinkedIn },
  { label: "GitHub", value: identity.github.replace(/^https:\/\//, ""), href: identity.github, Icon: GitHub },
  { label: "Resume", value: "resume.pdf", href: identity.resumePdf, Icon: ArrowDown },
];

export default function Contact() {
  return (
    <main className="wrap">
      <PageHeader title="Get in touch">
        <p className={`mt-5 ${lede}`}>
          Email is the best way to reach me. I read everything and reply within a few days, usually
          sooner.
        </p>
      </PageHeader>

      <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {rows.map(({ label, value, href, Icon }) => (
          <li key={label} className="min-w-0">
            <a
              href={href}
              {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 rounded-2xl border border-rule bg-surface p-5 text-ink no-underline shadow-[0_1px_2px_rgba(20,32,27,0.04)] transition-[border-color,box-shadow] duration-200 ease-out hover:border-accent hover:shadow-[0_16px_36px_-20px_rgba(20,32,27,0.3)]"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-page text-accent">
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-[0.9rem] text-muted">{label}</span>
                <span className="block truncate font-semibold">{value}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-10 max-w-[38rem] text-muted">
        Have a freelance project in mind? The <Link href="/services">services page</Link> has an
        inquiry form.
      </p>
    </main>
  );
}
