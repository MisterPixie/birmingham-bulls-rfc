import { pitcheroLinks } from "@/content/pitchero";

/** Curated static snapshot from Pitchero — not a live feed. */
export const fixturesSnapshotMeta = {
  asOfLabel: "Snapshot as of 4 Dec 2026",
  liveCalendarUrl: pitcheroLinks.matches,
  note: "Fixtures and results below are a curated marketing snapshot. For the live match centre and calendar, use Pitchero.",
} as const;

export type UpcomingFixture = {
  id: string;
  dateLabel: string;
  kickOff: string;
  competition: string;
  team: string;
  opponent: string;
  matchCentreUrl: string;
};

export type RecentResult = {
  id: string;
  dateLabel: string;
  competition: string;
  team: string;
  opponent: string;
  scoreFor: number;
  scoreAgainst: number;
  venueNote?: string;
  reportUrl: string;
};

export type TrainingSession = {
  id: string;
  dayLabel: string;
  timeLabel: string;
  title: string;
  team: string;
  sessionUrl: string;
};

export const upcomingFixtures: readonly UpcomingFixture[] = [
  {
    id: "fx-2026-12-05",
    dateLabel: "Sat 5 Dec 2026",
    kickOff: "14:00",
    competition: "Friendly",
    team: "1st XV",
    opponent: "Wrexham Rhinos",
    matchCentreUrl: `${pitcheroLinks.teamFirstXv}/match-centre/0-6655823`,
  },
  {
    id: "fx-2026-12-19",
    dateLabel: "Sat 19 Dec 2026",
    kickOff: "14:00",
    competition: "Friendly",
    team: "1st XV",
    opponent: "Northampton Outlaws",
    matchCentreUrl: `${pitcheroLinks.teamFirstXv}/match-centre/0-6605006`,
  },
  {
    id: "fx-2027-01-16",
    dateLabel: "Sat 16 Jan 2027",
    kickOff: "15:00",
    competition: "Friendly",
    team: "1st XV",
    opponent: "Coventry Corsairs",
    matchCentreUrl: `${pitcheroLinks.teamFirstXv}/match-centre/0-6605018`,
  },
] as const;

export const recentResults: readonly RecentResult[] = [
  {
    id: "res-2026-09-20",
    dateLabel: "20 Sep 2026",
    competition: "League",
    team: "1st XV",
    opponent: "Coventry Corsairs",
    scoreFor: 3,
    scoreAgainst: 43,
    venueNote: "Yardley & District RFC",
    reportUrl: `${pitcheroLinks.teamFirstXv}/match-centre/0-6309192/report`,
  },
  {
    id: "res-2026-09-13",
    dateLabel: "13 Sep 2026",
    competition: "Friendly",
    team: "1st XV",
    opponent: "Cardiff Lions",
    scoreFor: 41,
    scoreAgainst: 24,
    reportUrl: `${pitcheroLinks.teamFirstXv}/match-centre/0-6302811/report`,
  },
  {
    id: "res-2026-04-26",
    dateLabel: "26 Apr 2026",
    competition: "Friendly",
    team: "1st XV",
    opponent: "Cardiff Lions",
    scoreFor: 21,
    scoreAgainst: 41,
    venueNote: "Yardley & District RFC",
    reportUrl: `${pitcheroLinks.teamFirstXv}/match-centre/0-6156951/report`,
  },
] as const;

export const trainingSessions: readonly TrainingSession[] = [
  {
    id: "tr-touch-mon",
    dayLabel: "Mondays",
    timeLabel: "19:00 – 20:30",
    title: "Touch Rugby Training",
    team: "Touch",
    sessionUrl: `${pitcheroLinks.home}/calendar/training/session-2232693`,
  },
  {
    id: "tr-union-wed",
    dayLabel: "Wednesdays",
    timeLabel: "19:00 – 20:30",
    title: "Union / Cup Training",
    team: "1st XV",
    sessionUrl: `${pitcheroLinks.home}/calendar/training/session-2197112`,
  },
] as const;
