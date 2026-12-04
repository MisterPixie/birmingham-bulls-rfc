import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ResultsList } from "@/components/fixtures/ResultsList";
import { TrainingList } from "@/components/fixtures/TrainingList";
import { UpcomingList } from "@/components/fixtures/UpcomingList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  fixturesSnapshotMeta,
  recentResults,
  trainingSessions,
  upcomingFixtures,
} from "@/content/fixtures";

export const metadata: Metadata = {
  title: "Fixtures",
  description:
    "Upcoming Birmingham Bulls RFC fixtures, recent results, and training times — curated snapshot with Pitchero for live detail.",
};

export default function FixturesPage() {
  return (
    <>
      <PageHero
        eyebrow={fixturesSnapshotMeta.asOfLabel}
        title="Fixtures"
        description={fixturesSnapshotMeta.note}
      />

      <section className="mx-auto max-w-6xl space-y-16 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div>
          <SectionHeading title="Upcoming" description="Next curated fixtures." />
          <div className="mt-8">
            <UpcomingList fixtures={upcomingFixtures} />
          </div>
        </div>

        <div>
          <SectionHeading title="Recent results" />
          <div className="mt-8">
            <ResultsList results={recentResults} />
          </div>
        </div>

        <div>
          <SectionHeading
            title="Training"
            description="Typical weekly sessions at Erdington RFC / Spring Lane."
          />
          <div className="mt-8">
            <TrainingList sessions={trainingSessions} />
          </div>
        </div>

        <ButtonLink
          href={fixturesSnapshotMeta.liveCalendarUrl}
          external
          variant="ghost"
        >
          Live calendar on Pitchero
        </ButtonLink>
      </section>
    </>
  );
}
