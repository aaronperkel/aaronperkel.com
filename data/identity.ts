// Who I am, in one place. The home page, /about, site metadata, the Person
// JSON-LD, the OG image, the resume header, and the curl/CLI output all read
// from here, so the headline can't drift between them. Plain strings only —
// no HTML (the CLI prints these verbatim).
//
// No phone number or street address: those live only in data/contact.ts (/me).
export const identity = {
  name: "Aaron Perkel",
  // Short role line: OG image, resume header, Person.jobTitle.
  role: "Full-Stack Developer",
  // Home-page H1.
  headline: "I’m Aaron, a full-stack developer.",
  intro:
    "I build and run production web apps on Next.js, TypeScript, and Postgres, and I care most about what’s underneath: data models, auth, payments, and the jobs that run when nobody’s watching. Three of my apps are live with real users, including a sublet marketplace used by nearly 190 UVM and Champlain students.",
  // What I want next: the home page's second paragraph and the CLI.
  lookingFor:
    "I’m looking for a full-stack or backend role in Burlington, in person or hybrid. Right now I’m a network technician at UVM, and I run Aaron Perkel LLC on the side.",
  // One line for the OG image subtitle and the Person description.
  tagline: "Full-stack developer building production web apps with Next.js, TypeScript, and Postgres.",
  stack: ["Next.js", "TypeScript", "Postgres"],
  title: "Aaron Perkel – Full-Stack Developer",
  metaDescription:
    "Full-stack developer in Burlington, VT building production web apps with Next.js, TypeScript, and Postgres. Case studies, resume, and contact.",
  email: "me@aaronperkel.com",
  location: { city: "Burlington", region: "VT", country: "US" },
  site: "https://aaronperkel.com",
  github: "https://github.com/aaronperkel",
  linkedin: "https://linkedin.com/in/aaronperkel",
  resumePdf: "/resume.pdf",
  // The honest day job, kept out of the headline but stated in the intro.
  currentRole: { title: "Network Technician", org: "University of Vermont" },
  business: "Aaron Perkel LLC",
};
