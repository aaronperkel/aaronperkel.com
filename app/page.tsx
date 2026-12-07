import type { Metadata } from "next";
import { openGraph } from "@/app/og";
import { ArrowDown, GitHub, LinkedIn, Mail } from "@/components/Icons";
import { FeaturedProjects, OtherProjects } from "@/components/ProjectList";
import { blockGap, btnPrimary, btnSecondary, grid12 } from "@/components/ui";
import { identity } from "@/data/identity";
import { featured } from "@/data/projects";
import { resumeData } from "@/data/resume";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: openGraph("/"),
};

// Counted from the project data so it can't drift from the cards below.
const liveApps = featured.filter((p) => p.status.startsWith("Live")).length;

const glance = [
  { label: "Now", value: `${identity.currentRole.title}, ${identity.currentRole.org}` },
  { label: "Building", value: `${identity.business}, software for small businesses and nonprofits` },
  { label: "Education", value: `${resumeData.education[0].degree?.split(",")[0]}, UVM, finished in three years` },
  { label: "Shipping", value: `${liveApps} live apps, the largest with ~190 users` },
];

const iconLink =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-rule bg-surface text-muted no-underline transition-colors duration-150 hover:border-ink hover:text-ink";

const homeTitle = "text-[1.75rem] font-bold leading-tight tracking-[-0.03em] md:text-[2rem]";

export default function Home() {
  return (
    <main>
      {/* Hero: the headline and intro take seven columns, the at-a-glance
          facts the other five, starting at the headline's cap height. Every block
          below splits on the same line. */}
      <section className={`wrap ${grid12} gap-y-12 pt-10 md:pt-16 lg:grid-cols-12`}>
        <div className="lg:col-span-7">
          <h1 className="text-[clamp(2.75rem,6.5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            {/* "full-stack" never breaks at its hyphen */}
            {identity.headline.split(/(\S+-\S+)/).map((part, i) =>
              part.includes("-") ? (
                <span key={i} className="whitespace-nowrap">
                  {part}
                </span>
              ) : (
                part
              )
            )}
          </h1>
          <p className="mt-6 max-w-[35rem] text-lg leading-relaxed text-muted md:text-xl">{identity.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-1.5 sm:gap-3">
            <a href={`mailto:${identity.email}`} className={`${btnPrimary} max-sm:px-3.5`}>
              <Mail className="h-[1.1rem] w-[1.1rem]" />
              {/* The address itself from tablet up, so it can be read and
                  copied on a machine with no mail app set up. */}
              <span className="sm:hidden">Email me</span>
              <span className="max-sm:hidden">{identity.email}</span>
            </a>
            <a href={identity.resumePdf} className={`${btnSecondary} max-sm:px-3.5`}>
              {/* Dropped on narrow phones so the four buttons stay on one row */}
              <ArrowDown className="h-4 w-4 max-[399px]:hidden" />
              <span>
                Resume<span className="max-sm:sr-only"> (PDF)</span>
              </span>
            </a>
            <a href={identity.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer" className={iconLink}>
              <GitHub className="h-[1.15rem] w-[1.15rem]" />
            </a>
            <a href={identity.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer" className={iconLink}>
              <LinkedIn className="h-[1.15rem] w-[1.15rem]" />
            </a>
          </div>
        </div>

        <aside className="lg:col-span-5 lg:pt-3">
          <h2 className="flex items-center gap-2.5 text-[1.05rem] font-bold tracking-[-0.01em]">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rounded-full bg-live shadow-[0_0_0_4px_color-mix(in_oklab,var(--color-live)_20%,transparent)]"
            />
            Open to full-stack and backend roles
          </h2>
          <p className="mt-1 text-[0.95rem] text-muted">
            {identity.location.city}, {identity.location.region} · in person or hybrid
          </p>
          <dl className="mt-4 divide-y divide-rule border-y border-rule text-[0.95rem] leading-snug">
            {glance.map((row) => (
              <div key={row.label} className="grid grid-cols-[5.5rem_1fr] gap-4 py-3">
                <dt className="text-muted">{row.label}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section id="work" className={`wrap scroll-mt-8 ${blockGap}`}>
        <div className="mb-8">
          <h2 className={homeTitle}>Selected work</h2>
          <p className="mt-2 text-muted">
            Production apps I built and run, each with a write-up of how it works underneath.
          </p>
        </div>
        <FeaturedProjects />
      </section>

      <section className={`wrap ${blockGap}`}>
        <h2 className={`${homeTitle} mb-8`}>Smaller projects</h2>
        <OtherProjects />
      </section>

      <section className={`wrap ${blockGap}`}>
        <div className={`${grid12} items-center gap-y-8 rounded-2xl bg-ink p-6 text-page md:p-10 lg:grid-cols-12 lg:p-12`}>
          <div className="lg:col-span-7">
            <h2 className="text-[clamp(1.75rem,3.5vw,2.5rem)] font-bold leading-[1.1] tracking-[-0.03em]">
              Hiring for a full-stack or backend role?
            </h2>
            <p className="mt-3 max-w-[32rem] text-lg text-[color-mix(in_oklab,var(--color-page)_72%,var(--color-ink))]">
              Email is the best way to reach me. I read everything and reply within a few days, usually sooner.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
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
