# Turie – Next.js + MUI + Sanity hero

## Setup
1. `npm install`
2. `cp .env.example .env.local` and add your Sanity project ID (optional – the site runs on built-in defaults without it).
3. `npm run dev` → http://localhost:3000
4. `npm run studio` → Sanity Studio (create one **Site Settings** and one **Hero** document, upload a desert background + pill image, publish).

## Structure
- `src/components/common` – DropdownButton (nav / language / currency), Logo, TornEdge
- `src/components/layout` – TopBar, Header, MobileNav
- `src/components/hero` – Hero, SearchBar, DateRangeField, HeroStats, StatItem
- `src/sanity` – client + schemas (`siteSettings`, `hero`)
- `src/lib/defaults.ts` – fallback content

## Sections (all editable in Sanity, with local fallbacks)
| Section | Sanity document | Component |
|---|---|---|
| About (two glow photos) | `about` | `sections/AboutSection` |
| Features row | `features` | `sections/FeaturesSection` |
| Destination marquee (top row ←, bottom row →) | `gallery` | `sections/GalleryMarquee` + `DestinationCard` |

Placeholder photos in `public/images` were cropped from your design screenshots – replace them via Sanity.
