# Theming

The whole look of the site lives in one file of CSS custom properties: `src/styles/themes/default.css`. Components and pages never use a raw colour, font or radius; they only use these tokens. So a new theme is a new token file.

## Make a theme

1. Copy `src/styles/themes/default.css` to `src/styles/themes/<name>.css`.
2. Change the values. Keep every token name.
3. Point `src/styles/theme.css` at it:

   ```css
   @import "./themes/<name>.css";
   ```

4. If the theme uses other web fonts, update the font link in `src/layouts/Base.astro`.
5. `npm run dev` and check a few term pages in light and dark mode.

## Tokens

| Token | Used for |
|---|---|
| `--font-sans`, `--font-mono`, `--font-display` | text, code, headings |
| `--bg`, `--ink`, `--mute`, `--hair`, `--soft` | background, text, secondary text, borders, panels |
| `--good`, `--on-acc` | success state; text on an accent background |
| `--sky`, `--sand`, `--sand-deep`, `--critter` | scenery in the drawings |
| `--radius-s`, `--radius-m`, `--radius-l`, `--shadow` | shapes |
| `--domain-<id>`, `--domain-<id>-tint` | the accent and its pale background for each domain |
| `--acc`, `--tint` | set per page from the term’s domain; components use these |

Colours use `light-dark(light, dark)`, so each token carries both modes. Canvas-based figures can’t read `light-dark()` directly; they read the computed colour of hidden `.probe` elements, so they follow the theme automatically.

## Adding a domain

Add it to `src/data/domains.ts`, then add `--domain-<id>` and `--domain-<id>-tint` to every theme file.
