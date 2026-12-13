# Accessibility Test Report — Darlie Botanical Fresh Static Site

**Project:** Darlie Botanical Fresh — static brand showcase & oral-care guide (student course project)
**Test date:** 2026-12-13
**Target standard:** WCAG 2.1 Level AA (automated rules) + manual WCAG 2.1 checks
**Final result:** **0 automated violations across all 8 pages** (axe-core 4.10.2, default rule set). All manual checks below pass.

> 中文摘要：本站已重构为纯 HTML + CSS 静态站（无 JavaScript、无表单、无网店交易功能、无汉堡菜单键，CSS 独立文件）。使用 axe-core 对全部 8 个页面完成自动化无障碍检测，首轮发现 10 条规则问题（18 个节点），全部修复后复检为 0；并完成键盘、焦点、语义化、对比度、移动端等人工检查。

---

## 1. Test environment and tools

| Item | Version / detail |
|---|---|
| Operating environment | Linux (cloud VM), Chromium launched via Playwright |
| Browser | Chromium 146.0.7680.31 (`/usr/local/bin/chromium`) |
| Automation | Python Playwright 1.64.1 (sync API) |
| Accessibility engine | axe-core 4.10.2 (injected into each page with `page.add_script_tag`) |
| Runtime | Node.js v22.23.4 / npx 10.9.9 (available; axe injected locally, no build step) |
| Viewports | Desktop 1280 × 900 (full-page screenshot) and mobile 390 × 844 (touch emulation) |
| Pages tested | 8 HTML pages (see §2) |
| Method | `file://` protocol (double-click open equivalent), no server required |

axe-core was loaded from a local copy of `axe.min.js` during testing only; **no JavaScript file is shipped with the site**.

## 2. Scope — pages tested

| # | Page | Purpose |
|---|---|---|
| 1 | `index.html` | Home: hero, brand story, care needs, featured products, routines, knowledge teaser, video placeholder, values |
| 2 | `products.html` | Product overview: 4 profile cards, at-a-glance reference table, choosing FAQ |
| 3 | `product-fresh-mint.html` | Product detail — Botanical Fresh Mint |
| 4 | `product-overnight-repair.html` | Product detail — Overnight Repair |
| 5 | `product-sea-salt-whitening.html` | Product detail — Sea Salt Whitening |
| 6 | `product-sensitive-gum.html` | Product detail — Sensitive Gum Care |
| 7 | `care-guide.html` | Oral-care guide: 5 care needs, 6 knowledge articles, general FAQ |
| 8 | `about.html` | Brand story, design values, scope, accessibility statement, price note |

All pages share `css/styles.css` and the same header/footer.

## 3. Test method

1. **Automated scan:** For every page, Chromium opened the local file, axe-core 4.10.2 was injected, and `axe.run(document, { resultTypes: ['violations'] })` was executed. Violations were recorded with rule id, impact, help text and offending nodes.
2. **Structural DOM checks (Playwright):** `html lang`, unique `<h1>`, counts of `<script>/<form>/<input>/<button>/<select>`, images without `alt`, skip link, `main`/`header`/`footer`/`nav` landmarks, duplicate ids, empty links.
3. **Keyboard interaction:** First `Tab` focuses the skip link; `Enter` activates it and moves to `#main`; native `<details>/<summary>` FAQ toggles with `Enter`.
4. **Responsive checks:** At 390 px width, measured `documentElement.scrollWidth - clientWidth` (horizontal overflow) and counted menu toggle buttons; verified the navigation uses `overflow-x: auto` (pure CSS) instead of a hamburger.
5. **Visual inspection:** Desktop full-page and mobile viewport screenshots were captured and reviewed for layout, image rendering and overlap.
6. **Manual WCAG review:** Semantic structure, heading order, link text, focus visibility, reduced-motion, target size, colour contrast tokens and content meaning (see §6).

## 4. Automated results — before and after fixes

### 4.1 Initial scan (before fixes)

| Page | Violating rules | Affected nodes |
|---|---:|---:|
| `index.html` | 1 | 1 |
| `products.html` | 2 | 2 |
| `product-fresh-mint.html` | 1 | 2 |
| `product-overnight-repair.html` | 1 | 2 |
| `product-sea-salt-whitening.html` | 1 | 2 |
| `product-sensitive-gum.html` | 1 | 2 |
| `care-guide.html` | 2 | 6 |
| `about.html` | 1 | 1 |
| **Total** | **10** | **18** |

### 4.2 Final re-test (after fixes)

| Page | Violations |
|---|---:|
| `index.html` | 0 |
| `products.html` | 0 |
| `product-fresh-mint.html` | 0 |
| `product-overnight-repair.html` | 0 |
| `product-sea-salt-whitening.html` | 0 |
| `product-sensitive-gum.html` | 0 |
| `care-guide.html` | 0 |
| `about.html` | 0 |
| **Total** | **0** |

## 5. Issues found and fixes applied

| # | Rule / impact | Page(s) | Root cause | Fix |
|---|---|---|---|---|
| 1 | `color-contrast` (serious) | index, products, all 4 product pages | `.tag-amber` white text on `#B97A1E` measured **3.58:1** (needs 4.5:1) | Darkened tag background to `#8F5E12` (≈5.6:1 with white) |
| 2 | `color-contrast` (serious) | all 4 product pages | `.text-link` `#A85B60` on mint-soft `#EAF5F0` measured **4.34:1** | Changed link colour to `#7C4A4C` (≈7.1:1 on mint-soft) and hover to `#5F383A` |
| 3 | `link-in-text-block` (serious) | products, about | Inline links inside callout paragraphs relied on colour alone (green on green, 1.45:1) with no underline | Added underline to inline content links: `main p a, main li a, main td a, main summary a, main .callout a { text-decoration: underline; text-underline-offset: 3px; }` |
| 4 | `landmark-complementary-is-top-level` (moderate) | care-guide | Five `<aside class="need-rec">` elements were nested inside `<section aria-labelledby>` region landmarks | Removed `aria-labelledby` from the need sections and changed the recommendation card from `<aside>` to a plain `<div class="need-rec">` |
| 5 | `landmark-unique` (moderate) | care-guide | Five asides shared the identical `aria-label="Recommended static product profile"` | Resolved by the same `<aside>` → `<div>` change; the card heading remains an `<h3>` |
| 6 | Skip-link target focus (manual) | all pages | `#main` was not focusable, so activating the skip link did not move focus | Added `tabindex="-1"` to `<main id="main">` and `#main:focus { outline: none; }` |
| 7 | Mobile gallery image box (visual) | product detail pages | The square ratio was applied to the `<img>` and produced a 360×720 box on narrow screens | Moved `aspect-ratio: 1/1` to `.gallery-main` and set the image to `width/height: 100%; object-fit: contain` (verified 362×362) |
| 8 | Promotional badge in illustration (content compliance) | index routines | The bundled routine SVGs contained a baked-in red “SAVE” promo badge | Removed the badge group from the three bundle SVGs (original files preserved in the backup) |

After the fixes, the full axe scan was re-run on all 8 pages and returned **0 violations**; the structural checks still reported `scripts=0` in source (the `scripts=1` seen during the browser run is the axe injection tag, not shipped code), `forms=0`, `inputs=0`, `buttons=0`, `imgsWithoutAlt=0`, `duplicateIds=[]`.

## 6. Manual WCAG checklist

| Criterion / check | Result | Evidence |
|---|---|---|
| `html lang="en"` | Pass | All 8 pages declare `lang="en"` (English course content). |
| Unique, descriptive `<title>` | Pass | One unique title per page. |
| Exactly one `<h1>` per page; logical heading order | Pass | Structural check: `h1Count = 1` on every page; axe `heading-order` passed; no skipped levels. |
| Skip link to main content | Pass | `.skip-link` is the first focusable element; first `Tab` focuses it; `Enter` jumps to `#main` (`tabindex="-1"`). |
| Semantic landmarks | Pass | `<header>`, `<nav aria-label>`, `<main>`, `<footer>` on every page; breadcrumb and footer navs are labelled; axe landmark rules passed. |
| Images have text alternatives | Pass | 0 images without `alt`; decorative icons use `alt=""`; informative images have descriptive `alt`. |
| Link purpose clear | Pass | Descriptive link text (“View product details”, “Read the care guide”); no “click here”. |
| Colour contrast (text) | Pass | axe `color-contrast` = 0 after fixes; token colours chosen for ≥4.5:1 normal text and ≥3:1 large text/UI. |
| Links distinguishable without colour | Pass | Inline links are underlined; nav links use background/weight change on hover and `aria-current="page"`. |
| Visible keyboard focus | Pass | `:focus-visible { outline: 3px solid var(--red); outline-offset: 2px; }`; all interactive elements are real anchors or native `<summary>`. |
| Keyboard operability | Pass | No JavaScript handlers; FAQ uses native `<details>/<summary>` (Enter/Space toggles, verified); all navigation is plain `<a href>`. |
| No hamburger / menu button | Pass | 0 `<button>` elements and 0 `aria-controls` menu toggles; small-screen nav is a CSS horizontal scroll row (`overflow-x: auto`, hidden scrollbar) that wraps on very narrow widths. |
| Mobile horizontal overflow | Pass | At 390 px, `scrollWidth - clientWidth = 0` on all tested pages; tables scroll inside `.table-wrap`. |
| Target size | Pass | Nav links ≈38 px high, `.btn` ≥46–50 px, FAQ summary ≥56 px; above the 24 px WCAG 2.2 AA minimum. |
| Reduced motion | Pass | `@media (prefers-reduced-motion: reduce)` disables smooth scroll, animations and transitions. |
| No forms | Pass | 0 `<form>`, `<input>`, `<select>`, `<textarea>`; search/newsletter/login forms were removed. |
| No JavaScript | Pass | 0 `<script>` tags and 0 `.js` references in source; `js/` directory removed from the live site (kept in backup). |
| CSS in a single external file | Pass | Only `css/styles.css`; no inline `<style>` blocks; no `url()` references. |
| No dead internal links / assets | Pass | Automated resolver checked every `href`/`src` (including fragments) against the filesystem; all resolve. |
| Works from `file://` and GitHub Pages | Pass | All paths are relative (`./assets/...`, `./css/...`, `product-*.html`); no absolute `/home/...` or `file://` URLs; no build step. |

## 7. Content and compliance decisions (per the latest course direction)

The site follows the updated interpretation of requirement ② “do not make a pure purchase store”, while keeping the content rich and informative.

### 7.1 Removed transaction / account / marketing closed loop

Removed from the live site: shopping bag and drawer, add-to-bag / buy buttons, checkout and payment, login/register/account panel, favourites, product comparison, search, newsletter subscription, filter chips, sort dropdown, load-more, quantity and size selectors, sticky buy bar, mobile bag bar, toast/modal and the language switcher. The pages contain **no bag, checkout or purchase button and no cart count**.

### 7.2 Retained and enriched content (static, no purchase action)

- **Brand story & philosophy** (`about.html`, home teaser): fictional student concept, botanical/gentle/education-first values, scope and accessibility statement.
- **Four detailed product profiles** (`products.html` + four `product-*.html` pages): product image, tag and sample rating, description, highlighted ingredients & efficacy, target users, step-by-step usage, reference sizes, 3 static sample reviews each, and 3 FAQ items each.
- **Five care needs** (`care-guide.html`): fresh breath, whitening, gum care, sensitive relief, overnight repair — each with plain-language science, practical tips and a related static product profile.
- **Oral-care knowledge:** correct brushing (Bass method, 2 minutes, twice daily), fluoride and enamel, sensitive-teeth care, whitening myths, brushing duration/pressure, flossing/interdental cleaning; plus 5 general FAQ items.
- **Static routines** (reframed from the old bundle cards): morning/night/travel pairings as educational combinations, with no discount badges or buy actions.
- **Static video placeholder** (no fake play button): a CSS placeholder explaining where to add a plain HTML5 `<video>` file without JavaScript.

### 7.3 Price retention decision (documented trade-off)

Reference prices are retained **only as clearly labelled static sample specification data** in the product detail spec tables and the `products.html` “Product at a glance” table. Each price block carries a note that prices are sample data for the course project and that the site does not sell products and has no checkout; there is **no button, cart or purchase action** attached. This follows the latest guidance that price may remain as static reference information. If the instructor prefers zero price information, the price rows/column can be deleted from `product-*.html` and `products.html` without affecting any link or layout.

### 7.4 No-JavaScript implementation and file renames

- The original `js/data.js` and `js/main.js` (which rendered `product.html?id=...` dynamically) were removed from the live site; all content is now static HTML.
- The old JS-driven `shop.html` and `product.html` were **deleted** and replaced by semantic static pages:
  - `products.html` — product overview (replaces `shop.html` as the catalog/overview page)
  - `product-fresh-mint.html`, `product-overnight-repair.html`, `product-sea-salt-whitening.html`, `product-sensitive-gum.html` — one static detail page per product (replaces `product.html?id=...`)
  - `care-guide.html` — oral-care guide (new)
  - `about.html` — brand/project/accessibility page (new)
- Header, footer, breadcrumbs and in-page anchors were updated to the new files; an automated link check confirmed no dead links or stale `shop.html` / `product.html?` references.
- The original e-commerce version is preserved untouched at:
  `darlie-botanical-fresh-site_backup_ecommerce/` (40 files, including `js/data.js`, `js/main.js`, original `index.html`, `product.html`, `shop.html`).

### 7.5 No hamburger menu

There is no menu toggle button. On desktop the navigation is a normal horizontal row; below 860 px it becomes a full-width horizontally scrollable row (`overflow-x: auto`, hidden scrollbar) and the header wraps, using only CSS — no JavaScript.

## 8. How to reproduce the test

Open the site directly (`index.html` double-click) or serve it:

```bash
cd darlie-botanical-fresh-site
python3 -m http.server 8000
# then open http://localhost:8000/index.html
```

Automated axe-core scan with Playwright (Python):

```python
from playwright.sync_api import sync_playwright
import os
SITE = "/path/to/darlie-botanical-fresh-site"
PAGES = ["index.html", "products.html", "product-fresh-mint.html",
         "product-overnight-repair.html", "product-sea-salt-whitening.html",
         "product-sensitive-gum.html", "care-guide.html", "about.html"]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path="/usr/local/bin/chromium",
                          args=["--no-sandbox"])
    for name in PAGES:
        pg = b.new_page(viewport={"width": 1280, "height": 900})
        pg.goto("file://" + os.path.join(SITE, name), wait_until="domcontentloaded")
        pg.add_script_tag(path="axe.min.js")  # axe-core 4.10.2
        result = pg.evaluate("() => axe.run(document, { resultTypes: ['violations'] })")
        print(name, len(result["violations"]))
        pg.close()
    b.close()
```

Equivalent CLI alternative: `npx @axe-core/cli <url>` after serving the folder.

## 9. Limitations

- axe-core automates many WCAG checks but not every criterion (e.g., screen-reader announcement quality, full focus-order semantics, content accuracy). The manual checklist in §6 covers the remaining structural/keyboard/visual items; no commercial screen reader (NVDA/VoiceOver/JAWS) was run.
- The Google Fonts stylesheet is external; if offline, the site falls back to system sans-serif fonts with no loss of layout or accessibility.
- Product names, prices, ratings and reviews are fictional sample content for the assignment; oral-care text is general education and does not replace professional dental advice.
- Screenshots were captured for internal verification and are not shipped as deliverables.

## 10. Final deliverable inventory

```
darlie-botanical-fresh-site/
├── index.html
├── products.html
├── product-fresh-mint.html
├── product-overnight-repair.html
├── product-sea-salt-whitening.html
├── product-sensitive-gum.html
├── care-guide.html
├── about.html
├── ACCESSIBILITY_REPORT.md        # this report
├── css/
│   └── styles.css                 # single external stylesheet
└── assets/
    ├── icons/  (9 referenced SVG icons)
    └── images/  (8 SVG illustrations)
```

Backup (not modified): `darlie-botanical-fresh-site_backup_ecommerce/` — original e-commerce version with `js/`, `index.html`, `product.html`, `shop.html` and all assets.
