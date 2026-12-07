import { grid12, pageTitle, sectionTitle } from "@/components/ui";

// A titled band: the heading sits in a four-column gutter on wide screens,
// the body in the eight columns beside it, with a rule above. About, Resume,
// Contact and Services all read through this one shape.
export default function Section({
  title,
  children,
  aside,
}: {
  title: string;
  children: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className={`${grid12} gap-y-4 border-t border-rule py-10 md:grid-cols-12`}>
      <div className="md:col-span-4">
        <h2 className={`${sectionTitle} text-[1.375rem]`}>{title}</h2>
        {aside}
      </div>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

// The top of every inner page. `action` sits in the last four columns,
// bottom-aligned with the header copy, so it lands on the same line as the
// content column's right edge below.
export function PageHeader({
  title,
  children,
  action,
}: {
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <header className={`${grid12} gap-y-6 pt-10 pb-10 md:grid-cols-12 md:items-end md:pt-16 md:pb-14`}>
      <div className={action ? "md:col-span-8" : "md:col-span-12"}>
        <h1 className={pageTitle}>{title}</h1>
        {children}
      </div>
      {action && <div className="flex md:col-span-4 md:justify-end">{action}</div>}
    </header>
  );
}
