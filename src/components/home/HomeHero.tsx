import Image from "next/image";
import { club, joinCta } from "@/content/club";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function HomeHero() {
  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden">
      <Image
        src="/brand/hero.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center animate-[hero-zoom_18s_ease-out_forwards]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[var(--bulls-blue)]/90 via-black/45 to-black/35"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(90deg,#E40303_0%,#FF8C00_16%,#FFED00_33%,#008026_50%,#24408E_66%,#732982_83%)] opacity-80"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-20 pt-32 sm:px-6 sm:pb-24 lg:px-8">
        <div className="max-w-2xl animate-[rise-in_0.9s_ease-out_both]">
          <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.22em] text-white/80">
            Inclusive LGBT+ rugby · West Midlands
          </p>
          <h1 className="mt-3 font-[family-name:var(--font-display)] text-5xl uppercase leading-[0.95] tracking-[0.04em] text-white sm:text-7xl lg:text-8xl">
            {club.name}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
            {club.heroBlurb}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={joinCta.href} external variant="primary">
              {joinCta.label}
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Contact us
            </ButtonLink>
          </div>
        </div>

        <a
          href={club.photographer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex w-fit text-xs text-white/70 underline-offset-4 hover:text-white hover:underline"
        >
          Images by {club.photographer.name}
        </a>
      </div>
    </section>
  );
}
