type Props = {
  title: string;
  description: string;
  eyebrow?: string;
};

export function PageHero({ title, description, eyebrow }: Props) {
  return (
    <section className="relative overflow-hidden bg-[var(--bulls-blue)] pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(216,35,42,0.55), transparent 40%), radial-gradient(circle at 85% 30%, rgba(255,255,255,0.12), transparent 35%)",
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-[linear-gradient(90deg,#E40303,#FF8C00,#FFED00,#008026,#24408E,#732982)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {eyebrow ? (
          <p className="font-[family-name:var(--font-display)] text-sm uppercase tracking-[0.2em] text-white/70">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-3 max-w-3xl font-[family-name:var(--font-display)] text-5xl uppercase tracking-[0.04em] sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base text-white/85 sm:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
