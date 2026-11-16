# Jason McCarthy — Portfolio

A modern, minimalist portfolio website for Jason McCarthy, Data Scientist & Analyst.
Soft blue/white design with an elegant dark mode, fully responsive, SEO-optimized.

Built with **React 19 + TanStack Start** (server-rendered), **Tailwind CSS v4**, and **TypeScript**.

---

## Project structure (where things live)

```
src/
├── routes/
│   ├── __root.tsx            # Global layout: fonts, site-wide SEO meta, 404/error screens
│   ├── index.tsx             # The home page — stacks all sections + page SEO metadata
│   └── sitemap[.]xml.ts      # Sitemap served at /sitemap.xml
├── components/portfolio/     # One file per page section (Navbar, Hero, About, ...)
├── hooks/use-theme.tsx       # Dark/light theme toggle logic
├── lib/portfolio-data.ts     # *** ALL SITE CONTENT LIVES HERE ***
└── styles.css                # Color system (light + dark palettes)
public/
├── resume.pdf                # Resume file — replace with the real PDF
└── robots.txt                # Search-engine crawler rules
```

**To update any text, project, skill, or certification on the site, edit only
`src/lib/portfolio-data.ts`.** Components read from that file, so no other changes are needed.

---

## Running locally

You need [Bun](https://bun.sh) installed (or use npm — both work).

```bash
# 1. Install dependencies
bun install

# 2. Start the dev server
bun run dev
```

Then open **http://localhost:8080** — the site reloads automatically as you edit files.

### Other useful commands

```bash
bun run build      # Production build (outputs to .output/)
bun run preview    # Preview the production build locally
bun run lint       # Check code style
```

---

## Deploying to Vercel

The project is configured for Vercel, including server-rendered pages and
static assets. Local development still uses the commands above.

1. Upload the source to a GitHub, GitLab, or Bitbucket repository (do not
   upload `node_modules`, `.vercel`, or generated build output).
2. In [Vercel](https://vercel.com), select **Add New → Project** and import
   that repository.
3. Use **Other** as the Framework Preset, and leave the Root Directory at
   the repository root. Leave Output Directory unset; do not set it to `dist`.
4. Select **22.x** as the Node.js version in the project settings.
5. Click **Deploy**. Vercel reads the installation and build commands from
   `vercel.json`. Future pushes to the production branch deploy automatically.

### What the deployment configuration does

- `vercel.json` runs `bun install --frozen-lockfile` and `bun run build`.
- `vite.config.ts` selects Nitro's `vercel` preset, which generates
  `.vercel/output` with Vercel's routing, static assets, and SSR function.
- No catch-all rewrite to `index.html` is needed: server rendering and
  `/sitemap.xml` use the generated routing.
- No private keys or additional services are required for the current portfolio.

### Deploying from your computer instead

From the project root, with Node.js 22 and Bun installed:

```bash
bun install
bunx vercel login
bunx vercel
# Deploy to the production URL after checking the preview deployment:
bunx vercel --prod
```

The CLI links this folder to your Vercel project and uploads the source;
Vercel builds it using the same configuration. Add `.vercel/` to your own
repository's `.gitignore` before committing CLI-generated files.

Vercel Hobby is intended for personal, non-commercial use. Check your
assignment's requirements and Vercel's current terms before using this
deployment for paid consulting or business activity.

---

## Before going live — things to personalize

- Replace `public/resume.pdf` with the real resume (keep the same file name).
- Update the project `github` / `demo` links in `src/lib/portfolio-data.ts`
  (they currently point to placeholders).
- Once you have a public URL, update the canonical/OG URLs in
  `src/routes/index.tsx` and the `BASE_URL` in `src/routes/sitemap[.]xml.ts`.
