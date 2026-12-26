# sri-guru-brundavana

Sri Guru Brundavana Jyothishyapitam

Bilingual Next.js App Router website with 35 routes per language. Static HTML is generated for the public pages. The root redirect reads a language preference and the Next.js image service creates responsive assets. Enquiries open an external WhatsApp draft. Sending the message and arranging a visit are separate steps.

## Local setup

Use Node 24 LTS and npm. Run these commands from the folder containing package.json.

```sh
npm ci
npm run dev
```

Open http://localhost:3000/en or http://localhost:3000/te. No API keys or database are required. Fonts are served locally. The language switch sets a SameSite=Lax preference cookie. A direct localized URL takes precedence over the cookie.

## Production deployment

1. Import this directory as a Next.js project on Vercel. Select Node 24, npm ci and npm run build. Keep the framework output settings at their defaults.
2. Set SITE_URL to the real public HTTPS origin before building. See .env.example. Vercel's VERCEL_PROJECT_PRODUCTION_URL is a fallback. Local development defaults to http://localhost:3000. Do not use a private preview origin on a public deployment.
3. For self-hosting, run npm ci, npm run build and npm run start behind an HTTPS reverse proxy. Keep /_next/image and the root language redirect active. The site requires a Next-compatible runtime.
4. Check /robots.txt, /sitemap.xml, the canonical and alternate links in both languages, social sharing, phone links and a WhatsApp draft on an actual device. Confirm the listed services, review translations with a Telugu editor, and have the draft legal pages checked for your operation before launch.
5. Set the final domain in the hosting platform, rebuild and submit the sitemap to your search console. No third-party analytics are installed.

## Editing guide

| Change | Source |
| --- | --- |
| Public identity, phone, location and contact links | lib/business.ts |
| Navigation, questions and page labels | content/ui.ts |
| SEO summaries, schema, URLs | lib/seo.ts |
| Services, topics, FAQs and related service indices | content/services.ts |
| Article titles, categories, sections and artwork references | content/articles.ts |
| Sign profiles and editorial readings | content/signs.ts |
| Calendar vocabulary and reviewed dates | content/calendar.ts |
| Legal drafts | content/info.ts |
| Design tokens, typography and responsive layout | app/globals.css |
| Enquiry rules and WhatsApp format | lib/enquiry.ts |
| Calculation methods | lib/astro.ts and CALCULATIONS.md |

Each pair stores English and Telugu. Use stable, unique URL slugs. Services use zero-based indices for art and related links. Add the corresponding WebP and bilingual alt text in components/common.tsx when adding an entry. If you reorder the service list, update image and relationship indices. Route generation and the sitemap follow the data. Update the test totals if the catalog changes.

The gallery accepts a photos array with local src and localized alt strings. Pass only approved genuine photographs in the Gallery call. The gallery combines practitioner photographs, a poster and illustrations. The homepage video and caption tracks are in public/videos. It starts muted when half visible, respects reduced motion and pauses when scrolled away. Edit the consultation fee in lib/business.ts. The Testimonials component stays empty until approved quotes with attribution and consent are provided. Never create ratings from these entries.

The horoscope module offers evergreen daily, weekly and monthly exercises. It has no live prediction feed. Keep these labels if updating the prompts. For dated editions add the applicable date range, time zone, source and usage rights, then display only entries whose range includes the requested date. Do not imply freshness from the browser clock. Missing reviewed calendar entries remain unavailable. See CALCULATIONS.md.

## Verification

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run start
```

With the server running, use a second terminal.

```sh
npx playwright install chromium
npm run test:browser
npm run visual
```

The browser suite uses /usr/bin/chromium when present. Set CHROME for a different local binary or BASE_URL to point at another local port. It crawls sitemap routes, checks local links, exercises both languages, tests widths from 320 to 1920 pixels and runs axe-core on representative screens. The WhatsApp navigation is intercepted. Visual captures go to test-results. Run npm run format before committing. A passing automated accessibility scan does not cover every WCAG requirement.

## Design skill

UI UX Pro Max is installed for this project at .agents/skills/ui-ux-pro-max from nextlevelbuilder/ui-ux-pro-max-skill revision ac914674f125a7db527ce23a5070269ba045ad3f. Its Python 3 search tool and MIT license are included for design work only. It is independent of the website runtime.

```sh
python3 .agents/skills/ui-ux-pro-max/scripts/search.py "focus not obscured" --domain ux
```
