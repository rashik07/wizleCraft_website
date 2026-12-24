# WizzleCraft website

Marketing site for WizzleCraft, built with Next.js (App Router) and Tailwind CSS v4. It follows the WizzleCraft Brand Identity & Guidelines v1.0.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (all pages are static)
```

## Structure

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Home: hero, proof strip, stats, services, process, proof, tracking-gap calculator, FAQ, CTA band |
| `app/v2/page.tsx` | Second landing page, laid out after ofnav.com (content in `lib/data-v2.ts`, parts in `components/v2*.tsx`) |
| `app/v3/page.tsx` | Third landing page (content in `lib/data-v3.ts`) |
| `app/v4` | Fourth landing page, from the V1+V3 wireframe, with its case study, playbook and pricing pages (see below) |
| `app/services`, `app/services/[slug]` | Services index and detail pages |
| `app/proof`, `app/proof/[slug]` | Case studies |
| `app/insights`, `app/insights/[slug]` | Articles |
| `app/about`, `app/contact` | About, and a Book a call form (demo only: it sends nothing) |
| `lib/data.ts` | **All demo content.** Replace it with real data. |
| `lib/w.ts` | Geometry for the W mark and the pixel W |
| `components/brand.tsx` | W mark, lockup, pixel W texture, outline W pattern, eyebrow, chip |
| `app/globals.css` | Brand tokens (colours, fonts, radius, motion) |

## V4 content

All V4 content is in `lib/data-v4.ts`. Text in `[brackets]` is still to be supplied.

- By default placeholders are shown for review and `/v4` is hidden from search engines.
- Set `NEXT_PUBLIC_V4_PREVIEW=off` at build time to publish. Anything still holding a bracket is then left out: numbers without a complete receipt, case studies, photos, logos, prices and unwritten playbooks.
- Set `NEXT_PUBLIC_LEAD_API_URL` to the lead API to send calculator emails to `POST /leads/calculator`. The API must allow this site's origin. Without it the form says that nothing was sent.

## Brand notes

- Colours, type scale, 8 px and 12 px radius, 56 px buttons, a 3 px electric focus ring and 160 ms ease-out motion all follow the guidelines.
- **WC Pixel** ships only with the brand files. Until those files arrive, Silkscreen (Google Fonts) stands in for it. To swap: put the TTF in `app/fonts/` and replace the `Silkscreen` loader in `app/layout.tsx` with `next/font/local`, keeping the `--font-pixel-face` variable.
- The W mark here is redrawn from the written construction rules. Before launch, replace it with the supplied master vectors (`wc_logo_[form]_[colourway].svg`), as the guidelines require.
- Every number in `lib/data.ts` is placeholder content. The brand rule is to show the source and period with every result and never invent figures, so swap in verified numbers before going live.
# wizleCraft_website
