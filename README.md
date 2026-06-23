# Krishimela 2025 — UAS Bangalore (redesign)

A redesigned, bilingual microsite for the **University of Agricultural Sciences, Bangalore** —
the **Krishimela 2025** agricultural fair homepage and a **Scientific Events** page.

## Pages
- `index.html` — Krishimela 2025 homepage (hero, exhibitions/zones, stall booking, schedule & live, downloads, contacts).
- `events.html` — Scientific Events: auto-scrolling banner carousel, a prominent stats ribbon, a "Calendar of Events" list with an Upcoming/Past toggle, and event categories.
- `banners.html` — banner-style options used during design exploration.

## Features
- **Consistent design system** — green / amber palette, system font stack, soft-shadow rounded cards.
- **Bilingual EN ⇄ ಕನ್ನಡ** toggle (`i18n.js`) that swaps on-page text and remembers the choice across pages.
- **Responsive** layouts with a mobile nav.
- **Content-matched imagery** in `assets/` (event photography + real UAS Krishimela poster/logo).
- Cross-linked navigation between the homepage and the events page.

## Run locally
```bash
python3 -m http.server 8000
# then open http://127.0.0.1:8000/index.html
```

## Structure
```
index.html        # Krishimela homepage
events.html       # Scientific Events
banners.html      # banner style options
i18n.js           # EN/KN translation engine
assets/           # images & logos
```

> Note: stock photography and some placeholder dates/venues should be replaced with
> official UAS Bangalore assets and confirmed details before production use.
