# UpcomingTrip.com

Travel site with one standard page per city, built to rank for common trip-planning
searches and to earn from affiliate links.

## Stack and hosting
- Astro, static output, no server code
- Cloudflare (Worker with static assets), deployed from GitHub on every push
- `wrangler.jsonc` serves the `./dist` folder
- Canonical address: https://upcomingtrip.com (www redirects to it)
- Everything must work on free tiers

## "Top 3 on 3" city page
1. Quick facts: days needed, daily budget, getting there
2. Top 3 months to visit
3. Top 3 areas to stay (hotel affiliate slot)
4. Top 3 things to see (tour/ticket affiliate slot)
5. Also worth it, short personal note, newsletter signup, last updated date
- Every pick has a one or two sentence reason

## Adding a city
Copy `src/content/cities/porto.md`, rename it (the file name becomes the URL) and edit the fields.
The schema in `src/content.config.ts` rejects a city that does not have exactly 3 months, zones and sights.

## Next steps
- Climate chart from Open-Meteo at build time
- Affiliate links and newsletter form (placeholders are HTML comments in the page files)
- Analytics snippet in `src/layouts/Base.astro`
- Search Console, sitemap is already generated at /sitemap-index.xml

## Rules
- Affiliate links get rel="sponsored" and the footer disclosure stays
- No trackers without consent; cookieless analytics only
- Never commit secrets; use .env (already in .gitignore)
