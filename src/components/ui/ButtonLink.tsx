import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "onDark";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
};

const variants: Record<Variant, string> = {
  primary:
    "bg-[var(--bulls-red)] text-white hover:bg-[#b81c22] focus-visible:outline-[var(--bulls-red)]",
  secondary:
    "bg-transparent text-white border border-white/80 hover:bg-white/10 focus-visible:outline-white",
  ghost:
    "bg-transparent text-[var(--bulls-blue)] border border-[var(--bulls-blue)] hover:bg-[var(--bulls-blue)] hover:text-white focus-visible:outline-[var(--bulls-blue)]",
  onDark:
    "bg-white text-[var(--bulls-blue)] hover:bg-white/90 focus-visible:outline-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className,
}: Props) {
  const classes = cn(
    "inline-flex items-center justify-center px-6 py-3 font-[family-name:var(--font-display)] text-lg uppercase tracking-[0.08em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    variants[variant],
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
