This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

# Bitpoet — Next.js App (Abyss/Nord, i18n)

Multilingual, responsive site for Bitpoet built with Next.js (App Router, TypeScript), Tailwind, next-intl, and next-themes. Theming uses two palettes: Abyss (dark) and Nord (light). Locales: en, fr, de, es, ar. Core pages: Home, Services, Portfolio, About, Contact.

## Key features

- Custom Abyss/Nord themes with CSS variables and SSR-safe preload (no flicker)
- i18n with next-intl (locales: en/fr/de/es/ar) + locale switcher menu
- SEO: Metadata per page, robots.txt, sitemap.xml, global OG/Twitter image, Services JSON-LD
- Futuristic UI: glass surfaces, gradient text, chips, animated card glow/borders
- Command palette (Ctrl/Cmd+K) for quick navigation and service search
- Accessible nav with aria-current, keyboardable menus, focus-visible outlines
- Pricing anchors in MAD/€; mobile sticky CTA; contact form with validation

## Develop

1. Install dependencies (npm is assumed for this workspace).
2. Start the dev server and open http://localhost:3000.

Notes

- Theme toggle maps light→Nord and dark→Abyss.
- Use the locale prefix in routes, e.g. /en/services, /fr/about, etc.

## Build and production

- Build: runs type check and static generation. Output is in .next
- Start: serve the production build.

## Troubleshooting

- Multiple lockfiles warning during build: the tool selected a parent-level lockfile at `E:\Developments\package-lock.json`. Prefer the project lockfile at `E:\Developments\Bitpoet\package-lock.json`. If possible, remove/rename the parent lockfile to avoid ambiguity.

## UX/Content Improvement Checklist

- [x] Theme foundation: abyss/nord via CSS variables and SSR preload
- [x] Hero: outcome-focused copy, single primary CTA, trust cues
- [x] Nav: aria-current, prominent "Start a project" button
- [x] Mobile: sticky bottom CTA
- [x] Services: icons, "who it’s for" + "what you get", per-block CTA (ServiceCard + hover effects)
- [x] Portfolio: mini case studies with outcomes and CTA
- [x] Testimonials: initial quotes block (placeholder content)
- [x] About: 3-step process, stack/skills chips, founder card, availability
- [x] Contact: richer fields, validation, scheduler placeholder (success toast pending)
- [x] Accessibility: focus rings, keyboardable menu/escape (RTL polish pending)
- [x] SEO: unique titles/descriptions, unified OG image, Service schema
- [x] Pricing: anchors in MAD/€
- [ ] Analytics: privacy-friendly tracking of key CTAs
