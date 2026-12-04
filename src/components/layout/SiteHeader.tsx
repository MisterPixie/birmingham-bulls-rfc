import Image from "next/image";
import Link from "next/link";
import { club } from "@/content/club";
import { externalNav, primaryNav } from "@/content/navigation";
import { MobileNav } from "@/components/layout/MobileNav";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3 text-white"
          aria-label={`${club.name} home`}
        >
          <Image
            src="/brand/bulls-logo.png"
            alt=""
            width={56}
            height={56}
            className="h-12 w-12 object-contain drop-shadow-md sm:h-14 sm:w-14"
            priority
          />
          <Image
            src="/brand/rainbow-logo.png"
            alt="Inclusive LGBT+ club mark"
            width={48}
            height={12}
            className="h-3 w-auto opacity-95 transition-opacity group-hover:opacity-100"
            priority
          />
        </Link>

        <nav
          className="hidden items-center gap-6 md:flex"
          aria-label="Primary"
        >
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-[family-name:var(--font-display)] text-base uppercase tracking-[0.12em] text-white/90 transition-colors hover:text-white"
            >
              {item.label}
            </Link>
          ))}
          {externalNav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-[family-name:var(--font-display)] text-base uppercase tracking-[0.12em] text-[var(--bulls-red)] transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <MobileNav items={[...primaryNav, ...externalNav]} />
      </div>
    </header>
  );
}
