---
name: "Pusula Tente Mobil"
description: "Quiet, warm, tactile mobile management app for Pusula Tente, an awning workshop in Antalya."
---

## Overview

Pusula Tente Mobil is the single-owner mobile management app for an awning and shade workshop in Antalya. The interface is calm, warm, and physical—designed like a well-kept workshop ledger on linen paper rather than a cold SaaS dashboard. Every surface uses warm sand and ivory tones, deep maritime ink for typography, and restrained brass reserved strictly for status signals and the active navigation tab.

The app is strictly mobile-first (`390×844`), Turkish-language throughout, with generous `56px` minimum tap targets, rounded `16px` cards, and sans-serif typography only.

## Colors

The palette preserves the exact workshop materials: warm linen ground (`#f3eee6`), ivory card surfaces (`#faf7f2`), deep ink (`#142033`), muted slate ink (`#3d4b5e`), and aged brass (`#8a5a32`) used exclusively for status indicators, the active tab, and the missing-item alert outline.

```yaml
colors:
  primary: "#142033"
  on-primary: "#faf7f2"
  brass: "#8a5a32"
  on-brass: "#faf7f2"
  brass-tint: "#f5ebe0"
  on-brass-tint: "#673d17"
  surface: "#f3eee6"
  on-surface: "#142033"
  surface-card: "#faf7f2"
  on-surface-card: "#142033"
  surface-well: "#ebe4d8"
  on-surface-well: "#142033"
  on-surface-muted: "#3d4b5e"
  outline: "#d6cec1"
  outline-subtle: "#e5dfd4"
```

## Typography

Sans-serif only—no serif headlines. **Schibsted Grotesk** gives headings and card titles a sturdy, practical character with clean Turkish diacritics. **Recursive** (sans) handles body copy, labels, and form values with high legibility at small mobile sizes. **Spline Sans Mono** renders page paths such as `/hizmetler/mafsalli-tente`.

```yaml
typography:
  headline-lg:
    fontFamily: "Schibsted Grotesk"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Schibsted Grotesk"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.25px
  title-md:
    fontFamily: "Schibsted Grotesk"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Recursive"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Recursive"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Schibsted Grotesk"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Recursive"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

A single-column mobile layout (`390px` frame) with `16px` horizontal page padding and an `8px` base spacing rhythm. Interactive rows and cards maintain a `56px` minimum height for effortless one-handed thumb operation. Sticky bottom tab bars and sticky action footers leave matching bottom clearance on scrollable content.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  row-min: 56px
```

## Elevation & Depth

Tonal layering replaces heavy drop shadows. Cards (`#faf7f2`) sit directly on the warm linen background (`#f3eee6`) with a crisp `1px` subtle outline (`#e5dfd4`). Only floating action buttons and sticky bottom bars use a soft, warm ambient shadow. No glassmorphism or backdrop blur.

## Shapes

Every card, grouped iOS-style form section, and primary button uses a `16px` (`rounded-lg`) corner radius. Thumbnails, input wells, and nested elements step down to `12px` (`rounded-md`). Status pills and floating action buttons use `9999px` (`rounded-full`).

```yaml
rounded:
  sm: 8px
  md: 12px
  DEFAULT: 16px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactions feel immediate and physical. Tap states compress slightly or shift surface tone in `120ms`; sheets and pushed screens glide in over `240ms` with a decelerating curve. Nothing loops or bounces.

```yaml
motion:
  tap-feedback:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  screen-push:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Plain-spoken, workshop-direct Turkish. Sentence case on all headings, labels, and buttons (`Yeni sayfa`, `Siteyi aç`, `Kaydet`). Statuses are one word where possible (`Tamam`, `Eksik`, `Yayında`, `Öne çıkan`). No marketing jargon, no English UI labels, no exclamation marks. Numbers use tabular alignment.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **List** → `@components/list.html` — `list-single`, `list-two-line`, `list-leading-icon`, `list-trailing-action`, `list-interactive`, `list-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`

## Do's and Don'ts

- **Do** use `#f3eee6` as the page background and `#faf7f2` for all cards and grouped sections.
- **Do** reserve `#8a5a32` (brass) strictly for status indicators, the active bottom tab, floating add buttons, and the `Eksik` card outline on Özet.
- **Do** keep every tappable row at `56px` minimum height.
- **Don't** use serif fonts anywhere in the app.
- **Don't** include charts, login screens, purple hues, stock people photos, desktop sidebars, or top text-link navigation.
- **Don't** use `backdrop-blur` or glassmorphism.
