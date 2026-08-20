Janet Starr Fine Art — portfolio website. Next.js (App Router, static export) + Tailwind CSS + TinaCMS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the site.

## Editing content

All site content (artwork, bio, statement, contact info) lives as markdown files in `content/`, edited either directly or through TinaCMS's visual editor.

**Visual editor (recommended):** with `npm run dev` running, open [http://localhost:3000/admin/index.html](http://localhost:3000/admin/index.html) → **Enter Edit Mode**. Changes save straight to the files in `content/`. Commit and push those changes to publish them (Cloudflare Pages rebuilds the site automatically on push).

**Direct edit:** open any file under `content/work/*.md` (one per piece) or `content/pages/about.md` / `content/pages/contact.md` and edit the frontmatter/text directly.

Artwork images live in `public/images/work/`; upload new photography there (or via the TinaCMS media manager) and update the `image:` path in the piece's markdown file.

### Placeholder content still to replace

- **CV**: `public/cv/janet-starr-cv.pdf` is a placeholder — replace with Janet's real CV (keep the same filename, or update `cvFile` in `content/pages/about.md`).
- **Three pieces with incomplete details** (`Shave Ice`, `Drunk Clowns 9 Steps Forward`, `Drunk Clowns 9 Steps Back`): their size/medium/price fields are marked `TBD` because the source material referenced a details document that wasn't available during the build. Fill these in via the CMS.
- All artwork photos were extracted from low-resolution reference screenshots. Swap in real high-resolution photography before launch.

### Enabling the visual editor on the live site (optional)

Right now the TinaCMS visual editor only runs locally (`npm run dev`). To make `/admin` work on the deployed site too, sign up for a free [Tina Cloud](https://tina.io) account (this step needs to be done by the site owner — an AI assistant can't create third-party accounts), connect this repo, then add the two environment variables Tina Cloud gives you (`NEXT_PUBLIC_TINA_CLIENT_ID`, `TINA_TOKEN`) to Cloudflare Pages, and switch the Pages build command to `npm run build:tina-cloud`.

## Deploying to Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `out`
- The site is a static export (`output: "export"` in `next.config.ts`) — no server runtime required.

## Tech stack

- Next.js App Router, static export
- Tailwind CSS v4
- TinaCMS (local/self-hosted mode by default)
