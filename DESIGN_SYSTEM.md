# NAMI Design System

## Direction
Cute Retro Arcade × 8-bit Pixel Art × Modern Personal Website. Pixel graphics provide character while body text stays readable.

## Colors
- Cream `#fff8e9` and paper `#fffdf5` for backgrounds
- Ink `#33263f` and muted text `#685b71`
- Lavender `#dfd0f4`, pink `#f8c8d9`, butter `#ffe5a0`, mint `#cce8d9`
- Border and shadow `#493654`

## Typography
Use a modern system sans-serif for body text. Use monospace for game labels and custom pixel glyphs for the NAMI wordmark in the profile panel.

## Components
- Profile console includes a title bar, original pixel avatar, and profile status bar.
- Menu tiles use square borders, offset shadows and pressed states.
- Content panels share the same border and shadow treatment.
- Project cards display only entries supplied in `lib/content.ts`.

## Responsive and accessibility
The menu changes from four columns to two on small screens. The profile panel stacks vertically. Keyboard focus remains visible and reduced-motion preferences are respected. Decorative graphics are hidden from assistive technology.

