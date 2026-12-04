import { pitcheroLinks } from "@/content/pitchero";

export const venue = {
  name: "Erdington RFC",
  street: "Spring Lane",
  locality: "Birmingham",
  postcode: "B24 9NF",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Erdington+RFC+Spring+Lane+B24+9NF",
  role: "Primary training ground",
} as const;

export const registeredAddress = {
  line1: "Grosvenor House",
  line2: "11 St Pauls Square",
  locality: "Birmingham",
  postcode: "B3 1RB",
} as const;

export const emails = {
  hello: "hello@birminghambullsrfc.com",
  join: "join@birminghambullsrfc.com",
} as const;

export const socialLinks = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/birminghambullsrfc",
  },
  {
    id: "x",
    label: "X / Twitter",
    href: "https://twitter.com/brumbullsrfc",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/brumbullsrfc/",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/user/BirminghamBullsRFC",
  },
] as const;

export const joinSummary = {
  title: "How to join",
  intro:
    "Coming along for the first time can feel awkward — we aim for an inclusive, safe environment to learn rugby, get fit, make friends, and have a great time.",
  bullets: [
    "Beginners and experienced players welcome",
    "Friendly atmosphere with full-contact and touch options",
    "Regular games against teams across the UK and beyond",
    "Social life around The Village Inn in Birmingham’s Gay Village",
    "Everybody welcome regardless of sexual orientation",
  ],
  nextSteps: [
    {
      label: "Register on Pitchero",
      href: pitcheroLinks.signup,
      kind: "primary" as const,
    },
    {
      label: "Membership fees",
      href: pitcheroLinks.fees,
      kind: "secondary" as const,
    },
    {
      label: "New members guide",
      href: pitcheroLinks.newMembers,
      kind: "secondary" as const,
    },
  ],
} as const;
