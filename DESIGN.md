---
name: Poste Padrão Rangel
description: Industrial utility-homologation plate design system — mobile-first, daytime-legible, zero-fluff engineering craft for Poste Padrão Rangel (Indaiatuba - SP).
colors:
  petrol: "#04445c"
  petrol-deep: "#022c3c"
  petrol-surface: "#06384b"
  petrol-tint: "#b8d3dd"
  yellow: "#f0d035"
  yellow-hover: "#f7dc52"
  yellow-ink: "#07222d"
  paper: "#f6f7f5"
  white: "#ffffff"
  ink: "#102028"
  ink-secondary: "#3b505a"
  rule-light: "#cad4d8"
  rule-dark: "rgba(246, 247, 245, 0.2)"
typography:
  display:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(2rem, 1.45rem + 2.6vw, 3.5rem)"
    fontWeight: 800
    lineHeight: 1.04
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.625rem, 1.25rem + 1.8vw, 2.5rem)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Archivo, system-ui, -apple-system, sans-serif"
    fontSize: "clamp(1.125rem, 1rem + 0.6vw, 1.375rem)"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Work Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.06em"
rounded:
  none: "0px"
  xs: "2px"
spacing:
  1: "0.25rem"
  2: "0.5rem"
  3: "0.75rem"
  4: "1rem"
  5: "1.5rem"
  6: "2rem"
  7: "3rem"
  8: "4.5rem"
components:
  button-primary:
    backgroundColor: "{colors.yellow}"
    textColor: "{colors.yellow-ink}"
    rounded: "{rounded.xs}"
    padding: "14px 20px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.yellow-hover}"
    textColor: "{colors.yellow-ink}"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.white}"
    rounded: "{rounded.xs}"
    padding: "14px 20px"
    height: "52px"
  button-outline-dark:
    backgroundColor: "transparent"
    textColor: "{colors.petrol}"
    rounded: "{rounded.xs}"
    padding: "14px 20px"
    height: "52px"
  button-dark:
    backgroundColor: "{colors.petrol-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.xs}"
    padding: "14px 20px"
    height: "52px"
---

# Design System: Poste Padrão Rangel

## Overview

**Creative North Star: "Placa de Homologação"**

Poste Padrão Rangel's visual system draws directly from Brazilian electrical utility homologation plates, technical specification sheets, and heavy-duty *caminhão munck* fleet graphics. It is built for homeowners, builders, and engineers reading on mobile phones in bright outdoor daylight at construction sites — prioritizing instant legibility, technical certainty, and a single unmistakable path to a WhatsApp quote.

The system rejects generic rounded SaaS cards, soft drop shadows, gradient text, eyebrow labels above headings, and decorative filler. Every surface alternates cleanly between enameled petrol-navy plates (`#04445C`) and crisp technical paper (`#F6F7F5` / `#FFFFFF`), structured by `1px` solid mechanical rules and punctuated by industrial safety yellow (`#F0D035`) reserved strictly for primary actions and active utility compliance states.

**Key Characteristics:**
- **Mobile-first CSS (`min-width` only):** Base styles target 320px–390px screens with zero horizontal overflow, scaling progressively at `640px`, `768px`, and `1024px`.
- **Flat, structural authority:** Depth comes from surface polarity and `1px` hairline borders, never soft box shadows.
- **Real photography, zero captions:** Authentic photos of Poste Rangel's crew, homologated poles, and Ford Cargo 1319 *caminhão munck* carry the visual proof.
- **Tactile mechanical controls:** `52px`-tall primary action bars (`44px+` minimum tap targets everywhere) with crisp hover shifts and themed focus rings.

## Colors

High-contrast industrial petrol-navy paired with safety yellow and neutral technical paper for glare-proof outdoor readability.

### Primary
- **Petrol Enamel** (`#04445c`): Primary brand surface for the header, hero plate, tradition/reviews band, and primary headings on light grounds.
- **Deep Petrol** (`#022c3c`): Utility metadata strip, homologation bar, photo framing ground, dark CTA button, and footer.
- **Petrol Surface** (`#06384b`): Elevated dark cells (verified client review grid, active homologation readout).
- **Petrol Tint** (`#b8d3dd`): Secondary body copy and metadata labels on dark petrol surfaces (tinted from petrol, never neutral gray).

### Secondary
- **Safety Yellow** (`#f0d035`): Primary conversion CTA buttons (WhatsApp quote), final CTA band, active homologation indicator, star ratings, and focus rings on dark grounds.
- **Safety Yellow Hover** (`#f7dc52`): Interactive hover state for primary yellow buttons.
- **Yellow Ink** (`#07222d`): High-contrast dark petrol text used on `#f0d035` surfaces (exceeds WCAG AAA contrast).

### Neutral
- **Technical Paper** (`#f6f7f5`): Default light page ground and secondary section plates.
- **Pure White** (`#ffffff`): High-contrast alternate light plate, brand logo stamp backing, and specification strips.
- **Industrial Ink** (`#102028`): Primary body text and contact values on light surfaces.
- **Secondary Ink** (`#3b505a`): Supporting body descriptions on light surfaces (≥ 7:1 contrast on `#f6f7f5`).
- **Light Hairline Rule** (`#cad4d8`): `1px` structural borders on light plates.
- **Dark Hairline Rule** (`rgba(246, 247, 245, 0.2)`): `1px` structural borders on dark petrol plates.

## Typography

Three-voice industrial stack loaded from Google Fonts with only the exact weights used (no bloated 100–900 italic bundles):

- **Display & Headings (`Archivo`, 700/800):** Rugged neo-grotesk with tight negative tracking (`-0.025em`) and `text-wrap: balance`. Fluid sizing via `clamp()` scales seamlessly from `32px` (`2rem`) on phones to `56px` (`3.5rem`) on desktop.
- **Body Copy (`Work Sans`, 400/500/600):** Clean, open-aperture sans at `16px` (`1rem`) base, `1.6` line-height, capped at `56ch–62ch` reading measure.
- **Technical Metadata (`JetBrains Mono`, 500/700):** Strictly reserved for real tabular/technical data — utility names (`CPFL`, `ELEKTRO`, `CERIM`, `CETRIL`), phone numbers (`(19) 99244-5615`), step indices (`01`–`03`), and location/fleet codes. Minimum size `12px` (`0.75rem`) with `font-variant-numeric: tabular-nums`.

## Layout

- **Container:** `.wrap` capped at `76rem` (`1216px`), centered with equal left/right gutters (`1.125rem` mobile → `1.5rem` at `640px` → `2rem` at `768px`).
- **Breakpoints (Mobile-First `min-width` only):**
  - Base: `320px–639px` (single column, full-width primary CTAs, 2×2 homologation grid, collapsible mobile menu drawer)
  - `640px`: Inline CTA pairs, 4-column homologation bar, 2-column review grid
  - `768px`: 3-column solution photography grid, 3-column guarantee strip, 3-column contact grid, horizontal footer
  - `1024px`: Inline desktop navigation, 2-column asymmetric hero plate (`1.1fr / 0.9fr`), 2-column *caminhão munck* fleet split, 3-column review grid
- **Section Pacing:** Alternating full-bleed plates (`petrol` → `paper` → `white` → `petrol` → `yellow` → `paper` → `petrol-deep`) separated by `1px` rules.

## Elevation & Depth

Flat structural layering. The system uses **zero drop shadows**. Hierarchy is communicated through surface polarity (`#04445c` vs `#f6f7f5` vs `#ffffff`), `1px` mechanical borders, and a `3px` inset bottom bar (`box-shadow: inset 0 -3px 0 #f0d035`) on active homologation cells.

## Shapes

Sharp industrial geometry:
- **`0px` radius (`--radius-none`):** All section plates, photo frames, specification grids, review cells, and contact grids.
- **`2px` radius (`--radius-xs`):** Interactive buttons, menu toggle, and the white brand logo plate.
- Never use pill buttons (`999px`) or heavily rounded (`12px–24px`) cards.

## Components

- **Utility Bar & Sticky Header:** Top `#022c3c` bar with location/fleet status and clickable `tel:` link; sticky `#04445c` header with white-backed logo plate, `44px+` mobile `MENU` toggle (Escape-closable), and inline desktop links.
- **Buttons:** Single unified `.btn` grammar (`min-height: 52px`, uppercase `Archivo` 800, crisp inline SVG arrow that shifts `3px` right on hover, `1px` press on active). Variants: `.btn-primary` (yellow), `.btn-outline-light`, `.btn-outline-dark`, `.btn-dark`.
- **Interactive Homologation Bar:** 4-cell button strip (`CPFL`, `Elektro`, `Cerim`, `Cetril`) with `aria-pressed` state and `aria-live="polite"` compliance readout bar.
- **Photo Frames:** `1px` bordered `4:5` (solutions) and `4:3` (hero) frames with subtle `1.025` image zoom on hover; zero captions below images.
- **Review Grid:** Hairline-divided dark petrol cells (`blockquote` + `cite` + 5 inline SVG stars) replacing PNG review screenshots.

## Do's and Don'ts

- **Do** write all new CSS mobile-first using `min-width` media queries only.
- **Do** keep every interactive tap target at `44px` minimum height and every functional text label at `12px` (`0.75rem`) or larger.
- **Do** use consistent `2px`-stroke inline SVGs for all UI icons.
- **Do** theme browser surfaces (`::selection`, `:focus-visible`, `scrollbar-color`).
- **Don't** add eyebrow/kicker labels above headings.
- **Don't** add captions below photographs or duplicate text already composited into product images.
- **Don't** use soft drop shadows, gradient text, violet/purple accents, or nested rounded cards.
- **Don't** invent testimonials, pricing tables, or utility claims not present in `PRODUCT.md`.
