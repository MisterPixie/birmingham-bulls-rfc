/** Pitchero remains the club ops / membership system in v1. */

export const PITCHERO_BASE =
  "https://www.pitchero.com/clubs/birminghambullsrfc" as const;

export const pitcheroLinks = {
  home: PITCHERO_BASE,
  signup: `${PITCHERO_BASE}/signup`,
  matches: `${PITCHERO_BASE}/matches`,
  teams: `${PITCHERO_BASE}/teams`,
  teamFirstXv: `${PITCHERO_BASE}/teams/105662`,
  teamTouch: `${PITCHERO_BASE}/teams/105663`,
  fees: `${PITCHERO_BASE}/a/membership-fees-42895.html`,
  newMembers: `${PITCHERO_BASE}/a/new-members-35604.html`,
  faq: `${PITCHERO_BASE}/a/frequently-asked-questions-59490.html`,
} as const;

export type PitcheroLinkKey = keyof typeof pitcheroLinks;
