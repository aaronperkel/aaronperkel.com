// Project case studies (/projects/[slug]) and the smaller "Other projects"
// list. Plain strings only — no HTML. Facts here come from each project's own
// repo; anything unverified should stay out rather than be guessed.
//
// `aliases` are former names: old /?project=<Name> links (resumes already
// sent out, indexed URLs) are redirected by proxy.ts to the matching page.
export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectSection {
  title: string;
  body: string;
}

export interface Project {
  slug: string;
  name: string;
  aliases?: string[];
  tagline: string;
  image?: string;
  status: string;
  // One outcome line under the card on / and /projects.
  card: string;
  role: string;
  timeline: string;
  stack: string[];
  highlights: string[];
  overview: string;
  howItWorks: ProjectSection[];
  // One problem worth telling, in a few sentences.
  story?: ProjectSection;
  next: string[];
  links: ProjectLink[];
  // Shown instead of a repo link when the code can't be public.
  privateNote?: string;
}

export interface OtherProject {
  slug: string;
  name: string;
  aliases?: string[];
  summary: string;
  links: ProjectLink[];
}

// Featured order is display order.
export const featured: Project[] = [
  {
    slug: "catamount-sublets",
    name: "Catamount Sublets",
    aliases: ["UVM Sublets"],
    tagline: "Sublet marketplace for UVM and Champlain students",
    image: "/img/projects/catamount-sublets.webp",
    status: "Live",
    card: "Live · ~190 users · 93 listings",
    role: "Designed, built, and run it solo (an Aaron Perkel LLC product)",
    timeline: "Mar 2025 – present (rebuilt Oct 2026)",
    stack: [
      "Next.js 16",
      "TypeScript",
      "PostgreSQL (Neon)",
      "Drizzle ORM",
      "Better Auth",
      "Zod",
      "sharp",
      "MapLibre",
      "Vercel (Blob, Cron)",
      "Resend",
      "Vitest",
      "GitHub Actions",
    ],
    highlights: [
      "Nearly 190 accounts and 93 listings (December 2026), live since March 2025.",
      "Rebuilt from PHP on university hosting to Next.js on Vercel, and moved every account, listing, and photo over in an 18-minute live cutover with old links still working.",
      "One rule decides what each visitor sees: signed-out visitors get an approximate area and no contact details, students get everything, and a CI check against the built site fails if anything private leaks.",
    ],
    overview:
      "Catamount Sublets is where UVM and Champlain students find and post sublets: browse by price, semester, and distance from either campus on a grid or a map, save listings, get a weekly email of new ones that match a saved search, and message a poster without seeing their address. Anyone can browse; students sign in to see the rest. It’s the second version. The first, UVM Sublets, was a PHP and MySQL app I launched in March 2025 on UVM’s Silk web server, behind CAS single sign-on. I rebuilt it in Next.js and TypeScript and moved everyone over in a live cutover on October 9, 2026, then kept shipping on top of it.",
    howItWorks: [
      {
        title: "From → to",
        body: "PHP 8 and MySQL on UVM’s Silk shared hosting, behind CAS → Next.js 16 and TypeScript on Vercel, Neon Postgres with Drizzle, Vercel Blob for photos, and Resend for mail.",
      },
      {
        title: "Who sees what",
        body: "Every request resolves to one of four viewers (anonymous, community, student, admin) in one function, and nothing else decides what to show. Public pages, the map, the sitemap, share cards, and email all take a separate public listing type with no description, address, or contact fields, and the approximate area is snapped to a 50 m grid by place, so listings in one house share it. A CI script runs against the built site and fails if a private field reaches a signed-out page.",
      },
      {
        title: "Sign-in without CAS",
        body: "CAS sign-in came from an Apache module on Silk, so leaving Silk meant replacing it. Sign-in is now a one-time email code through Better Auth, sent with Resend. One allow rule, called both before a code is sent and when the account is created, sets the tier: UVM and Champlain addresses and admin-approved ones are students, anyone else gets a community account, and throwaway-mail domains are refused. UVM’s dotted First.Last aliases are refused so every student maps to one account, and migrated accounts are matched by NetID. Per-email and per-IP limits in Postgres-backed buckets sit in front of every code.",
      },
      {
        title: "The migration script",
        body: "A tested TypeScript script reads the legacy MySQL — from a dump or over an SSH tunnel — prints every planned insert, update, and delete as a dry run, then applies them and verifies each photo against the original by hash. It honors opt-outs and was rehearsed against a Neon branch before the real run. It moved 44 listings and 199 photos, reusing 196 images already uploaded in rehearsal.",
      },
      {
        title: "The cutover",
        body: "Freeze the old site read-only, take a final export, dry-run against production, snapshot a Neon restore branch, apply, open read-only, swap Silk’s document root for a redirect shim, smoke-test, and turn writes on — 07:45 to 08:03 on a Friday morning, 18 minutes. Old share links and preview images redirect to the new site, go.uvm.edu/sublet points there until January 2027, and a 48-hour rollback path was ready.",
      },
      {
        title: "Saved searches and the weekly digest",
        body: "A saved search stores Browse’s own query string, and the weekly digest runs Browse’s own query for each recipient, narrowed by date, so the email and the site can never disagree about what matches.",
      },
      {
        title: "Messages without addresses",
        body: "A signed-in visitor messages a poster through a relay that sends from its own mail subdomain with Reply-To set to the sender, so a spam report on group mail can’t hurt message delivery. Per-account and per-listing daily limits apply, and every message is recorded as a contact for the poster’s stats.",
      },
      {
        title: "Bounces",
        body: "A signature-checked Resend webhook records hard bounces. A listing whose poster can’t be reached comes off the board until they sign in again or the admin fixes the address, so seekers aren’t writing into a dead inbox.",
      },
      {
        title: "Data model",
        body: "Users and sessions, listings with their photos, rooms, and semesters, an event history, saved searches and saved listings, access requests, mail deliveries, and Postgres-backed rate-limit buckets. 21 Drizzle migrations, each applied to a rehearsal branch and behind a Neon restore branch before production.",
      },
      {
        title: "Photos",
        body: "Uploaded straight from the browser to a private Blob store, then processed with sharp: auto-rotated, capped at 3000px, EXIF and GPS stripped, and written out as a 1600px WebP, a 600px thumbnail, and a JPEG share card.",
      },
      {
        title: "Tests and CI",
        body: "103 test files (over 700 tests) run on in-process Postgres (PGlite) with the real migrations: the schema, services, rate limits, the legacy migration, image processing, the allow rule, the digest, and who-sees-what. GitHub Actions runs lint, typecheck, tests, the build, a brand check, and the public-leak check on every push.",
      },
      {
        title: "Admin",
        body: "A moderation console: people and listings, bans, photo cleanup, semester archives, announcements, a read-only switch, activity charts, and group email that freezes its recipients before it sends and always carries one-click unsubscribe.",
      },
    ],
    story: {
      title: "The 404 that answered 200",
      body: "After I added loading screens to make navigation feel faster, a listing a signed-out visitor couldn’t see started answering 200 instead of 404, and a signed-in redirect became a meta refresh. The loading screen started the response stream before the page could set its status. I took the loading screen off that one page, audited the others, and added a CI check that requests every page as each kind of visitor and fails on a wrong status or a leaked field.",
    },
    next: [
      "Email people when a listing they saved drops its price or is taken.",
      "Find what makes posting slow in its slowest 10% (photo processing in Server Actions).",
    ],
    links: [
      { label: "catamountsublets.com", href: "https://catamountsublets.com" },
      { label: "Source on GitHub", href: "https://github.com/Aaron-Perkel-LLC/catamount-sublets" },
    ],
  },
  {
    slug: "lejer",
    name: "Lejer",
    aliases: ["77 N Union Utilities", "Utility Manager"],
    tagline: "Shared bills for the people you live with",
    image: "/img/projects/lejer.webp",
    status: "Live",
    card: "Live · public demo · open source",
    role: "Designed, built, and run it solo (an Aaron Perkel LLC product)",
    timeline: "Oct 2026 – present",
    stack: [
      "Next.js 16",
      "TypeScript",
      "PostgreSQL (Neon) via postgres.js",
      "Vercel (Blob, Cron, Queues)",
      "Resend + React Email",
    ],
    highlights: [
      "Postgres row-level security per household; the app’s database role can’t bypass it.",
      "Email sign-in codes stored only as SHA-256 hashes, compared in constant time, behind layered rate limits.",
      "~790 verification checks across 14 suites, run against a Neon branch.",
    ],
    overview:
      "Lejer is a free bill-splitting app for people who share a lease. Someone posts each house bill with its statement; everyone sees their share, gets a reminder before it’s due, and checks off when they’ve paid — whether one person pays everything or each bill has its own owner who fronts it. It grew out of a PHP dashboard my roommates and I used; two households moved onto it at launch, and sign-up opened to everyone on October 22, 2026.",
    howItWorks: [
      {
        title: "Tenant isolation",
        body: "Postgres row-level security per household. Each request runs in a transaction that sets the household with set_config(…, true), and every policy reads it. The app connects as a role without BYPASSRLS — the migration refuses to run otherwise — and the owner role is confined to four listed call sites.",
      },
      {
        title: "Auth",
        body: "Email sign-in codes: six digits from a CSPRNG, stored only as a SHA-256 hash, 10-minute expiry, dead after five wrong guesses, and compared in constant time. Rate limits per email, per (hashed) IP, and a global daily cap. Sessions are a signed JWT in an httpOnly cookie, 30 days with sliding renewal.",
      },
      {
        title: "Reminders",
        body: "An hourly Vercel Cron tick sends each household’s reminders at its own local send hour; a Vercel Queues topic handles delayed wake-ups. 14 React Email templates.",
      },
      {
        title: "Files",
        body: "Statements live in a private Blob store and are served only through an authenticated route; documents upload straight from the browser.",
      },
      {
        title: "Migrations and import",
        body: "19 hand-written SQL migrations with a small runner. Both legacy households were imported from the old app’s database in a single transaction at launch.",
      },
      {
        title: "Verification",
        body: "14 verification suites (~790 checks) run against a Neon dev branch: RLS isolation, identity, bills, cron, the import, and HTTP.",
      },
      {
        title: "Admin",
        body: "The operator console reads only through SECURITY DEFINER functions that never return dollar amounts.",
      },
    ],
    story: {
      title: "The empty string that broke row-level security",
      body: "Each request sets the household with a transaction-local setting, and every policy casts it to an integer. On Neon’s pooled connections, a connection that has already finished a transaction keeps the setting as an empty string rather than unset, and casting an empty string throws. Wrapping it in NULLIF turns that into NULL, so a request with no household matches zero rows instead of erroring. The verification suites now probe RLS on pooled and direct connections, with and without the setting.",
    },
    next: ["Venmo and Zelle pay links.", "Run the verification suites in CI on every pull request."],
    links: [
      { label: "uselejer.com", href: "https://uselejer.com" },
      { label: "Sample household", href: "https://uselejer.com/demo" },
      { label: "Source on GitHub", href: "https://github.com/Aaron-Perkel-LLC/lejer" },
    ],
  },
  {
    slug: "red-king-registration",
    name: "Red King Registration",
    tagline: "Feis registration and payments for a nonprofit Irish dance tabulation org",
    image: "/img/projects/red-king-registration.webp",
    status: "In development; first season 2027",
    card: "Launching February 2027 · Stripe payments",
    role: "Sole developer (Aaron Perkel LLC)",
    timeline: "Sep 2026 – present",
    stack: [
      "Next.js 16",
      "TypeScript",
      "PostgreSQL (Neon)",
      "Drizzle ORM",
      "Auth.js",
      "Stripe",
      "Resend",
      "Vercel",
      "Vitest",
      "Playwright",
    ],
    highlights: [
      "Built for a nonprofit that runs three feiseanna a year, about 350 dancers each; first season 2027.",
      "The signed Stripe webhook is the only source of payment state; deduplicated events and idempotency keys make retries and off-session waitlist charges safe.",
      "94 Vitest files against in-memory Postgres plus 8 Playwright end-to-end specs, including a concurrent capacity race.",
    ],
    overview:
      "Red King Tabulation is a nonprofit that runs results for Irish dance competitions (feiseanna) — about 350 dancers per feis, three feiseanna a year. This app replaces a third-party registration service. Families register dancers into competitions, pay through Stripe, and get competitor numbers and schedules by email; feis chairs and admins handle setup, waitlists, check-in, and exports from an admin console.",
    howItWorks: [
      {
        title: "Auth",
        body: "Passwordless sign-in with Auth.js magic links, sent through Resend and rate-limited per address. The emailed link opens a confirm page and only signs you in on a button press, so mail scanners that prefetch links can’t burn the token. Database sessions and three roles — parent, admin, and feis chair — with chairs scoped to their own feis.",
      },
      {
        title: "Data model",
        body: "Families own dancers; a registration ties a dancer to a feis, and entries tie a registration to individual competitions. Composite foreign keys keep every entry inside its own feis, CHECK constraints guard valid states, and unique indexes enforce competitor numbers, dancing order, duplicate-dancer detection, and one active waitlist spot per family. Money is integer cents with non-negative checks.",
      },
      {
        title: "Payments",
        body: "Stripe Checkout for registration. The signed webhook is the only thing that marks a payment paid, and every event is recorded insert-on-conflict so Stripe’s retries are no-ops. Waitlisted families save a card with a SetupIntent and are charged off-session, with an idempotency key, when a spot opens. Fee rules — per-competition fees, a capped family fee, date-based late fees — live in one pure, tested module.",
      },
      {
        title: "Capacity",
        body: "A per-feis dancer cap with 15-minute holds, evaluated when it’s read rather than by a cleanup job — there’s no cron to fail.",
      },
      {
        title: "Admin and exports",
        body: "Feis setup (competitions, stages, running order, schedule, waiver), payments including cash and check, waitlist release, competitor numbers, and duplicate review. Exports to the .xlsx format the tabulation workbooks already use, plus PDF check-in sheets. Every admin change writes an audit-log row in the same transaction.",
      },
      {
        title: "Migrations and tests",
        body: "19 Drizzle SQL migrations. 94 Vitest files run against in-memory Postgres (PGlite) — fee rules, database constraints, migrations, a concurrent cap race, the webhook — plus 8 Playwright end-to-end specs.",
      },
    ],
    story: {
      title: "Nothing is ever refunded",
      body: "The client’s rule is that the app never refunds, so every change a family makes has to cost zero or more. The fee engine is incremental: it works out what the new set of entries owes, subtracts what’s been paid, and adds a change fee only when a late change adds a competition. A drop-only change costs nothing and never opens Checkout. A test generates 2,000 seeded random families and checks every invariant on each: integer cents, never negative, the family maximum holds, and drops are free.",
    },
    next: [
      "An admin dashboard with an audit-log view, reports, and a full data export.",
      "Assisted import of each feis’s syllabus, so setup isn’t typed in by hand.",
    ],
    links: [],
    privateNote:
      "The code is private (client project). I’m happy to walk through the architecture in an interview.",
  },
  {
    slug: "iocon-graphics",
    name: "Íocón Graphics",
    aliases: ["Iocon Graphics"],
    tagline: "Storefront and live order queue for an Irish dance graphics studio",
    image: "/img/projects/iocon-graphics.webp",
    status: "Live",
    card: "Live · taking orders since August 2026",
    role: "Sole developer for a non-technical client (Aaron Perkel LLC)",
    timeline: "Jun 2026 – present",
    stack: ["Next.js 15", "TypeScript", "TiDB Cloud (MySQL)", "Vercel Blob", "Nodemailer", "Tailwind CSS"],
    highlights: [
      "Live since August 2026; the owner runs orders, the queue, and reviews herself from an admin portal.",
      "A public live order queue that emails customers when they move up.",
      "A pre-launch gate that opened itself at a fixed launch time, with no redeploy.",
    ],
    overview:
      "Íocón Graphics makes custom graphics for Irish dancers. The site runs the business: a gallery, an order form for each product, a public waitlist showing where every order stands, moderated reviews, and an admin portal the owner runs day to day.",
    howItWorks: [
      {
        title: "Orders",
        body: "Four order types share one configurable form and one orders table. Pricing per type lives in one module and gives customers an estimate up front; bulk, logo, and custom requests go through a separate inquiry flow.",
      },
      {
        title: "Live queue",
        body: "A customer’s place in line is computed from open orders by date. When the owner marks an order done, everyone behind it gets a “you’ve moved up” email. The public waitlist renders live, keeps finished orders visible for 14 days, and estimates the wait from queue depth.",
      },
      {
        title: "Admin auth",
        body: "Emailed six-digit codes with signed, stateless cookies; the admin allowlist is re-checked on every request, and sign-in is rate-limited.",
      },
      {
        title: "Reviews",
        body: "New reviews stay hidden until approved.",
      },
      {
        title: "Reliability",
        body: "Uploads go to Vercel Blob with type checks, size caps, and rate limits. A failed email never loses an order, and with no database or mail server configured the app falls back to in-memory storage and logged email, so it runs locally with zero setup.",
      },
      {
        title: "Launch",
        body: "A pre-launch gate held every public page and refused submissions until a fixed launch instant, then opened on its own — no redeploy.",
      },
    ],
    next: [
      "Stripe Checkout in the order flow instead of invoices sent by hand.",
      "Structured columns for order details instead of a text field.",
    ],
    links: [{ label: "iocongraphics.com", href: "https://iocongraphics.com" }],
  },
];

export const otherProjects: OtherProject[] = [
  {
    slug: "vermont-plate-log",
    name: "Vermont Plate Log",
    summary:
      "A phone-first app for logging Vermont plates. It checks each plate against the state’s real issuing sequence and estimates issue dates from sightings. Next.js, Turso, Drizzle.",
    links: [{ label: "GitHub", href: "https://github.com/aaronperkel/vermont-plate-log" }],
  },
  {
    slug: "mileage",
    name: "Mileage",
    summary:
      "A one-field odometer log for work driving that copies the month’s entries in the format UVM’s reimbursement workbook expects. Next.js, Turso, Drizzle.",
    links: [{ label: "GitHub", href: "https://github.com/aaronperkel/mileage-tracker-app" }],
  },
];

export const findProject = (slug: string) => featured.find((p) => p.slug === slug);
