import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// The social-preview card, in the site's own look: spruce ink on the
// green-grey page, the maple accent, Schibsted Grotesk. The site card
// (app/opengraph-image.tsx) and each case study's
// (app/projects/[slug]/opengraph-image.tsx) both draw through this.
// The fonts are static TTF instances of the site's OFL variable font in
// assets/fonts (ImageResponse/satori can't read woff2 or variable fonts).

export const cardSize = { width: 1200, height: 630 };

// Satori mismeasures a hyphenated word (it leaves a gap after it), so text is
// laid out word by word, and each word piece by piece around its hyphens.
function Words({ text }: { text: string }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", columnGap: "0.26em" }}>
      {text.split(" ").map((word, i) => (
        <div key={i} style={{ display: "flex" }}>
          {word.split(/(-)/).map((part, j) => (
            <span key={j}>{part}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

export async function ogCard({
  eyebrow,
  live = true,
  title,
  subtitle,
  titleSize = 112,
}: {
  eyebrow: string;
  // A filled green dot for something live, a maple ring otherwise (the same
  // rule as StatusDot on the site).
  live?: boolean;
  title: string;
  subtitle: string;
  titleSize?: number;
}) {
  const [regular, heavy] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/SchibstedGrotesk-400.ttf")),
    readFile(join(process.cwd(), "assets/fonts/SchibstedGrotesk-800.ttf")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "88px 96px",
          backgroundColor: "#f3f5f2",
          color: "#14201b",
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, color: "#55635c" }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 7,
              flexShrink: 0,
              ...(live ? { backgroundColor: "#2f8a57" } : { border: "3px solid #b4501c" }),
            }}
          />
          <Words text={eyebrow} />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: titleSize,
              fontWeight: 800,
              letterSpacing: titleSize > 100 ? -4 : -3,
              lineHeight: 1,
            }}
          >
            {title}
            <span style={{ color: "#b4501c" }}>.</span>
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 40, lineHeight: 1.25, color: "#55635c" }}>
            <Words text={subtitle} />
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30, fontWeight: 800 }}>
          {/* The favicon's mark, so the card and the tab icon match. */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 15,
              backgroundColor: "#14201b",
              color: "#f3f5f2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              letterSpacing: -1,
            }}
          >
            AP<span style={{ color: "#f0915a" }}>.</span>
          </div>
          aaronperkel.com
        </div>
      </div>
    ),
    {
      ...cardSize,
      fonts: [
        { name: "Schibsted Grotesk", data: regular, weight: 400, style: "normal" },
        { name: "Schibsted Grotesk", data: heavy, weight: 800, style: "normal" },
      ],
    }
  );
}
