import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Lock } from "@/components/Icons";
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
          <article className="group relative grid items-center gap-x-10 gap-y-6 rounded-3xl border border-rule bg-surface p-4 shadow-[0_1px_2px_rgba(20,32,27,0.04),0_12px_32px_-18px_rgba(20,32,27,0.18)] transition-[box-shadow,border-color] duration-200 ease-out hover:border-[color-mix(in_oklab,var(--color-ink)_22%,var(--color-rule))] hover:shadow-[0_1px_2px_rgba(20,32,27,0.05),0_24px_48px_-20px_rgba(20,32,27,0.28)] md:grid-cols-12 md:p-5">
            <div className="overflow-hidden rounded-2xl md:col-span-7">
              {project.image && (
                <Image
                  src={project.image}
                  alt={`${project.name} screenshot`}
                  width={1280}
                  height={854}
                  sizes="(max-width: 768px) 100vw, 620px"
                  priority={i === 0}
                  className="aspect-[3/2] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                />
              )}
            </div>
            <div className="px-2 pb-3 md:col-span-5 md:px-0 md:pr-4 md:pb-0">
              <p className="flex items-center gap-2 text-[0.9rem] font-medium text-muted">
                <StatusDot status={project.status} />
                {project.card}
              </p>
              <h3 className="mt-3 text-[1.875rem] font-bold leading-tight tracking-[-0.03em]">
                {/* Stretched link: the whole card is clickable */}
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-ink no-underline after:absolute after:inset-0 after:rounded-3xl"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-2 text-lg leading-snug text-muted">{project.tagline}</p>
              <ul className="mt-5 space-y-2 border-t border-rule pt-5 text-[0.95rem]">
                {project.highlights.slice(0, 2).map((h) => (
                  <li key={h} className="flex gap-3">
                    <span aria-hidden="true" className="mt-[0.6em] h-px w-3 shrink-0 bg-accent" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent">
                Read the case study
                <ArrowRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1" />
              </p>
              {project.privateNote && (
                <p className="mt-2 flex items-center gap-1.5 text-[0.85rem] text-muted">
                  <Lock className="h-3.5 w-3.5" /> Private client code
                </p>
              )}
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}

export function OtherProjects() {
  return (
    <ul className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      {otherProjects.map((project) => (
        <li key={project.slug} id={project.slug} className="scroll-mt-6 border-t border-rule pt-5">
          <h3 className="text-lg font-bold tracking-[-0.015em]">{project.name}</h3>
          <p className="mt-1.5 text-[0.95rem] text-muted">{project.summary}</p>
          <p className="mt-3 flex gap-4 text-[0.9rem] font-semibold">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 no-underline hover:text-accent"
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
