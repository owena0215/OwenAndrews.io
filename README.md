# Owen Andrews portfolio

Astro site, black and white, deployed to GitHub Pages.

Live: https://owena0215.github.io/OwenAndrews.io/

## Run locally

```
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

## Deploy

1. Push this folder to a new GitHub repo on the `main` branch.
2. In the repo: Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`.
   - Repo named `<user>.github.io` → site lives at `https://<user>.github.io/`
   - Any other name → `https://<user>.github.io/<repo>/` (the base path is set for you)

## Before you ship: placeholders

All in `src/config.ts`, each marked `TODO`:

| What | Where | Until filled |
|---|---|---|
| Career email | `CONTACT.email` | links go to CHANGE_ME@example.com |
| LinkedIn, GitHub URLs | `CONTACT.linkedin`, `CONTACT.github` | broken links |
| Resume PDF | put `resume.pdf` in `public/`, set `CONTACT.resumePdf` | "Download PDF" hidden |
| Beech Mountain role title | `EXPERIENCE` | that row hidden |
| Booking email (separate) | `WISUUL.bookingEmail` | links go to CHANGE_ME@example.com |
| After Image EP + mix SoundCloud URLs | `WISUUL.featuredRelease`, `WISUUL.featuredMix` | plays the @wisuul profile |
| Spotify artist URL | `WISUUL.socials` | Spotify search page |
| Liquid chrome loop (~5s, muted, B&W, < 2 MB) | `public/media/`, set `WISUUL.bgVideo` | static chrome poster |
| Press photo | `public/press/`, set `WISUUL.pressPhoto` | chrome poster |
| Press photos / logos / tech rider | `public/press/`, set `WISUUL.downloads[].href` | "Available on request" (mails booking) |
| Lab stats | `LAB_STATS` | stat hidden |

## Adding content

Every collection is a folder of markdown files in `src/content/`.

- **New case**: `src/content/arsenal/<slug>.md`. Move it across the board by changing `status` (`RECON` → `EXPLOITING` → `REPORTED`). When it's `REPORTED`, fill in `oneLiner`, `stats` (max 3, real numbers only), `role`, `scope`, `tools`, `year`, `repo`, `writeup`, and write the body: what you attacked, what worked, what you fixed. The page is `/arsenal/<slug>`.
- **New writeup**: copy `src/content/writeups/_template.md` to `<slug>.md`, set `draft: false`. Retired boxes only. The "writeups published" stat counts these automatically.
- **Cert update**: edit the file in `src/content/certs/`. Passed = `status: REPORTED`, `target` becomes the pass date.
- **New build**: `src/content/builds/<slug>.md`. Add `href` or `repo` to make the card a link.

## Hidden terminal

Press `` ` `` anywhere (or click `>_` in the footer). Commands live in `src/components/Terminal.astro`.
