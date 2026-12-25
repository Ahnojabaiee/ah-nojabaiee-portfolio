# AH.NOJABAIEE — Front-end × Technical SEO Portfolio

Bilingual (EN / FA, RTL + LTR) Next.js 15 portfolio for **Amirhossein Nojabaiee** (`امیرحسین نجبائی`).

## Highlights
- **Real SEO architecture**: dedicated App Router routes (`/`, `/about`, `/experience`, `/projects`, `/stack`, `/contact`), per-route titles/descriptions/canonicals, `sitemap.xml`, `robots.txt`, dynamic Open Graph image, JSON-LD `Person` schema, favicon.
- **Persian typography done right**: Geist + Geist Mono + Vazirmatn with automatic glyph fallback, so Persian text is never rendered in a random system font — even inside monospace labels.
- **VS Code–style UX**: `Ctrl+K` command palette (arrow keys + Enter), interactive terminal (`help`, `seo`, `theme dracula`, `lang fa`, `sudo hire amir`), 4 editor themes, animated tabs, route transitions.
- **Two case studies**: Vamgard (Problem → Action → Result, growth chart, gallery with lightbox) and Kiasho Landing (personal concept project, 5-slide gallery, live demo + GitHub links).
- **Live SEO Lab**: 17 weighted rules, animated score dial, per-rule "points earned", Google-style preview with real truncation, strong/weak presets. Fully bilingual.
- **Theme-matched portrait**: the same photo, recolored per theme (`public/images/profile-{dark,dracula,monokai,light}.webp`).
- **Self-hosted fonts** (Geist + Vazirmatn) — no Google Fonts request, so Persian text renders correctly everywhere, including in Iran.
- **Resume (EN + FA)** with a download button that works reliably in Chrome.

## Run locally
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # type-check
```

## Where to edit things
| What | File |
| --- | --- |
| Name, email, phone, social links, resume paths, gallery | `lib/site-config.ts` |
| Vamgard numbers (one object, used everywhere) | `lib/content.ts` → `vamgardStats` |
| Monthly chart data | `components/SeoGrowthChart.tsx` → `roundedTrend` |
| All texts (EN/FA), experience, skills | `lib/content.ts` |
| Resumes | `public/resume-en.pdf`, `public/resume-fa.pdf` |
| Kiasho links / gallery | `lib/site-config.ts` → `links.kiashoDemo`, `links.kiashoGithub`, `kiashoGallery`; copy in `lib/content.ts` → `kiashoCaseStudy` |
| Themed profile photos | `lib/site-config.ts` → `media.profileByTheme` |
| Resume sources (HTML + originals) | `resume-src/` |
| Profile photo / screenshots | `public/images/` (see `public/images/README.txt`) |

## Deploy
1. Push to GitHub.
2. Import the repo in **Vercel** (or Netlify / Cloudflare Pages) — it is detected as Next.js automatically.
3. Set `NEXT_PUBLIC_SITE_URL` to your final address (see `.env.example`), e.g. `https://ah-nojabaiee.com`.
4. Add your custom domain in the host's dashboard and update the DNS records it shows.
5. Submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console.

> GitHub Pages note: it only serves static files. This project uses a dynamic Open Graph image (`app/opengraph-image.tsx`, edge runtime), which is not compatible with `output: "export"`. Use Vercel/Netlify/Cloudflare for the simplest setup.

## Before you publish — checklist
- [ ] Set the real domain in `NEXT_PUBLIC_SITE_URL`.
- [ ] Replace the Lighthouse numbers in `lib/content.ts` with your own measured scores (they are currently targets).
- [ ] Decide whether to keep your phone number public (`showPhone` in `lib/site-config.ts`).
- [ ] **Make the `kiasho-landing-page` GitHub repo public**, or set `links.kiashoGithub` to `""` to hide the button.
- [ ] Add your LinkedIn URL in `links.linkedin` (hidden while empty).
