// Content for the curl/CLI experience (ported from the old Cloudflare Worker).
// Served by app/cli/[page]/route.ts when proxy.ts detects a CLI user agent.
//
// The landing page follows the site's home page: headline, intro, at a glance,
// selected work, then where to go next. /links has the fuller project list.
//
// Styling mirrors the site theme in ANSI: ink text, bold headings, dim for
// muted text and hairline rules, and the maple accent on links, which stay
// underlined so they read without color. Pad raw text BEFORE applying
// styles so escape codes don't break column alignment. Keep visible lines
// ≤ 72 columns so nothing wraps in a default 80-column terminal.

import { glance } from "@/data/glance";
import { identity } from "@/data/identity";
import { featured, otherProjects, type Project } from "@/data/projects";

const style = (code: string, s: string) => `\x1b[${code}m${s}\x1b[0m`;
const bold = (s: string) => style("1", s);
const dim = (s: string) => style("2", s);
const note = (s: string) => style("2;3", s); // dim italic — comments/taglines
// 256-color 130 (#af5f00) is the closest match to --color-accent (#b4501c) that
// every common terminal shows, and it reads on light and dark backgrounds.
const link = (s: string) => style("4;38;5;130", s);

const RULE_WIDTH = 64;

// Greedy word wrap for prose pulled from data/identity.ts (curly quotes are
// fine; ANSI styling is applied after wrapping, never before).
const wrap = (text: string, width = RULE_WIDTH) => {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && line.length + 1 + word.length > width) {
      lines.push(line);
      line = word;
    } else {
      line = line ? `${line} ${word}` : word;
    }
  }
  if (line) lines.push(line);
  return lines;
};

// "── Selected work ────…": the site's hairline rules and its own headings.
const section = (label: string) =>
  dim("── ") + bold(label) + " " + dim("─".repeat(RULE_WIDTH - label.length - 4));

const LABEL_COL = 11;
const row = (label: string, url: string) => dim(label.padEnd(LABEL_COL)) + link(url);

// Shared by the landing page and /links so the two lists can't drift.
const linkRows = [
  row("web", identity.site),
  row("projects", `${identity.site}/projects`),
  row("about", `${identity.site}/about`),
  row("resume", `${identity.site}/resume`),
  row("pdf", `${identity.site}${identity.resumePdf}`),
  row("contact", `${identity.site}/contact`),
  row("services", `${identity.site}/services`),
  row("github", identity.github),
  row("linkedin", identity.linkedin),
  row("email", identity.email),
];

// Commands need -L: a bare hostname goes over http, which only answers with a
// redirect to https, and curl doesn't follow redirects by default.
const cmd = (c: string, comment: string) =>
  dim("$ ") + c.padEnd(33) + note(`# ${comment}`);

const endpoint = (path: string, comment: string) =>
  path.padEnd(12) + note(`# ${comment}`);

// Same label column as row(); long values wrap under themselves.
const fact = (label: string, value: string) =>
  wrap(value, RULE_WIDTH - LABEL_COL).map(
    (line, i) => dim((i === 0 ? label : "").padEnd(LABEL_COL)) + line,
  );

// The site's status dot: filled green when live, a hollow maple ring when not.
const dot = (status: string) =>
  status.startsWith("Live") ? style("38;5;29", "●") : style("38;5;130", "○");

// Scheme dropped (like the commands) to stay within 72 columns.
const bare = (url: string) => link(url.replace(/^https:\/\//, ""));

// Dot, name, then wrapped details and the case-study link in one column wide
// enough for the longest project name plus a two-space gutter.
const NAME_COL = 23;
const DETAIL_COL = NAME_COL + 2;
const indent = " ".repeat(DETAIL_COL);
const project = (p: Project, details: string[]) => {
  const lines = [
    ...details,
    bare(`${identity.site}/projects/${p.slug}`),
  ];
  return lines.map((line, i) =>
    i === 0 ? `${dot(p.status)} ${bold(p.name.padEnd(NAME_COL))}${line}` : indent + line,
  );
};

const detail = (text: string, paint: (s: string) => string) =>
  wrap(text, RULE_WIDTH - DETAIL_COL + 2).map(paint);

// ---- Header: "AARON PERKEL" in half-block caps (46 cols, 2 rows). ----
export const headerTxt = [
  "▄▀█ ▄▀█ █▀█ █▀█ █▄ █   █▀█ █▀▀ █▀█ █▄▀ █▀▀ █",
  "█▀█ █▀█ █▀▄ █▄█ █ ▀█   █▀▀ ██▄ █▀▄ █ █ ██▄ █▄▄",
].join("\n");

export const landing = [
  bold(identity.headline),
  "",
  ...wrap(identity.intro),
  "",
  section("At a glance"),
  "",
  ...fact("Based in", `${identity.location.city}, ${identity.location.region}`),
  ...glance.flatMap((g) => fact(g.label, g.value)),
  "",
  section("Selected work"),
  "",
  ...featured.flatMap((p) => project(p, detail(p.card, dim))),
  "",
  section("Links"),
  "",
  ...linkRows,
  "",
  section("Commands"),
  "",
  cmd("curl -L aaronperkel.com", "this page"),
  cmd("curl -L aaronperkel.com/links", "links + every project"),
  cmd("curl -L aaronperkel.com/json", "links + projects, as JSON"),
  cmd("curl -L aaronperkel.com/help", "every endpoint"),
  cmd("curl -LOJ aaronperkel.com/vcard", "contact card (.vcf)"),
].join("\n");

export const linksTxt = [
  section("Links"),
  "",
  ...linkRows,
  "",
  section("Selected work"),
  "",
  ...featured.flatMap((p) => [...project(p, [...detail(p.card, dim), ...detail(p.tagline, note)]), ""]),
  section("Smaller projects"),
  "",
  ...otherProjects.map((p) => `  ${bold(p.name.padEnd(NAME_COL))}${bare(p.links[0].href)}`),
].join("\n");

export const helpTxt = [
  section("Endpoints"),
  "",
  endpoint("/", "landing page"),
  endpoint("/links", "links + every project (also /projects)"),
  endpoint("/json", "links + projects, as JSON"),
  endpoint("/help", "this page"),
  endpoint("/vcard", "contact card (.vcf), works in a browser too"),
  "",
  section("Usage"),
  "",
  cmd("curl -L aaronperkel.com/links", "-L follows the https redirect"),
  cmd("curl -LOJ aaronperkel.com/vcard", "saves Aaron-Perkel.vcf"),
].join("\n");

export const cliJson = {
  name: identity.name,
  title: identity.role,
  tagline: identity.tagline,
  dayJob: `${identity.currentRole.title} @ ${identity.currentRole.org}`,
  location: "Burlington, Vermont",
  email: identity.email,
  site: identity.site,
  github: identity.github,
  linkedin: identity.linkedin,
  links: [
    { title: "Home", url: `${identity.site}/` },
    { title: "About", url: `${identity.site}/about` },
    { title: "Resume", url: `${identity.site}/resume` },
    { title: "Resume (PDF)", url: `${identity.site}${identity.resumePdf}` },
    { title: "Contact", url: `${identity.site}/contact` },
    { title: "Services", url: `${identity.site}/services` },
  ],
  projects: featured.map((p) => ({
    title: p.name,
    tagline: p.tagline,
    status: p.status,
    caseStudy: `${identity.site}/projects/${p.slug}`,
    url: p.links[0]?.href ?? null,
  })),
  otherProjects: otherProjects.map((p) => ({
    title: p.name,
    summary: p.summary,
    url: p.links[0].href,
  })),
};

// No phone or home address here — this file is downloadable by anyone on the
// internet, and both live only on /me (data/contact.ts).
export const vcard = `
BEGIN:VCARD
VERSION:3.0
N:Perkel;Aaron;;;
FN:${identity.name}
TITLE:${identity.role}
EMAIL;TYPE=INTERNET,PREF:${identity.email}
URL:${identity.site}
END:VCARD`.trim();
