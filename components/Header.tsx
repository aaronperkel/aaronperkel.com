import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";

export default function Header() {
  return (
    <header className="wrap flex items-center justify-between gap-4 py-5 max-sm:gap-2">
      <Link href="/" className="flex shrink-0 items-center gap-3 font-bold tracking-[-0.01em] text-ink no-underline max-[359px]:hidden">
        <Image
          src="/img/headshot.webp"
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 shrink-0 rounded-full ring-1 ring-rule"
          priority
        />
        {/* Visually hidden on phones so the nav fits on one line; the avatar
            stays the home link and the name stays its accessible label. Under
            360px the avatar goes too, so the four links never overflow. */}
        <span className="whitespace-nowrap max-sm:sr-only">Aaron Perkel</span>
      </Link>
      <Nav />
    </header>
  );
}
