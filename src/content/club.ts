import { pitcheroLinks } from "@/content/pitchero";

export const club = {
  name: "Birmingham Bulls RFC",
  shortName: "Bulls",
  foundedYear: 2011,
  tagline:
    "Inclusive Rugby Union in the heart of Birmingham’s Gay Village.",
  heroBlurb:
    "Inclusive Rugby Union team based in the West Midlands, UK. We welcome new players at any time, regardless of experience, age, or orientation.",
  about: [
    "Birmingham Bulls is an inclusive rugby team, based in the heart of Birmingham’s Gay Village.",
    "New players are always welcome. Your first month with us is free, so there is no risk to coming along and trying us out!",
  ],
  inclusiveNote:
    "Everybody welcome regardless of sexual orientation — LGBT+ rugby with a welcoming club culture.",
  photographer: {
    name: "Alan Whittington",
    url: "https://www.instagram.com/al_whittington/",
  },
  brand: {
    red: "#D8232A",
    blue: "#064B8D",
    body: "#FEFEFF",
    muted: "#676666",
  },
} as const;

export const sponsor = {
  name: "The Village Inn",
  href: "https://www.villagebirmingham.co.uk/",
  logo: "/sponsors/village-inn-logo.png",
  logoOnDark: "/sponsors/village-inn-logo-white.png",
  note: "Main club sponsor and our social hub after training.",
} as const;

export const joinCta = {
  label: "Join now",
  href: pitcheroLinks.signup,
} as const;
