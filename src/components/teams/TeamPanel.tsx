import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Team } from "@/content/teams";

type Props = {
  team: Team;
  index: number;
};

export function TeamPanel({ team, index }: Props) {
  const odd = index % 2 === 1;

  return (
    <article
      className={`border border-[var(--bulls-blue)]/15 bg-white/70 p-8 backdrop-blur-sm sm:p-10 ${
        odd ? "lg:translate-y-6" : ""
      }`}
    >
      <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.18em] text-[var(--bulls-red)]">
        Team
      </p>
      <h2 className="mt-2 font-[family-name:var(--font-display)] text-4xl uppercase tracking-[0.04em] text-[var(--bulls-blue)] sm:text-5xl">
        {team.name}
      </h2>
      <p className="mt-4 max-w-xl text-[var(--bulls-muted)]">{team.summary}</p>
      <ul className="mt-6 space-y-2 text-sm text-[var(--bulls-blue)]">
        {team.highlights.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--bulls-red)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8">
        <ButtonLink href={team.pitcheroUrl} external variant="ghost">
          View on Pitchero
        </ButtonLink>
      </div>
    </article>
  );
}
