import Image from "next/image";
import Link from "next/link";
import { club, sponsor } from "@/content/club";
import { emails, socialLinks } from "@/content/contact";
import { primaryNav } from "@/content/navigation";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[var(--bulls-blue)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <p className="font-[family-name:var(--font-display)] text-3xl uppercase tracking-[0.06em]">
            {club.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">
            {club.tagline}
          </p>
          <a
            href={`mailto:${emails.hello}`}
            className="mt-4 inline-block text-sm text-white underline underline-offset-4"
          >
            {emails.hello}
          </a>
        </div>

        <div>
          <h3 className="font-[family-name:var(--font-display)] text-lg uppercase tracking-[0.12em]">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/85">
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-[family-name:var(--font-display)] text-lg uppercase tracking-[0.12em]">
            Sponsor
          </h3>
          <a
            href={sponsor.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block"
          >
            <Image
              src={sponsor.logoOnDark}
              alt={sponsor.name}
              width={160}
              height={48}
              className="h-10 w-auto object-contain"
            />
          </a>
          <h3 className="mt-8 font-[family-name:var(--font-display)] text-lg uppercase tracking-[0.12em]">
            Socials
          </h3>
          <ul className="mt-3 flex flex-wrap gap-3 text-sm">
            {socialLinks.map((social) => (
              <li key={social.id}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-white"
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-white/65 sm:px-6 lg:px-8">
          © {year} {club.name}. Inclusive LGBT+ rugby in the West Midlands.
        </p>
      </div>
    </footer>
  );
}
