# demo/

The Littlecore website: Next.js (App Router) with TypeScript. Grown one milestone at a time (mockup first, then implementation).

## Run it locally

You need Node.js 20 or newer. From this folder:

```
npm install      # first time only
npm run dev      # http://localhost:3000, reloads as you edit
```

Other commands:

| Command             | What it does                                                            |
| ------------------- | ----------------------------------------------------------------------- |
| `npm run build`     | Production build (also type-checks and lints the pages)                 |
| `npm run start`     | Serve the production build                                              |
| `npm run lint`      | ESLint                                                                  |
| `npm run typecheck` | TypeScript check, no output files                                       |
| `npm run format`    | Prettier: rewrite files to the house style                              |
| `npm run check`     | Lint, type-check and format check in one go (run before a pull request) |

## Publish

Hosting is Vercel (free tier). The Vercel project points at this repo with **Root Directory** set to `demo`.

- Every branch pushed to GitHub gets its own preview URL (shown on the pull request).
- `main` publishes to the live URL.
- Secrets go in Vercel's Environment Variables, never in the repo (`.env*` files are git-ignored). The only one so far is `RESEND_API_KEY`, which is optional and lets the enquiry form send email.
- Booking and payment setup is in [BOOKING-SETUP.md](BOOKING-SETUP.md). Sessions, prices and booking links are in `content/booking.json`.

## Layout

```
demo/
  README.md      this file
  STATUS.md      what each milestone has added so far
  src/
    app/         routes. (site)/ holds the neutral pages; kids/, students/ and pros/ have their own zone look
    components/  site frame, ui/ (design system), lesson/ (lesson parts and activities)
    lib/nav.ts   menu, footer links and zone cards (edit the site map here)
    lib/lessons.ts, lib/markdown.ts   load and check lesson files
    styles/      fonts.css, tokens.css (brand), site.css (layout), lessons.css
  content/
    lessons/     one Markdown file per lesson, in kids/, students/ or pros/
    data/        topics.json, sources.json (later: grid data, quiz questions)
  public/        static assets (brand/, fonts/)
```

## Lessons: how content is supplied and published

1. The owner sends notes in any form (typed, Word or PDF, photo, voice transcript), with the topic and zones.
2. Claude asks about anything unclear, writes one file per zone as `status: draft`, and flags any claim it cannot match to a public source.
3. The owner reads it on the branch preview link. Drafts show only there and in `npm run dev`, never on the live site.
4. When the owner says "publish", set `reviewed` to that date and `status: published`. Merge only after their go-ahead.

### The lesson file

`content/lessons/<zone>/<name>.md`. The name becomes the address: `/learn/<zone>/<name>`.

```
---
title: Keeping the grid in balance
track: students          # same as the folder
ages: 12-15
topic: grids             # an id in data/topics.json
order: 1                 # sets previous and next within the topic
minutes: 8
summary: One sentence for the lesson list.
sources:                 # ids in data/sources.json
  - neso-frequency
reviewed:                # YYYY-MM-DD once the owner has checked it
status: draft            # or published
---
```

(The `#` notes above are for this guide. Do not put them in a real file.)

The text may use: `## Heading`, `### Smaller heading`, paragraphs, `**bold**`, `_emphasis_`, links (`https://` or `/page`), bulleted and numbered lists (not nested), boxes (`> [!TIP]`, `> [!CAREFUL]` or `> [!SAFETY]`, then `> text`) and activities (`[[activity: name]]` on its own line, with the name listed in `src/components/lesson/activities.ts`).

Anything else, an unknown source or activity, or `published` without a review date and a source, stops the build with a message naming the file. The disclaimer, sources box and previous/next buttons are added automatically.

### Review checklist (every lesson)

- [ ] Accuracy: every fact and number is right, and simplifications do not mislead.
- [ ] Public only: nothing from an employer, a vendor or export-controlled material.
- [ ] Sources: listed, public, the links open, and they support the claims.
- [ ] Age fit: short sentences, new words explained, tone matches the zone.
- [ ] Safety: nothing a child might copy and get hurt; a Safety box where needed.
- [ ] Disclaimer: shows on the page.
- [ ] Phone: reads well and any activity works.

Rules:

- Code lands here only after the matching mockup in `../mockups/` is approved.
- Work happens on a `milestone/NN-slug` branch and reaches `main` only after owner confirmation.
- Update `STATUS.md` in the same branch whenever something is added.
- Use the semantic colour tokens (`--bg`, `--accent` ...), never raw hex, and keep tap targets at least 48px tall.
