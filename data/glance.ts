// The "At a glance" facts on the home page and the curl landing page. Built
// from the other data files so the two can't drift from each other or from
// the projects and resume. Plain strings only (the CLI prints them verbatim).
import { identity } from "@/data/identity";
import { featured } from "@/data/projects";
import { resumeData } from "@/data/resume";

// Counted from the project data so it can't drift from the project cards.
const liveApps = featured.filter((p) => p.status.startsWith("Live")).length;

export const glance = [
  { label: "Now", value: `${identity.currentRole.title}, ${identity.currentRole.org}` },
  { label: "Building", value: `${identity.business}, software for small businesses and nonprofits` },
  { label: "Education", value: `${resumeData.education[0].degree?.split(",")[0]}, UVM, finished in three years` },
  { label: "Shipping", value: `${liveApps} live apps, the largest with ~190 users` },
];
