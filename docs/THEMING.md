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
| `--radius-s`, `--radius-m`, `--radius-l`, `--shadow` | shapes in the demos (pictures stay square and flat) |
| `--fs-0`, `--ratio` and the steps `--fs--2` … `--fs-8` | the type scale: every font size is one of these |
| `--measure` | the longest body line (31em Latin, 38em CJK) |
| `--field-<id>`, `--field-<id>-tint` | the accent and its pale background for each field (top level of the taxonomy) |
| `--pic-<discipline>`, `--mark-<discipline>` | the ground of that discipline’s pictures and the one strong colour on it |
| `--pic-ink`, `--pic-paper`, `--pic-shade` | the black, white and shadow every picture is drawn in |
| `--acc`, `--tint` | set per page from the term’s field; components use these |

Colours use `light-dark(light, dark)`, so each token carries both modes, written as two `#rrggbb` values so the build can measure them. Text colours must stay ≥ 4.5:1 against `--bg` and against their tint, in both modes; `--on-acc` must be ≥ 4.5:1 against every accent. Canvas-based figures can’t read `light-dark()` directly; they read the computed colour of hidden `.probe` elements, so they follow the theme automatically.

## House rule: quiet layers are just noticeable

The pale layers (`--soft`, `--hair`, `--sky`, the field tints) are set by how far they sit from the page, measured in ΔE*ab, where about 2.3 is one just-noticeable difference (JND; see the just-noticeable-difference entry). Below one JND a layer is invisible; far above it, every panel and chip turns into a box.

- Each layer is at least one JND from what it sits on: `--soft` and `--hair` from `--bg`, `--hair` from `--soft`, each tint from `--bg` and from `--soft`.
- A layer is as strong in dark mode as in light, within one JND. Do not copy light-mode values or percentages across: the same step is bigger on a dark page (Weber’s law), so set the dark value by measuring it.
- Every field’s tint plays the same part, so all tints, in both modes, sit within one JND of each other. The default theme uses ≈ 3 for `--soft`, ≈ 8 for `--hair` and `--sky`, ≈ 7 for the tints; each tint keeps its hand-picked hue and is moved toward or away from `--bg` until it lands there.
- Hover states change by at least one JND. Use an explicit colour, not `filter: brightness()`: a 5% change on a dark colour is under one JND.

`scripts/check-contrast.mjs` runs before every build and checks all of this, plus the text contrast above. `npm run check:contrast` prints every value.

## Pictures

The home page is a wall of pictures, one for each term. The page around them stays white (or near-black) so that the only strong colour comes from the pictures. Each discipline has one flat ground, `--pic-<discipline>`, so neighbours on the wall read as a group; the same ground fills the top of the term’s own page. Pictures look the same in light and dark mode, so these tokens are single `#rrggbb` values.

The drawings are in `src/data/pictures.ts`: 100 × 100 SVG shapes, flat, no outlines around everything, no gradients, drawn only in `--pic-ink`, `--pic-paper`, `--pic-shade` and `--mark`. Draw what the word names, in one idea that still reads at 90 pixels.

`--pic-ink` must stay ≥ 4.5:1 on every ground, because term titles are set on it. `scripts/check-pictures.mjs` fails the build when a term has no picture or a discipline has no ground.

## House rule: no italics

`global.css` forces every element upright (`font-style: normal`) and draws `<em>` as semibold ink on a highlighter mark in the accent colour (accent text and underlines are kept for links). A theme may restyle emphasis with weight, colour, underline or background, but must not bring italics back; `scripts/check-no-italics.mjs` runs before every build.

## Adding a field or discipline

Fields are fixed, so this is rare. Add it to `src/data/taxonomy.ts`, then add `--field-<id>` and `--field-<id>-tint` to every theme file. A new discipline needs `--pic-<id>` and `--mark-<id>` there. Topics need no colour.
