import Image from "next/image";
import { club } from "@/content/club";
import { emails } from "@/content/contact";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExternalTextLink } from "@/components/ui/ExternalTextLink";
import { ButtonLink } from "@/components/ui/ButtonLink";

export function HomeAbout() {
  return (
    <section className="relative overflow-hidden bg-[var(--bulls-body)] py-20 sm:py-28">
      <div
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[var(--bulls-red)]/10 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full bg-[var(--bulls-blue)]/10 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src="/brand/about-team.jpg"
            alt="Birmingham Bulls RFC team"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="animate-[rise-in_0.8s_ease-out_both]">
          <SectionHeading
            eyebrow="About the club"
            title="Rugby for everyone"
            description={club.inclusiveNote}
          />
          <div className="mt-6 space-y-4 text-[var(--bulls-muted)]">
            {club.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              Email{" "}
              <ExternalTextLink href={`mailto:${emails.join}`}>
                {emails.join}
              </ExternalTextLink>{" "}
              for more information, or browse our teams and fixtures.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/teams" variant="ghost">
              Meet the teams
            </ButtonLink>
            <ButtonLink href="/fixtures" variant="ghost">
              See fixtures
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
