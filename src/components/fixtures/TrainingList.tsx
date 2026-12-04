import { ExternalTextLink } from "@/components/ui/ExternalTextLink";
import type { TrainingSession } from "@/content/fixtures";

type Props = {
  sessions: readonly TrainingSession[];
};

export function TrainingList({ sessions }: Props) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {sessions.map((session) => (
        <li
          key={session.id}
          className="border border-[var(--bulls-blue)]/15 bg-white/80 p-5"
        >
          <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.14em] text-[var(--bulls-red)]">
            {session.team}
          </p>
          <p className="mt-2 font-[family-name:var(--font-display)] text-2xl uppercase text-[var(--bulls-blue)]">
            {session.title}
          </p>
          <p className="mt-2 text-sm text-[var(--bulls-muted)]">
            {session.dayLabel} · {session.timeLabel}
          </p>
          <p className="mt-4">
            <ExternalTextLink href={session.sessionUrl}>
              Session on Pitchero
            </ExternalTextLink>
          </p>
        </li>
      ))}
    </ul>
  );
}
