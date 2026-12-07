import Link from "next/link";
import { PageHeader } from "@/components/Section";

export default function NotFound() {
  return (
    <main className="wrap pb-16">
      <PageHeader title="Page not found">
        <p className="mt-5 text-lg text-muted">
          Nothing lives at this address. <Link href="/">Head back home</Link>.
        </p>
      </PageHeader>
    </main>
  );
}
