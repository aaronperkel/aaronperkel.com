import { sectionTitle } from "@/components/ui";

// A titled band: the heading sits in a left gutter on wide screens, the body
// in the wider column beside it, with a rule above. About, Resume, Contact and
// Services all read through this one shape.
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
    <section className="grid gap-x-12 gap-y-4 border-t border-rule py-10 md:grid-cols-12">
      <div className="md:col-span-4">
        <h2 className={`${sectionTitle} text-[1.375rem]`}>{title}</h2>
        {aside}
      </div>
      <div className="md:col-span-8">{children}</div>
    </section>
  );
}

export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <header className="pt-10 pb-12 md:pt-16">
      <h1 className="text-[clamp(2.5rem,5.5vw,4rem)] font-extrabold leading-[1] tracking-[-0.04em]">
        {title}
      </h1>
      {children}
    </header>
  );
}
