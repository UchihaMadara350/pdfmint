# PDFMint — 28 Free PDF Tools Online (Merge, Split, Compress, Sign & Redact)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**Live:** https://pdfmint-tools.vercel.app

A sister site to [ToolMint](https://toolmint-tools.vercel.app): 28 free PDF tools
(merge, split, images-to-PDF, rotate, extract pages, compress, watermark,
crop, sign, redact, compare, booklet, Bates numbering and more — see lib/tools.ts), all processed
**client-side with pdf-lib** — files never leave the user's device. That's the
privacy selling point and the SEO angle.

AdSense-ready: env-gated ad slots (`AdSlot` renders placeholders until
`NEXT_PUBLIC_ADSENSE_CLIENT` is set), `ads.txt` route, privacy policy with
advertising-cookies disclosure, per-tool SEO metadata + FAQ schema, sitemap and
robots.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (must pass with zero TS errors)
```

## AdSense launch checklist

1. Deploy to Vercel (free `*.vercel.app` subdomain is fine to start).
2. Update `url` in `lib/site.ts` to the real production URL.
3. Create a Google AdSense account and add the site.
4. Set `NEXT_PUBLIC_ADSENSE_CLIENT` (e.g. `ca-pub-XXXXXXXXXXXXXXXX`) in the Vercel
   project env vars and redeploy.
5. Confirm `/ads.txt` serves the `google.com, ca-pub-…, DIRECT, …` line.
6. Wait for AdSense approval (privacy/about/contact pages are included; the site
   needs some real traffic — share it, SEO takes months).

Realistic expectations: Indian traffic earns roughly ₹100–200 per 1,000 ad views,
so meaningful income needs large, sustained traffic. The site is the easy part;
getting visitors is the real work.

## Tech notes

- Next.js 16 + TypeScript + Tailwind v4, App Router, no `src/` dir.
- `pdf-lib` does all PDF work in the browser — no server, no uploads, no storage.
- Rename the brand by editing `lib/site.ts` only.

## More free tools (Mint family)

- [ToolMint](https://toolmint-tools.vercel.app) — [GitHub](https://github.com/UchihaMadara350/toolmint)
- [PixelMint](https://pixelmint-tools.vercel.app) — [GitHub](https://github.com/UchihaMadara350/pixelmint)
- [ClipMint](https://clipmint-tools.vercel.app) — [GitHub](https://github.com/UchihaMadara350/clipmint)

## Author

Built by [Rishi Bapna](https://my-portfolio-nine-eta-65.vercel.app).

---

⭐ **Star this repo if it helped you** — it helps others find free, private, no-signup tools.

## License

MIT © 2026 Rishi Bapna — see [LICENSE](LICENSE).
