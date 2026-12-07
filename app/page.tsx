import type { Metadata } from "next";
import { openGraph } from "@/app/og";
import { ArrowDown, GitHub, LinkedIn, Mail } from "@/components/Icons";
import { FeaturedProjects, OtherProjects } from "@/components/ProjectList";
import { btnPrimary, btnSecondary, sectionTitle } from "@/components/ui";
import { identity } from "@/data/identity";
import { resumeData } from "@/data/resume";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: openGraph("/"),
};

const glance = [
  { label: "Now", value: `${identity.currentRole.title}, ${identity.currentRole.org}` },
  { label: "Building", value: `${identity.business}, software for small businesses and nonprofits` },
  { label: "Education", value: `${resumeData.education[0].degree?.split(",")[0]}, UVM, finished in three years` },
  { label: "Stack", value: identity.stack.join(" · ") },
];

const iconLink =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule bg-surface text-muted no-underline transition-colors duration-150 hover:border-ink hover:text-ink";

export default function Home() {
  return (
    <main>
      <section className="wrap grid gap-x-12 gap-y-10 pt-12 pb-20 md:pt-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-[clamp(2.75rem,6.5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            {identity.headline}
          </h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-muted md:text-xl">{identity.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${identity.email}`} className={btnPrimary}>
              <Mail className="h-[1.1rem] w-[1.1rem]" />
              Email me
            </a>
            <a href={identity.resumePdf} className={btnSecondary}>
              <ArrowDown className="h-4 w-4" />
              Resume (PDF)
            </a>
            <a href={identity.github} aria-label="GitHub" className={iconLink}>
              <GitHub className="h-[1.15rem] w-[1.15rem]" />
            </a>
            <a href={identity.linkedin} aria-label="LinkedIn" className={iconLink}>
              <LinkedIn className="h-[1.15rem] w-[1.15rem]" />
            </a>
          </div>
        </div>

        <aside className="self-end rounded-3xl border border-rule bg-surface p-6 shadow-[0_1px_2px_rgba(20,32,27,0.04),0_12px_32px_-18px_rgba(20,32,27,0.18)] md:p-7 lg:col-span-5">
          <h2 className="flex items-center gap-2.5 text-[1.05rem] font-bold">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-live shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-live)_20%,transparent)]"
            />
            Open to full-stack and backend roles
          </h2>
          <p className="mt-1.5 text-[0.95rem] text-muted">
            {identity.location.city}, {identity.location.region} · in person or hybrid
          </p>
          <dl className="mt-5 divide-y divide-rule border-t border-rule text-[0.95rem]">
            {glance.map((row) => (
              <div key={row.label} className="grid grid-cols-[6rem_1fr] gap-3 py-3">
                <dt className="text-muted">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section id="work" className="wrap scroll-mt-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h2 className={`${sectionTitle} text-[2rem]`}>Selected work</h2>
          <p className="max-w-[30rem] text-muted">
            Production apps I built and run, each with a write-up of how it works underneath.
          </p>
        </div>
        <FeaturedProjects />

        <h2 className={`${sectionTitle} mt-20 mb-6`}>Smaller projects</h2>
        <OtherProjects />
      </section>

      <section className="wrap mt-24">
        <div className="grid items-center gap-8 rounded-3xl bg-ink px-7 py-10 text-page md:grid-cols-12 md:px-12 md:py-14">
          <div className="md:col-span-7">
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-tight tracking-[-0.03em]">
              Hiring for a full-stack or backend role?
            </h2>
            <p className="mt-3 max-w-[32rem] text-lg text-[color-mix(in_oklab,var(--color-page)_72%,var(--color-ink))]">
              Email is the best way to reach me. I read everything and reply within a few days, usually sooner.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 md:col-span-5 md:justify-end">
            <a href={`mailto:${identity.email}`} className={btnPrimary}>
              <Mail className="h-[1.1rem] w-[1.1rem]" />
              {identity.email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
