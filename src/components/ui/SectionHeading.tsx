import { cn } from "@/lib/cn";

type Props = {
  title: string;
  eyebrow?: string;
  description?: string;
  align?: "left" | "center";
  tone?: "default" | "onDark";
};

export function SectionHeading({
  title,
  eyebrow,
  description,
  align = "left",
  tone = "default",
}: Props) {
  return (
    <header
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-2 font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.18em]",
            tone === "onDark" ? "text-white/70" : "text-[var(--bulls-red)]",
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-[family-name:var(--font-display)] text-4xl uppercase tracking-[0.04em] sm:text-5xl",
          tone === "onDark" ? "text-white" : "text-[var(--bulls-blue)]",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed sm:text-lg",
            tone === "onDark" ? "text-white/85" : "text-[var(--bulls-muted)]",
          )}
        >
          {description}
        </p>
      ) : null}
    </header>
  );
}
