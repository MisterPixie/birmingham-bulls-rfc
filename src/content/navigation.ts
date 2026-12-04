export type NavItem = {
  href: string;
  label: string;
  external?: boolean;
};

export const primaryNav: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/teams", label: "Teams" },
  { href: "/fixtures", label: "Fixtures" },
  { href: "/contact", label: "Contact / Join" },
] as const;

export const externalNav: readonly NavItem[] = [
  {
    href: "https://www.pitchero.com/clubs/birminghambullsrfc/",
    label: "Pitchero",
    external: true,
  },
] as const;
