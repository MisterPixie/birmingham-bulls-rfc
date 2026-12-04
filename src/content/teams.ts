import { pitcheroLinks } from "@/content/pitchero";

export type Team = {
  id: string;
  name: string;
  summary: string;
  pitcheroUrl: string;
  highlights: readonly string[];
};

export const teams: readonly Team[] = [
  {
    id: "1st-xv",
    name: "1st XV",
    summary:
      "Our full-contact side — regular fixtures against clubs across the UK, plus tournament rugby through the season.",
    pitcheroUrl: pitcheroLinks.teamFirstXv,
    highlights: [
      "Full contact training and match days",
      "Friendly and competitive fixtures",
      "Beginners and experienced players welcome",
    ],
  },
  {
    id: "touch",
    name: "Touch",
    summary:
      "Touch rugby for fitness, skills, and social play — a great way in if you are new to the game or prefer non-contact.",
    pitcheroUrl: pitcheroLinks.teamTouch,
    highlights: [
      "Non-contact / touch format",
      "Ideal for newcomers and summer play",
      "Train with the wider Bulls community",
    ],
  },
] as const;
