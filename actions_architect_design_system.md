---
name: "Actions Architect"
description: "Editorial, flat-surface design system for Actions Architect using Instrument Serif, IBM Plex Sans, IBM Plex Mono, warm neutral surfaces, and a muted bronze accent."
---

## Overview

Actions Architect is a calm, editorial, single-page workspace for documenting action plans with the Architect assistant. Every surface is flat and solid, built strictly from typography, 1px solid borders, and restrained spacing. There are no gradients, no glassmorphism, no decorative illustrations, no emoji, and no color transitions.

## Colors

The palette pairs warm paper-like neutrals (`#F7F6F3` canvas, `#FFFFFF` surface) with dark ink text (`#1A1814`) and a muted light-brown accent (`#B8956A`) reserved for action buttons, focus rings, checkboxes, and milestone badges. Action buttons always use `text-primary` (`#1A1814`) on `accent-base` (`#B8956A`)—never white text on accent, and accent is never used as a text color or large background surface.

```yaml
colors:
  bg-canvas: "#F7F6F3"
  bg-surface: "#FFFFFF"
  bg-subtle: "#F2F0EC"
  bg-muted: "#EAE7E2"
  border-subtle: "#E5E2DC"
  border-default: "#D4D0C8"
  text-primary: "#1A1814"
  text-secondary: "#5C5851"
  text-tertiary: "#8C877E"
  text-disabled: "#B8B3A9"
  accent-base: "#B8956A"
  accent-hover: "#A6825A"
  accent-active: "#8F6D48"
  accent-subtle: "#F3EBDD"
  danger-text: "#8A3A2E"
  danger-border: "#C7A69E"
```

## Typography

Three Google Fonts only: **Instrument Serif** (400) for the wordmark and display headings, **IBM Plex Sans** (400, 500, 600) for all body copy, labels, and UI controls, and **IBM Plex Mono** (600) for numeric statistics only. Icons are strictly limited to inline Lucide SVGs (`Plus`, `X`, `Check`, `Pencil`, `Trash2`, `Send`, `ChevronDown`).

Icons: lucide-react

```yaml
typography:
  wordmark:
    fontFamily: "Instrument Serif"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.2
  display:
    fontFamily: "Instrument Serif"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.2
  drawer-title:
    fontFamily: "Instrument Serif"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.2
  plan-title:
    fontFamily: "IBM Plex Sans"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 1.3
  modal-title:
    fontFamily: "IBM Plex Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.4
  section-header:
    fontFamily: "IBM Plex Sans"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.4
  body:
    fontFamily: "IBM Plex Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  body-medium:
    fontFamily: "IBM Plex Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
  body-sm:
    fontFamily: "IBM Plex Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  body-sm-medium:
    fontFamily: "IBM Plex Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
  label:
    fontFamily: "IBM Plex Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.06em
  caption:
    fontFamily: "IBM Plex Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  stat-big:
    fontFamily: "IBM Plex Mono"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 1.1
  stat-medium:
    fontFamily: "IBM Plex Mono"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.2
  stat-small:
    fontFamily: "IBM Plex Mono"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 1.4
```

## Layout & Spacing

Max content width is 1200px, centered with 32px horizontal padding (16px in header below 640px). Only the exact spacing steps `4, 8, 12, 16, 20, 24, 32, 40, 48, 64` are permitted.

```yaml
spacing:
  s-4: 4px
  s-8: 8px
  s-12: 12px
  s-16: 16px
  s-20: 20px
  s-24: 24px
  s-32: 32px
  s-40: 40px
  s-48: 48px
  s-64: 64px
```

## Elevation & Depth

Hierarchy relies on 1px solid borders (`#E5E2DC` and `#D4D0C8`) and flat tonal steps (`#F7F6F3`, `#FFFFFF`, `#F2F0EC`, `#EAE7E2`). Shadows are neutral dark, minimal, and low-opacity (`shadow-sm: 0 1px 2px rgba(26, 24, 20, 0.06)` and `shadow-md: 0 2px 8px rgba(26, 24, 20, 0.08)`). The only inset shadow permitted is `inset 2px 0 0 #B8956A` on the focused plan row.

## Shapes

Sharp, restrained corners with a strict maximum radius of 8px and no pill shapes (`999px` is forbidden).

```yaml
rounded:
  none: 0px
  control: 2px
  card: 4px
  modal: 6px
  max: 8px
```

## Motion & Micro-interaction

Color transitions are forbidden across all elements—hover and active state color changes switch instantaneously. Only two animations are permitted: `opacity 120ms ease-out` for the drawer backdrop and `transform 200ms ease-out` for the drawer slide. Interactive focus uses `outline: 1px solid #1A1814; outline-offset: 2px` on `:focus-visible`.

```yaml
motion:
  drawer-backdrop:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  drawer-slide:
    duration: 200ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

Copy is direct, plain-spoken, and free of marketing hype or emoji. Feedback is always inline rather than corner toasts.
