import { cn } from "@/lib/cn";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function ExternalTextLink({ href, children, className }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "font-medium text-[var(--bulls-blue)] underline decoration-[var(--bulls-red)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--bulls-red)]",
        className,
      )}
    >
      {children}
    </a>
  );
}
