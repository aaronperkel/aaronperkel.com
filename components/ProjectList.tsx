import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock } from "@/components/Icons";
import { card, grid12 } from "@/components/ui";
import { featured, otherProjects } from "@/data/projects";

// The home page's work section: one wide row per featured project, then the
// smaller ones. The screenshot leads; the copy beside it says what happened.

export function StatusDot({ status }: { status: string }) {
  const live = status.startsWith("Live");
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-2 w-2 shrink-0 rounded-full ${
        live ? "bg-live shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-live)_22%,transparent)]" : "border-[1.5px] border-accent"
      }`}
    />
  );
}

export function FeaturedProjects() {
  return (
    <ol className="space-y-6">
      {featured.map((project, i) => (
        <li key={project.slug}>
          {/* The card is the page grid again: screenshot flush in the first
              seven columns, copy in the last five, so every card's text
              starts on the hero's split line. */}
          <article
            className={`${card} ${grid12} group relative overflow-hidden transition-[box-shadow,border-color] duration-200 ease-out hover:border-[color-mix(in_oklab,var(--color-ink)_22%,var(--color-rule))] hover:shadow-[0_1px_2px_rgba(20,32,27,0.05),0_24px_48px_-20px_rgba(20,32,27,0.28)] lg:grid-cols-12`}
          >
            <div className="overflow-hidden border-b border-rule lg:col-span-7 lg:border-r lg:border-b-0">
              {project.image && (
                <Image
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  width={1280}
                  height={854}
                  sizes="(max-width: 1024px) 100vw, 620px"
                  priority={i === 0}
                  className="aspect-[3/2] h-full w-full object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
              )}
            </div>
            <div className="flex flex-col p-6 lg:col-span-5 lg:py-8 lg:pr-8 lg:pl-0">
              <p className="flex items-center gap-2 text-[0.9rem] font-medium text-muted">
                <StatusDot status={project.status} />
                {project.card}
              </p>
              <h3 className="mt-3 text-[1.75rem] font-bold leading-[1.1] tracking-[-0.03em]">
                {/* Stretched link: the whole card is clickable */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-ink no-underline after:absolute after:inset-0 after:rounded-2xl"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-2 text-lg leading-snug text-muted">{project.tagline}</p>
              <ul className="mt-5 space-y-2 border-t border-rule pt-5 text-[0.95rem] leading-normal">
                {project.highlights.slice(0, 2).map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              {/* Pinned to the bottom so the call to action sits on the same
                  line in every card, whatever the copy length. */}
              <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-6">
                <p className="inline-flex items-center gap-1.5 font-semibold text-accent">
                  Read the case study
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
                </p>
                {project.privateNote && (
                  <p className="flex items-center gap-1.5 text-[0.85rem] text-muted">
                    <Lock className="h-3.5 w-3.5" /> Private client code
                  </p>
                )}
              </div>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}

// Ruled rows on the same split as the cards: what it is on the left, where
// to find it on the right.
export function OtherProjects() {
  return (
    <ul className="border-t border-rule">
      {otherProjects.map((project) => (
        <li
          key={project.slug}
          id={project.slug}
          className={`${grid12} scroll-mt-8 gap-y-3 border-b border-rule py-6 lg:grid-cols-12 lg:items-baseline`}
        >
          <div className="lg:col-span-7">
            <h3 className="text-lg font-bold tracking-[-0.015em]">{project.name}</h3>
            <p className="mt-1.5 text-[0.95rem] text-muted">{project.summary}</p>
          </div>
          <p className="flex gap-4 text-[0.9rem] font-semibold lg:col-span-5">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="-my-2 inline-flex items-center gap-1 py-2 no-underline hover:text-accent"
              >
                {link.label}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </p>
        </li>
      ))}
    </ul>
  );
}
