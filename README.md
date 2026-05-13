# Плиточник — Design System

## Company Overview

A professional tile installation and grouting service run by an experienced Russian master craftsman with 6+ years of experience. The business offers:

- **Tile Installation** — any complexity: backsplashes (фартуки), bathrooms/wet rooms (санузлы), shower trays (душевые поддоны), balconies, 45° miter cuts (запил под 45)
- **Surface Preparation** — demolition of old tile, surface leveling and priming
- **Grouting** — cement and epoxy grout work, seam restoration, flush grouting (в одну плоскость), smooth flawless seams
- **Epoxy Residue Removal** — professional cleaning of fresh (12–24h) and hardened (>24h) epoxy from any tile type, mosaic, and coatings — without scratching or chemical damage

**Target audience:** Homeowners and renovation contractors in Russia seeking reliable, high-quality tile work.

**Sources:** No external assets were provided. This design system was built from the company description text alone.

---

## CONTENT FUNDAMENTALS

### Voice & Tone
- **Direct and confident** — "Гарантирую видимый результат" (I guarantee a visible result). First-person singular (я/мастер).
- **Expert authority** — mentions specific materials (эпоксидная затирка), timeframes (12–24 часа), techniques (в одну плоскость, без углубления)
- **Quality-first language** — "максимально качественно и дорого", "чисто и без разводов", "без царапин и химических повреждений"
- **Problem-aware** — acknowledges customer pain points directly ("Многие сталкиваются с проблемой...")
- **No fluff** — concise, factual service descriptions without marketing clichés

### Casing & Language
- Russian language primary
- Sentence case for headings (not title case)
- No emoji in professional copy
- Numbers used precisely ("более 6 лет", "12–24 часа")
- Em dash (—) used frequently as a stylistic separator

### Example Phrases
- "Укладка плитки любой сложности"
- "Качество и надёжность работы гарантирую"
- "Чисто и без разводов"
- "Результат выглядит максимально качественно и дорого"
- "Работаю аккуратно, с использованием безопасных средств"

---

## VISUAL FOUNDATIONS

### Design Concept
**"The Grid"** — Tile work is inherently geometric: grids, precise lines, repeating modules. The brand identity draws from this: structured layouts, clean orthogonal geometry, subtle grid motifs. Warmth comes from earthy stone tones rather than decorative elements.

### Color System
See `colors_and_type.css` for full token definitions.
- **Background:** Warm off-whites (#FAFAF8, #F5F1EB) — like clean ceramic
- **Foreground:** Deep charcoal (#1C1410) — warm black, not cold
- **Neutrals:** Stone scale from warm cream through warm gray-brown
- **Accent:** Terracotta (#C4622D) — the color of unglazed tile, fired clay
- **Secondary accent:** Warm amber (#E8A87C) for hover/highlight

### Typography
See `colors_and_type.css` for CSS vars.
- **Display:** Cormorant Garamond — elegant, authoritative serif. Used for hero headings and large callouts. Suggests craftsmanship, heritage, precision.
- **Body:** DM Sans — clean, modern, highly legible at small sizes. Friendly but professional.
- **Mono:** JetBrains Mono — used sparingly for technical specs/measurements

### Spacing
- Base unit: 8px
- Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- Generous whitespace — clean, uncluttered layouts

### Backgrounds
- Solid warm off-white for primary surfaces
- Subtle CSS grid/tile pattern (1px lines) as a decorative background motif
- Deep charcoal (#1C1410) for hero/dark sections
- No photographic backgrounds unless real project photos are available

### Animation & Motion
- Minimal — this is a craft/service brand, not a tech product
- Subtle fade-in on scroll (opacity + translateY, 0.4s ease-out)
- Hover: slight color shift, no scale transforms
- No bounces or spring physics

### Hover & Press States
- Hover: accent color shift on links/buttons, underline on text links
- Press: slightly darker shade of accent
- No scale effects; no opacity flicker

### Borders & Radius
- Corner radius: 2px (sharp, precise — reflects tile edges)
- Cards: 1px border in stone-200 (#E3DDD5), minimal shadow
- Buttons: sharp rectangle (0px radius) or 2px max

### Cards
- White or stone-50 background
- 1px border: stone-200
- Shadow: 0 1px 3px rgba(0,0,0,0.06) — very subtle
- Padding: 24px

### Icons
See ICONOGRAPHY section below.

### Imagery Color Vibe
- Warm, natural light — not cold/blue
- High contrast, showing tile detail
- Real-world project photos preferred (not stock)

---

## ICONOGRAPHY

No icon font or SVG set was provided. Recommended approach:

- **Icon system:** Use [Lucide Icons](https://lucide.dev/) from CDN — clean, stroke-based, 1.5px weight, rounded ends. Matches the brand's clean precision aesthetic.
- **Usage:** Icons are always 20–24px, stroke weight 1.5px, color matches surrounding text
- **No emoji** in UI; use icons for functional elements only
- **No decorative icons** — only functional (nav, feature list checkmarks, contact)
- CDN: `https://unpkg.com/lucide@latest/dist/umd/lucide.min.js`

---

## AVAILABLE FILES

| Path | Description |
|------|-------------|
| `README.md` | This file — full brand guidelines |
| `colors_and_type.css` | All CSS custom properties (colors, type, spacing, shadows) |
| `assets/` | Brand assets (logo placeholder, patterns) |
| `preview/` | Design system preview cards (registered in Design System tab) |
| `ui_kits/website/` | Website UI kit — landing page components |
| `SKILL.md` | Agent skill definition |

---

## UI Kits

| Kit | Path | Description |
|-----|------|-------------|
| Website | `ui_kits/website/index.html` | Landing page — hero, services, about, contact |
