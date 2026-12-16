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
| `app/services`, `app/services/[slug]` | Services index and detail pages |
| `app/proof`, `app/proof/[slug]` | Case studies |
| `app/insights`, `app/insights/[slug]` | Articles |
| `app/about`, `app/contact` | About, and a Book a call form (demo only: it sends nothing) |
| `lib/data.ts` | **All demo content.** Replace it with real data. |
| `lib/w.ts` | Geometry for the W mark and the pixel W |
| `components/brand.tsx` | W mark, lockup, pixel W texture, outline W pattern, eyebrow, chip |
| `app/globals.css` | Brand tokens (colours, fonts, radius, motion) |

## Brand notes

- Colours, type scale, 8 px and 12 px radius, 56 px buttons, a 3 px electric focus ring and 160 ms ease-out motion all follow the guidelines.
- **WC Pixel** ships only with the brand files. Until those files arrive, Silkscreen (Google Fonts) stands in for it. To swap: put the TTF in `app/fonts/` and replace the `Silkscreen` loader in `app/layout.tsx` with `next/font/local`, keeping the `--font-pixel-face` variable.
- The W mark here is redrawn from the written construction rules. Before launch, replace it with the supplied master vectors (`wc_logo_[form]_[colourway].svg`), as the guidelines require.
- Every number in `lib/data.ts` is placeholder content. The brand rule is to show the source and period with every result and never invent figures, so swap in verified numbers before going live.
# wizleCraft_website
