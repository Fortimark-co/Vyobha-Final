# Vyobha Aerospace — Site Conventions

This file is the binding brand spec for the entire site. Every page —
existing, new, or pasted in from elsewhere — must conform to it. No
exceptions, no per-page deviations.

## Typography

Tokens live in `src/app/globals.css` (CSS variables) and are exposed
through Tailwind in `tailwind.config.ts`.

| Role | Family | Token | Tailwind | Source |
|---|---|---|---|---|
| Display / headlines | Cormorant Garamond | `--font-display` | `font-display` | self-hosted, `public/fonts/` |
| Body | Inter | `--font-sans` | `font-sans` | self-hosted (file is `space-grotesk-400.woff2`, mapped as Inter) |
| Mono / eyebrows | JetBrains Mono | `--font-mono` | `font-mono` | Google Fonts `<link>` in `app/layout.tsx` |
| Script accent (italic) | Italianno | `--font-script` | `font-script` | Google Fonts `<link>` |
| Handwritten signature | Petit Formal Script | `--font-signature` | `font-signature` | Google Fonts `<link>` |

`h1–h4` and `.display` default to Cormorant Garamond. Mono eyebrows
use the `.eyebrow` utility class for consistent tracking.

## Color palette

| Token | Hex | Use |
|---|---|---|
| `--color-paper` | `#ffffff` | Primary light background; paper-letter ink-on-this |
| `--color-cream` | `#e8ddcf` | Marquee, Quiet, Network, Team backgrounds |
| `--color-sand` | `#efe6d9` | Lighter cream variant (fallback) |
| `--color-bone` | `#ddd0bc` | Deeper cream variant |
| `--color-ink` | `#2b1b17` | Espresso — Hero, Aircraft, Reserve, Footer bgs + body text on light |
| `--color-coal` | `#1f1310` | Darker espresso (fallback) |
| `--color-saddle` | `#5b4636` | Walnut/saddle accent — script italic, charts, dot trails, route arc |
| `--color-saddle-soft` | `#876d5a` | Lighter saddle for muted accent |
| `--color-stone` | `#786457` | Muted body text on light bg |
| `--color-mist` | `#b9a899` | Muted text on dark bg |

Tailwind exposes each as a class: `bg-paper`, `text-ink`, `text-saddle`,
`bg-cream`, `text-stone`, `text-mist`, etc. Use the named tokens — never
inline a hex.

## Rules for every page

1. **Use the tokens, not hardcoded hex or font names.** If a hex you need
   isn't in the palette, ask before adding it.
2. **Default backgrounds**: light sections → `bg-paper` or `bg-cream`;
   dark sections → `bg-ink`. Match the role list above.
3. **Default text colors**: on light → `text-ink` (body) / `text-stone`
   (muted); on dark → `text-cream` / `text-mist`.
4. **Saddle is for accents only** — script italic, chart bars, dot
   trails, marquee accent, route arc. Don't use it for body text.
5. **When pasting in code from elsewhere**, replace its colors and
   fonts with the tokens above before committing.

## Smooth-scroll & motion

- All pages mount inside `SmoothScrollProvider` (Lenis) — don't add a
  second smooth-scroll lib.
- Use `<ScrollSection>` for in-view reveals and `<Parallax>` for
  scroll-linked translation. Don't roll bespoke IntersectionObserver
  code per page.
- `prefers-reduced-motion` is honored globally; respect it in any new
  motion code.
