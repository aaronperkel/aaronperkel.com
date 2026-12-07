import type { Metadata } from "next";
import { openGraph } from "@/app/og";
import Link from "next/link";
import InquiryForm from "@/components/InquiryForm";
import Section, { PageHeader } from "@/components/Section";
import { lede } from "@/components/ui";
import { servicesData } from "@/data/services";

export const metadata: Metadata = {
  title: "Aaron Perkel – Services",
  description:
    "Freelance web and software development through Aaron Perkel LLC — custom web apps, business sites and storefronts, Stripe payments, and automation for small businesses and organizations.",
  alternates: { canonical: "/services" },
  openGraph: openGraph("/services"),
};


// Same PII posture as the Person schema in app/layout.tsx: city/state only.
const businessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Aaron Perkel LLC",
  url: "https://aaronperkel.com/services",
  email: "mailto:me@aaronperkel.com",
  founder: { "@type": "Person", name: "Aaron Perkel" },
  areaServed: "US",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Burlington",
    addressRegion: "VT",
    addressCountry: "US",
  },
  serviceType: servicesData.build.map((item) => item.title),
};

export default function Services() {
  return (
    <main className="wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
      />

      <PageHeader title={servicesData.pageTitle}>
        <p className={`mt-5 ${lede}`}>{servicesData.intro}</p>
        <p className="mt-4 max-w-[38rem] text-[0.95rem] text-muted">{servicesData.availability}</p>
      </PageHeader>

      <Section title="What I build">
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {servicesData.build.map((item) => (
            <article key={item.title}>
              <h3 className="font-bold tracking-[-0.01em]">{item.title}</h3>
              <p className="mt-1 text-[0.95rem] text-muted">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section title="How I work">
        <ol className="space-y-3">
          {servicesData.process.map((step, i) => (
            <li key={i} className="flex gap-3.5">
              <span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-accent" />
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Recent work">
        {servicesData.proofHtml.map((html, i) => (
          <p
            key={i}
            className={`max-w-[42rem] ${i > 0 ? "mt-3" : ""}`}
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ))}
        <p className="mt-4 font-semibold">
          <Link href="/#work">See more of what I’ve built →</Link>
        </p>
      </Section>

      <Section title="Get in touch">
        <p className="max-w-[38rem]">{servicesData.formIntro}</p>
        <div className="max-w-[36rem]">
          <InquiryForm />
        </div>
      </Section>
    </main>
  );
}
