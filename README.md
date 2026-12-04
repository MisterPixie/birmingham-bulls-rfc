# Birmingham Bulls RFC

Marketing site for [Birmingham Bulls RFC](https://birminghambullsrfc.com) — inclusive LGBT+ Rugby Union in the West Midlands.

**Stack:** Next.js (App Router) · TypeScript · Tailwind · Vercel  
**v1 pages:** `/` · `/teams` · `/fixtures` · `/contact`  
**Membership / ops:** deep-links to [Pitchero](https://www.pitchero.com/clubs/birminghambullsrfc/)

## Local development

```bash
npm install
npm run dev
```

```bash
npm run lint
npm run build
```

## Architecture notes

- Content lives in `src/content/*` (typed static data — no CMS in v1).
- UI is split into small layout / page-section / ui modules under `src/components`.
- Route files in `src/app` stay thin composers.
- Prefer files around **300 lines or under**; split when they grow.

## Deploy

Import this repo on [Vercel](https://vercel.com/new) (Framework Preset: Next.js). Preview deploys on every PR; do **not** point `birminghambullsrfc.com` at Vercel until preview is approved.

## Brand assets

Crest, rainbow mark, Village Inn logos, and photography are sourced from the live club marketing site for club use. Hero photography credit: Alan Whittington.
