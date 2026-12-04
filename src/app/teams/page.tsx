import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { TeamPanel } from "@/components/teams/TeamPanel";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { pitcheroLinks } from "@/content/pitchero";
import { teams } from "@/content/teams";

export const metadata: Metadata = {
  title: "Teams",
  description:
    "Meet Birmingham Bulls RFC — 1st XV full-contact rugby and Touch for newcomers and social play.",
};

export default function TeamsPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we play as"
        title="Teams"
        description="Two sides, one inclusive club. Full-contact 1st XV and Touch rugby — open to beginners and experienced players alike."
      />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          {teams.map((team, index) => (
            <TeamPanel key={team.id} team={team} index={index} />
          ))}
        </div>
        <div className="mt-12">
          <ButtonLink href={pitcheroLinks.teams} external variant="ghost">
            All teams on Pitchero
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
