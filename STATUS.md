# Haoma Press Kit — Build Status

**Site:** press.amohaoma.us
**Stack:** Vanilla HTML/CSS/JS — no build tools, no dependencies
**Deploy:** Netlify (free tier) — just push to GitHub and connect

---

## Build Progress

| # | Task | Status | Notes |
|---|------|--------|-------|
| 1 | Project structure + copy images | Done | 66 product, 5 lifestyle, 4 logos, 2 founders, 5 nutrition, 1 hero |
| 2 | `styles.css` — full design system | Done | Variables, reset, typography, layout, components, animations, responsive (768/1024/1440) |
| 3 | `index.html` — all 12 sections | Done | 64KB, real content from all presskit-draft sources |
| 4 | `main.js` — all interactivity | Done | Nav, scroll reveal, tabs, clipboard, modals, gallery, mobile menu |
| 5 | Deployment files | Done | `netlify.toml`, `robots.txt` (noindex), `404.html` |
| 6 | Visual QA | **Not started** | Chrome, Safari, Firefox — desktop + mobile |
| 7 | Responsive polish | **Not started** | Verify 375px, 768px, 1024px, 1440px |
| 8 | Lighthouse audit | **Not started** | Target 90+ all categories |
| 9 | Git init + push to GitHub | **Not started** | Then connect Netlify |
| 10 | DNS: CNAME `press` → Netlify | **Not started** | At your domain registrar |

---

## Sections in index.html

| # | Section | Content Source | Status |
|---|---------|--------------|--------|
| 1 | Sticky Nav | — | Done |
| 2 | Hero (full viewport) | `06_Images_Lifestyle/001_IMG_5509.jpg` | Done |
| 3 | Boilerplate (50/100/200 tabs + clipboard) | `02_Boilerplate/boilerplate.txt` | Done |
| 4 | Brand Story (3 beats + pull quote) | `brand-story.md` (condensed) | Done |
| 5 | Claims Guide (6 cards + USE/DON'T USE table) | `08_FAQ_Claims/faq-claims-guide.md` | Done |
| 6 | Featured Products (7 cards + 7 modals) | `04_Product-Fact-Sheets/product-fact-sheets.md` | Done |
| 7 | Image Gallery (tabbed: products/lifestyle/logos) | `05_`, `06_`, `07_` dirs | Done |
| 8 | Brand Guidelines + Logos | `10_Brand-Guidelines/brand-guidelines.md` | Done |
| 9 | Press Coverage (4 mentions) | `09_Press-Mentions/press-mentions.md` | Done |
| 10 | Leadership (Priscila + Sidney + team mention) | `03_Founder/founder-bios.md` | Done |
| 11 | Where to Buy + Press Samples | — | Done |
| 12 | Footer / Press Contact | — | Done |

---

## Featured Products (7 SKUs with modals)

| Product | Price | Modal | Nutrition Image |
|---------|-------|-------|-----------------|
| Pistachio White Chocolate Truffle - Box 16ct | $64 | Done | — |
| White Chocolate Biscottino - Box 15ct | $68 | Done | Yes |
| Hazelnut Chocolate Truffle - Box 16ct | $64 | Done | — |
| Chocolate Covered Passion Fruit Marshmallow | $46 | Done | — |
| Chocolate Covered Vanilla Marshmallow | $46 | Done | — |
| Pistachio White Chocolate Bar 200g | $50 | Done | — |
| White Chocolate Pacoca - Can 10ct | $56 | Done | Yes |

---

## Content Corrections Applied

- **Maltitol → Stevia fix:** The FAQ file (`08_FAQ_Claims`) references maltitol in several places, but per the actual product fact sheets, Haoma uses **stevia + isomalto-oligosaccharides** (cassava-derived prebiotic fiber). All press kit content uses the corrected language.

---

## File Structure

```
amohaoma-presskit/
├── index.html              # Single-page press kit (all 12 sections)
├── styles.css              # Full design system
├── main.js                 # All interactivity
├── 404.html                # Branded 404
├── robots.txt              # noindex, nofollow
├── netlify.toml            # Deploy config + headers
├── STATUS.md               # ← You are here
├── images/
│   ├── hero/               # 1 hero image
│   ├── products/           # 66 product images
│   ├── lifestyle/          # 5 lifestyle images
│   ├── logos/              # 4 logo variants (black/white/beige/blue)
│   ├── founders/           # 2 headshots (Priscila, Sidney)
│   └── nutrition/          # 5 nutrition facts images
├── downloads/
│   └── haoma-press-kit-one-pager.pdf
└── presskit-draft/         # Source content (not deployed)
```

---

## Remaining To-Dos

- [ ] **Visual QA** — Open `index.html` in browser, check all sections render correctly
- [ ] **Responsive check** — Test at 375px, 768px, 1024px, 1440px
- [ ] **Hero image** — Confirm `001_IMG_5509.jpg` works as hero or swap for another
- [ ] **Nutrition images** — Could add more to product modals (only 2 of 7 have them)
- [ ] **Google Drive link** — Gallery "Access Full Media Library" currently opens mailto; replace with Drive link when ready
- [ ] **Brand guidelines PDF** — "Download Brand Guidelines" button currently opens mailto; swap with actual PDF if available
- [ ] **Lighthouse audit** — Run and address any issues
- [ ] **Git + deploy** — `git init`, push to GitHub, connect Netlify, add CNAME
