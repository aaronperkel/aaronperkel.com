import type { Metadata } from "next";
import { openGraph } from "@/app/og";
import Link from "next/link";
import { ArrowDown } from "@/components/Icons";
import Section, { PageHeader } from "@/components/Section";
import { btnPrimary, lede } from "@/components/ui";
import { identity } from "@/data/identity";
import { resumeData, type ContactItem } from "@/data/resume";

export const metadata: Metadata = {
  title: "Aaron Perkel – Resume",
  description:
    "Aaron Perkel's resume: full-stack development through Aaron Perkel LLC, production projects, skills, and education.",
  alternates: { canonical: "/resume" },
  openGraph: openGraph("/resume"),
};

// Same display rule as the PDF: linked items show the bare host/path.
const display = (item: ContactItem) =>
  item.href?.startsWith("http") ? item.href.replace(/^https?:\/\//, "") : item.label;

const bullet = "flex gap-3.5";
const tick = <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-accent" />;
const date = "font-mono text-[0.8rem] text-muted";

export default function Resume() {
  return (
    <main className="wrap">
      <PageHeader
        title="Resume"
        action={
          <a href="/resume.pdf" className={btnPrimary}>
            <ArrowDown className="h-4 w-4" />
            Download PDF
          </a>
        }
      >
        <p className={`mt-5 ${lede}`}>{resumeData.headline}</p>
        <ul className="mt-3 flex flex-wrap gap-x-4 text-[0.9rem]">
          {resumeData.contactInfo.map((item) => (
            <li key={item.label}>
              {item.href ? (
                <a
                  href={item.href}
                  {...(item.href.startsWith("http") && item.href !== identity.site
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="inline-block py-1"
                >
                  {display(item)}
                </a>
              ) : (
                <span className="inline-block py-1 text-muted">{item.label}</span>
              )}
            </li>
          ))}
        </ul>
      </PageHeader>

      <Section title="Experience">
        <div className="space-y-9">
          {resumeData.experience.map((job) => (
            <article key={job.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-bold tracking-[-0.015em]">{job.title}</h3>
                <time className={date}>{job.time}</time>
              </div>
              {job.location && <p className="text-muted">{job.location}</p>}
              {job.details && job.details.length > 0 && (
                <ul className="mt-3 space-y-2">
                  {job.details.map((detail, i) => (
                    <li key={i} className={bullet}>
                      {tick}
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <ul className="space-y-5">
          {resumeData.projects.map((project) => (
            <li key={project.name}>
              <p className="text-lg font-bold tracking-[-0.015em]">
                <Link href={project.link}>{project.name}</Link>
              </p>
              {project.repo && (
                <p className="text-[0.9rem]">
                  <a href={project.repo} target="_blank" rel="noopener noreferrer" className="text-muted">
                    {project.repo.replace(/^https?:\/\//, "")}
                  </a>
                </p>
              )}
              {project.description && <p className="mt-1.5">{project.description}</p>}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Skills">
        <dl className="space-y-4">
          {resumeData.skills.map((group) => (
            <div key={group.category}>
              <dt className="font-bold">{group.category}</dt>
              <dd className="mt-1 text-muted">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section title="Education">
        {resumeData.education.map((edu) => (
          <article key={edu.institution}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-bold tracking-[-0.015em]">{edu.institution}</h3>
              <time className={date}>{edu.time}</time>
            </div>
            {edu.degree && <p className="text-muted">{edu.degree}</p>}
          </article>
        ))}
      </Section>
    </main>
  );
}
