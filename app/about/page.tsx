import type { Metadata } from "next";
import Image from "next/image";
import { openGraph } from "@/app/og";
import Section, { PageHeader } from "@/components/Section";
import { aboutData } from "@/data/about";
import { identity } from "@/data/identity";

export const metadata: Metadata = {
  title: "Aaron Perkel – About",
  description: `About ${identity.name}: ${identity.metaDescription}`,
  alternates: { canonical: "/about" },
  openGraph: openGraph("/about"),
};

// contentHtml is trusted HTML from data/about.ts.
const prose = "max-w-[42rem] text-lg leading-relaxed [&_a]:font-medium";

export default function About() {
  return (
    <main className="wrap">
      <PageHeader title={aboutData.pageTitle}>
        <div className="mt-8 flex items-center gap-4">
          <Image
            src="/img/headshot.webp"
            alt={identity.name}
            width={72}
            height={72}
            className="h-[72px] w-[72px] rounded-full ring-1 ring-rule"
          />
          <p className="text-lg text-muted">
            {identity.role} · {identity.location.city}, {identity.location.region}
          </p>
        </div>
      </PageHeader>

      {aboutData.sections.map((section) => (
        <Section key={section.title} title={section.title}>
          {section.contentHtml && (
            <p className={prose} dangerouslySetInnerHTML={{ __html: section.contentHtml }} />
          )}
          {section.list && (
            <ul className="space-y-2">
              {section.list.map((item, i) => (
                <li key={i} className={prose} dangerouslySetInnerHTML={{ __html: item }} />
              ))}
            </ul>
          )}
        </Section>
      ))}
    </main>
  );
}
