import { ExternalTextLink } from "@/components/ui/ExternalTextLink";
import type { RecentResult } from "@/content/fixtures";

type Props = {
  results: readonly RecentResult[];
};

export function ResultsList({ results }: Props) {
  return (
    <ul className="divide-y divide-[var(--bulls-blue)]/15 border border-[var(--bulls-blue)]/15 bg-white/80">
      {results.map((result) => {
        const won = result.scoreFor > result.scoreAgainst;
        return (
          <li
            key={result.id}
            className="grid gap-3 px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center"
          >
            <div>
              <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.14em] text-[var(--bulls-red)]">
                {result.competition} · {result.team}
              </p>
              <p className="mt-1 font-[family-name:var(--font-display)] text-2xl uppercase tracking-[0.04em] text-[var(--bulls-blue)]">
                vs {result.opponent}
              </p>
              <p className="mt-1 text-sm text-[var(--bulls-muted)]">
                {result.dateLabel}
                {result.venueNote ? ` · ${result.venueNote}` : ""}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p
                className={`font-[family-name:var(--font-display)] text-3xl tracking-[0.04em] ${
                  won ? "text-[var(--bulls-red)]" : "text-[var(--bulls-blue)]"
                }`}
              >
                {result.scoreFor}–{result.scoreAgainst}
              </p>
              <ExternalTextLink href={result.reportUrl}>
                Report
              </ExternalTextLink>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
