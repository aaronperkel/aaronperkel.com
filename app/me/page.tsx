import type { Metadata } from "next";
import { openGraph } from "@/app/og";
import ContactCard from "@/components/ContactCard";
import { contact } from "@/data/contact";

// Reached from the QR code printed on a luggage tag. It shows a phone number
// and street address, so it stays out of search results and the sitemap.
export const metadata: Metadata = {
  title: "Aaron Perkel – Contact",
  description: "Tap to call, text, email, or get directions.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/me" },
  openGraph: openGraph("/me"),
};

export default function Me() {
  return (
    <main className="wrap max-w-[48rem] py-14">
      <h1 className="text-[clamp(2.5rem,5.5vw,4rem)] font-extrabold leading-[1] tracking-[-0.04em]">{contact.name}</h1>
      <p className="mt-4 max-w-[38rem] text-lg text-muted">{contact.tagline}</p>
      <ContactCard />
    </main>
  );
}
