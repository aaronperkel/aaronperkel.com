import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { openGraph } from "@/app/og";
import { ArrowRight, ArrowUpRight, Lock } from "@/components/Icons";
import { StatusDot } from "@/components/ProjectList";
import { blockGap, btnPrimary, btnSecondary, card, grid12, lede, pageTitle, sectionTitle } from "@/components/ui";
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
  const image = {
    url: `/projects/${project.slug}/opengraph-image`,
    alt: `${project.name} — ${project.tagline}`,
  };
  return {
    title: `${project.name} – Aaron Perkel`,
    description: `${project.tagline}. ${project.highlights[0]}`,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: openGraph(`/projects/${project.slug}`, image),
    twitter: { card: "summary_large_image", images: [image] },
  };
}

const h2 = `${sectionTitle} mb-4`;
const fact = "py-4 first:pt-0";
const factLabel = "text-[0.85rem] text-muted";

export default async function ProjectPage({ params }: Props) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const index = featured.findIndex((p) => p.slug === project.slug);
  const nextProject = featured[(index + 1) % featured.length];

  return (
    <main className="wrap pt-8 md:pt-10">
      <Link
        href="/#work"
        className="-my-2 inline-flex items-center gap-1.5 py-2 text-[0.95rem] font-medium text-muted no-underline hover:text-ink"
      >
        <ArrowRight className="h-4 w-4 rotate-180" />
        All work
      </Link>

      {/* Title, tagline and links read down one left edge, then the
          screenshot spans the full column. */}
      <header className="mt-6">
        <h1 className={pageTitle}>{project.name}</h1>
        <p className={`mt-4 ${lede} md:text-xl`}>{project.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3">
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
          className="mt-10 aspect-[3/2] w-full rounded-2xl border border-rule object-cover object-left-top shadow-[0_24px_60px_-30px_rgba(20,32,27,0.35)]"
        />
      )}

      {/* Same 4/8 split as About and Resume: facts in the gutter, the
          write-up in the content column. */}
      <div className={`${grid12} mt-12 gap-y-12 border-t border-rule pt-10 md:mt-16 lg:grid-cols-12`}>
        <aside className="lg:col-span-4 lg:pr-8">
          <div className="text-[0.95rem] lg:sticky lg:top-8">
            <dl className="divide-y divide-rule">
              <div className={fact}>
                <dt className={factLabel}>Status</dt>
                <dd className="mt-1 flex items-center gap-2 font-semibold">
                  <StatusDot status={project.status} />
                  {project.status}
                </dd>
              </div>
              <div className={fact}>
                <dt className={factLabel}>Role</dt>
                <dd className="mt-1">{project.role}</dd>
              </div>
              <div className={fact}>
                <dt className={factLabel}>Timeline</dt>
                <dd className="mt-1">{project.timeline}</dd>
              </div>
              <div className={fact}>
                <dt className={factLabel}>Stack</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-rule bg-surface px-2.5 py-0.5 font-mono text-[0.75rem] text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            {project.privateNote && (
              <p className="border-t border-rule pt-4 text-[0.9rem] text-muted">{project.privateNote}</p>
            )}
          </div>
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
            <section className={`${card} p-6 md:p-8`}>
              <h2 className="text-[0.95rem] font-semibold text-accent">A problem worth telling</h2>
              <h3 className="mt-2 text-2xl font-bold tracking-[-0.025em]">{project.story.title}</h3>
              <p className="mt-3 max-w-[42rem] text-lg leading-relaxed">{project.story.body}</p>
            </section>
          )}

          <section>
            <h2 className={h2}>How it works</h2>
            <div className="grid gap-x-8 gap-y-7 md:grid-cols-2">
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
          className={`${card} ${blockGap} group flex items-center justify-between gap-6 p-6 text-ink no-underline md:p-8`}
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
