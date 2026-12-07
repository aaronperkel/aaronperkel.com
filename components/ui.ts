// Shared class strings so buttons and headings read the same on every page.
export const btnPrimary =
  "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[0.95rem] font-semibold text-accent-ink no-underline shadow-[0_6px_18px_-8px_color-mix(in_oklab,var(--color-accent)_70%,transparent)] transition-[transform,background-color] duration-150 ease-out hover:-translate-y-px hover:bg-[color-mix(in_oklab,var(--color-accent)_88%,var(--color-ink))]";
export const btnSecondary =
  "inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-5 py-2.5 text-[0.95rem] font-semibold text-ink no-underline transition-colors duration-150 ease-out hover:border-ink";
export const pageTitle = "text-[clamp(2.5rem,5.5vw,4rem)] font-extrabold leading-[1] tracking-[-0.04em]";
export const sectionTitle = "text-2xl font-bold tracking-[-0.025em]";
export const lede = "max-w-[38rem] text-lg text-muted";

// Layout system. Every page sits on one 12-column grid with one gutter, and
// each page has exactly one split line: 7/5 on the home page (copy | facts,
// screenshot | copy), 4/8 everywhere else (label gutter | content).
export const grid12 = "grid gap-x-8";
// The one raised white surface. Reserved for things you can click into or
// that are set apart on purpose; plain facts sit on the page with rules.
export const card =
  "rounded-2xl border border-rule bg-surface shadow-[0_1px_2px_rgba(20,32,27,0.04),0_12px_32px_-18px_rgba(20,32,27,0.18)]";
// Vertical rhythm: the space between major blocks on a page.
export const blockGap = "mt-16 md:mt-24";
