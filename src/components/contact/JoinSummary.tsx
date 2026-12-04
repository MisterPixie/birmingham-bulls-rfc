import { joinSummary } from "@/content/contact";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function JoinSummary() {
  return (
    <div>
      <SectionHeading
        eyebrow="Get involved"
        title={joinSummary.title}
        description={joinSummary.intro}
      />
      <ul className="mt-6 space-y-3 text-[var(--bulls-muted)]">
        {joinSummary.bullets.map((bullet) => (
          <li key={bullet} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--bulls-red)]" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        {joinSummary.nextSteps.map((step) => (
          <ButtonLink
            key={step.href}
            href={step.href}
            external
            variant={step.kind === "primary" ? "primary" : "ghost"}
          >
            {step.label}
          </ButtonLink>
        ))}
      </div>
    </div>
  );
}
