# Haitham Alawneh – Portfolio

Static Next.js 16 + Tailwind CSS 4 site (exported to `out/`). No animation library: motion is CSS plus small
IntersectionObserver / scroll hooks, and it respects `prefers-reduced-motion`.

- Content lives in `src/data/profile.ts`; sections in `src/components/sections/`.
- Design: petrol-ink / paper base, saffron = software engineering, orchid = Odoo. Dark and light themes.
- `examples/` holds third-party reference templates. It is git-ignored and excluded from lint/TypeScript.

```powershell
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # outputs ./out
```

Before `npm run build`, stop any local server that is serving `out/` (it locks the folder on Windows).
To preview the build without that lock: `npx serve out` from the project root.

## Deploy
- **Vercel:** import the repo, framework preset *Next.js*, no settings needed.
- **Render:** New → Blueprint (uses `render.yaml`), or Static Site with build `npm ci && npm run build`, publish dir `out`.

Optional env var: `NEXT_PUBLIC_SITE_URL` (your final URL, used for sitemap/Open Graph).
