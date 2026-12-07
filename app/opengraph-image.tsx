import { ogCard, cardSize } from "@/app/og-card";
import { identity } from "@/data/identity";

// The site-wide social-preview card, generated at build time. Case studies
// have their own (app/projects/[slug]/opengraph-image.tsx).

export const size = cardSize;
export const contentType = "image/png";
export const alt = `${identity.name} — ${identity.role.toLowerCase()}`;

export default function OpengraphImage() {
  return ogCard({
    eyebrow: `Open to full-stack and backend roles · ${identity.location.city}, ${identity.location.region}`,
    title: identity.name,
    subtitle: `${identity.role} · ${identity.stack.join(" · ")}`,
  });
}
