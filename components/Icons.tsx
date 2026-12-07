// Authored line icons, one stroke weight (1.75) on a 20px grid. Decorative:
// every use sits beside a text label, so they're hidden from assistive tech.
type Props = { className?: string };

const base = {
  width: 20,
  height: 20,
  viewBox: "0 0 20 20",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function ArrowUpRight({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M6 14 14 6M7.5 6H14v6.5" />
    </svg>
  );
}

export function ArrowRight({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}

export function ArrowDown({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M10 4v12M5 11l5 5 5-5" />
    </svg>
  );
}

export function Mail({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="4.5" width="14" height="11" rx="1.5" />
      <path d="m3.5 5.5 6.5 5 6.5-5" />
    </svg>
  );
}

export function GitHub({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <path d="M7.5 15.5c-3 1-3-1.5-4.5-2m9 4v-2.6c0-.8.1-1.3-.4-1.8 2.2-.3 4.4-1.1 4.4-4.8a3.8 3.8 0 0 0-1-2.6 3.5 3.5 0 0 0-.1-2.6s-.8-.3-2.7 1a9.3 9.3 0 0 0-4.9 0C5.4 3.8 4.6 4 4.6 4a3.5 3.5 0 0 0-.1 2.6 3.8 3.8 0 0 0-1 2.6c0 3.7 2.2 4.5 4.4 4.8-.5.5-.5 1-.4 1.8v2.6" />
    </svg>
  );
}

export function LinkedIn({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="3" width="14" height="14" rx="2" />
      <path d="M7 9v4.5M7 6.5v.01M10 13.5V9m0 2.2c0-1.3.9-2.2 2-2.2s2 .9 2 2.2v2.3" />
    </svg>
  );
}

export function Lock({ className }: Props) {
  return (
    <svg {...base} className={className}>
      <rect x="4.5" y="9" width="11" height="8" rx="1.5" />
      <path d="M7 9V6.5a3 3 0 0 1 6 0V9" />
    </svg>
  );
}
