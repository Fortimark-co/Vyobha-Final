# Self-hosted fonts

Drop the following `.woff2` files in this directory. Filenames must match
exactly — they are referenced by `@font-face` rules in `src/app/globals.css`.

| File | Family mapped to |
|---|---|
| `cormorant-garamond-400.woff2` | Cormorant Garamond — Regular |
| `cormorant-garamond-500.woff2` | Cormorant Garamond — Medium |
| `cormorant-garamond-400-italic.woff2` | Cormorant Garamond — Italic |
| `space-grotesk-400.woff2` | Inter (filename is Space Grotesk but mapped as Inter) |

Until these files exist the browser falls back to the next family in each
CSS stack — the layout still renders, just without brand typography.

JetBrains Mono, Italianno, and Petit Formal Script are loaded from Google
Fonts via `<link>` in `src/app/layout.tsx` — no files needed here.
