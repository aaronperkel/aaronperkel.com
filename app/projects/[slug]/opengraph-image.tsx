import { ogCard, cardSize } from "@/app/og-card";
import { featured, findProject } from "@/data/projects";

// One social-preview card per case study, prerendered, so a project link
// pasted into LinkedIn or Slack shows the project rather than the site card.

export const size = cardSize;
export const contentType = "image/png";
export const dynamicParams = false;

export function generateStaticParams() {
  return featured.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = findProject((await params).slug);
  if (!project) return new Response("Not found", { status: 404 });
  return ogCard({
    eyebrow: `Case study · ${project.card}`,
    live: project.status.startsWith("Live"),
    title: project.name,
    subtitle: project.tagline,
    titleSize: project.name.length > 16 ? 88 : 112,
  });
}
