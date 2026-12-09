# Photography

Drop image files here named after the slot. The site picks them up automatically (no code changes);
a slot with no file shows a quiet tonal panel instead of a broken image.

Accepted: `.jpg` `.jpeg` `.webp` `.png` `.avif`. Aim for ~2000px on the long edge for `hero` and `cta`,
~1400px for the rest. Vite fingerprints and caches them.

| File name | Where it appears | Suggested shot |
|---|---|---|
| `hero` | Home hero (full-bleed, dark overlay on the left) | Pressed jackets and shirts on a rail, soft light, wide |
| `intro` | Home intro, portrait 4:5 | Hands smoothing a folded linen shirt |
| `dry-cleaning` | Services (portrait 4:5) | Cleaned suits/jackets in garment covers or on hangers |
| `alterations` | Services (portrait 4:5) | Tape measure and chalk on dark wool, or a hem being pinned |
| `shoe-repair` | Services (portrait 4:5) | Polished leather dress shoes, brushes, resoling |
| `garment-care` | Services (portrait 4:5) | Close-up of a pressed shirt collar and cuff |
| `specialty` | Services (portrait 4:5) | Delicate fabric in natural light |
| `fabric` | Home "why" section (16:10) | Macro of wool or cotton weave |
| `about` | About page (portrait 4:5) | Pressed garments on a rail |
| `cta` | Home closing section (full-bleed, dark overlay) | Garments in window light |

Use real photography (ideally of the actual shop) with one consistent look: warm, natural light, muted
greens/neutrals. Update the `alt` text in `src/data/services.js` and the section files if a photo's
content differs from the suggested shot.
