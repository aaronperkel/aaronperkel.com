import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { openGraph } from "@/app/og";
import { ArrowRight, ArrowUpRight, Lock } from "@/components/Icons";
import { StatusDot } from "@/components/ProjectList";
import { btnPrimary, btnSecondary, lede, pageTitle, sectionTitle } from "@/components/ui";
import { featured, findProject } from "@/data/projects";

// One short case study per featured project, all prerendered.
export const dynamicParams = false;

export function generateStaticParams() {
  return featured.map((project) => ({ slug: project.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.name} – Aaron Perkel`,
    description: `${project.tagline}. ${project.highlights[0]}`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: openGraph(`/projects/${project.slug}`),
  };
}

const h2 = `${sectionTitle} mb-4`;
const panel =
  "rounded-3xl border border-rule bg-surface shadow-[0_1px_2px_rgba(20,32,27,0.04),0_12px_32px_-18px_rgba(20,32,27,0.18)]";

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const index = featured.findIndex((p) => p.slug === project.slug);
  const nextProject = featured[(index + 1) % featured.length];

  return (
    <main className="wrap pt-8 md:pt-12">
      <Link
        href="/#work"
        className="inline-flex items-center gap-1.5 text-[0.95rem] font-medium text-muted no-underline hover:text-ink"
      >
        <ArrowRight className="h-4 w-4 rotate-180" />
        All work
      </Link>

      <header className="mt-6 grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h1 className={pageTitle}>{project.name}</h1>
          <p className={`mt-3 ${lede}`}>{project.tagline}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          {project.links.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={i === 0 ? btnPrimary : btnSecondary}
            >
              {link.label}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          ))}
          {project.links.length === 0 && project.privateNote && (
            <span className="inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-4 py-2 text-[0.9rem] text-muted">
              <Lock className="h-4 w-4" />
              Private client project
            </span>
          )}
        </div>
      </header>

      {project.image && (
        <Image
          src={project.image}
          alt={`${project.name} screenshot`}
          width={1280}
          height={854}
          sizes="(max-width: 1152px) 100vw, 1072px"
          priority
          className="mt-10 aspect-[3/2] w-full rounded-3xl border border-rule object-cover shadow-[0_24px_60px_-30px_rgba(20,32,27,0.35)]"
        />
      )}

      <div className="mt-14 grid gap-x-14 gap-y-12 lg:grid-cols-12">
        <aside className="lg:order-last lg:col-span-4">
          <dl className={`${panel} p-6 text-[0.95rem] lg:sticky lg:top-6`}>
            <div className="pb-4">
              <dt className="text-[0.85rem] text-muted">Status</dt>
              <dd className="mt-1 flex items-center gap-2 font-semibold">
                <StatusDot status={project.status} />
                {project.status}
              </dd>
            </div>
            <div className="border-t border-rule py-4">
              <dt className="text-[0.85rem] text-muted">Role</dt>
              <dd className="mt-1">{project.role}</dd>
            </div>
            <div className="border-t border-rule py-4">
              <dt className="text-[0.85rem] text-muted">Timeline</dt>
              <dd className="mt-1">{project.timeline}</dd>
            </div>
            <div className="border-t border-rule pt-4">
              <dt className="text-[0.85rem] text-muted">Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-rule bg-page px-2.5 py-0.5 font-mono text-[0.75rem] text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
            {project.privateNote && (
              <p className="mt-5 border-t border-rule pt-4 text-[0.9rem] text-muted">{project.privateNote}</p>
            )}
          </dl>
        </aside>

        <div className="space-y-14 lg:col-span-8">
          <section>
            <h2 className={h2}>Highlights</h2>
            <ul className="space-y-3 text-lg">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-4">
                  <span aria-hidden="true" className="mt-[0.75em] h-0.5 w-4 shrink-0 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className={h2}>Overview</h2>
            <p className="max-w-[42rem] text-lg leading-relaxed">{project.overview}</p>
          </section>

          {project.story && (
            <section className={`${panel} p-7 md:p-9`}>
              <h2 className="text-[0.95rem] font-semibold text-accent">A problem worth telling</h2>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em]">{project.story.title}</h3>
              <p className="mt-3 max-w-[42rem] text-lg leading-relaxed">{project.story.body}</p>
            </section>
          )}

          <section>
            <h2 className={h2}>How it works</h2>
            <div className="grid gap-x-10 gap-y-7 md:grid-cols-2">
              {project.howItWorks.map((part) => (
                <article key={part.title} className="border-t border-rule pt-4">
                  <h3 className="font-bold tracking-[-0.01em]">{part.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{part.body}</p>
                </article>
              ))}
            </div>
          </section>

          <section>
            <h2 className={h2}>What I’d do next</h2>
            <ul className="space-y-2">
              {project.next.map((item) => (
                <li key={item} className="flex gap-4">
                  <span aria-hidden="true" className="mt-[0.75em] h-0.5 w-4 shrink-0 rounded-full bg-rule" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {nextProject && nextProject.slug !== project.slug && (
        <Link
          href={`/projects/${nextProject.slug}`}
          className={`${panel} group mt-20 flex items-center justify-between gap-6 p-6 text-ink no-underline md:p-8`}
        >
          <span>
            <span className="block text-[0.9rem] text-muted">Next project</span>
            <span className="mt-1 block text-2xl font-bold tracking-[-0.025em]">{nextProject.name}</span>
          </span>
          <ArrowRight className="h-6 w-6 shrink-0 text-accent transition-transform duration-200 ease-out group-hover:translate-x-1" />
        </Link>
      )}
    </main>
  );
}
