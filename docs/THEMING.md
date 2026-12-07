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
| `--fs-0`, `--ratio` and the steps `--fs--2` … `--fs-6` | the type scale: every font size is one of these |
| `--measure` | the longest body line (31em Latin, 38em CJK) |
| `--field-<id>`, `--field-<id>-tint` | the accent and its pale background for each field (top level of the taxonomy) |
| `--acc`, `--tint` | set per page from the term’s field; components use these |

Colours use `light-dark(light, dark)`, so each token carries both modes. Text colours must stay ≥ 4.5:1 against `--bg` and against their tint, in both modes; `--on-acc` must be ≥ 4.5:1 against every accent. Canvas-based figures can’t read `light-dark()` directly; they read the computed colour of hidden `.probe` elements, so they follow the theme automatically.

## House rule: no italics

`global.css` forces every element upright (`font-style: normal`) and draws `<em>` as semibold ink on a highlighter mark in the accent colour (accent text and underlines are kept for links). A theme may restyle emphasis with weight, colour, underline or background, but must not bring italics back; `scripts/check-no-italics.mjs` runs before every build.

## Adding a field

Fields are fixed, so this is rare. Add it to `src/data/taxonomy.ts`, then add `--field-<id>` and `--field-<id>-tint` to every theme file. Disciplines and topics need no colour.
