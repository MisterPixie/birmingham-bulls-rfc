import { ExternalTextLink } from "@/components/ui/ExternalTextLink";
import type { UpcomingFixture } from "@/content/fixtures";

type Props = {
  fixtures: readonly UpcomingFixture[];
};

export function UpcomingList({ fixtures }: Props) {
  return (
    <ul className="divide-y divide-[var(--bulls-blue)]/15 border border-[var(--bulls-blue)]/15 bg-white/80">
      {fixtures.map((fixture) => (
        <li
          key={fixture.id}
          className="grid gap-3 px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
        >
          <div>
            <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.14em] text-[var(--bulls-red)]">
              {fixture.competition} · {fixture.team}
            </p>
            <p className="mt-1 font-[family-name:var(--font-display)] text-2xl uppercase tracking-[0.04em] text-[var(--bulls-blue)]">
              vs {fixture.opponent}
            </p>
            <p className="mt-1 text-sm text-[var(--bulls-muted)]">
              {fixture.dateLabel} · KO {fixture.kickOff}
            </p>
          </div>
          <ExternalTextLink href={fixture.matchCentreUrl}>
            Match centre
          </ExternalTextLink>
        </li>
      ))}
    </ul>
  );
}
