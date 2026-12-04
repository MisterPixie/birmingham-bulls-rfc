import Image from "next/image";
import { sponsor } from "@/content/club";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function SponsorStrip() {
  return (
    <section className="border-y border-[var(--bulls-blue)]/10 bg-white py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Sponsors"
          title="Backed by The Village Inn"
          description={sponsor.note}
        />
        <a
          href={sponsor.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-6 transition-transform duration-300 hover:-translate-y-0.5"
        >
          <Image
            src={sponsor.logo}
            alt={sponsor.name}
            width={220}
            height={72}
            className="h-14 w-auto object-contain sm:h-16"
          />
        </a>
      </div>
    </section>
  );
}
