# Candidate terms: typography, visual design, UI colour, layout

Scope: things AI-generated UIs, slides, posters and documents get wrong visually, screened against the five-part admission test in AGENTS.md. Calibrated against notan, optical-alignment and concentric-radius. Existing entries that cover nearby ground: notan (contrast ratio, value structure), just-noticeable-difference (ΔE), optical-alignment (overshoot is already an alias), type-scale, measure, leading-trim, widows-and-orphans (text-wrap), tabular-figures, cumulative-layout-shift (font-swap shift).

Computed numbers marked "computed" come from /tmp/claude-0/s/788385000813/scratchpad/calc.py (scratch, not kept): sRGB → OKLab using the linear-sRGB coefficients from Ottosson's post, and WCAG 2 relative-luminance contrast. Those are reproducible derivations, not quoted figures.

## Overall ranking: which candidates pass?

### Takeaway
Four look strong enough to draft: font synthesis (faux bold / faux italic), perceptual lightness (OKLCH; the HSL lightness problem), scrim (text over images), and size-specific tracking / optical size. Three are maybes that probably work better as checks inside other entries or need more sourcing: halation (dark mode), typographer's quotes and primes, and CJK punctuation compression (标点挤压). Most of the other ideas fail one rule or another (list at the end).

### Cited Findings
- Community "AI slop" catalogues list colour and dark-mode tells but nothing on punctuation, letterspacing or text over images: the pixelslop catalogue "has no patterns for text over images, quotes/punctuation, or letter-spacing", but does list "Pure Black/White Backgrounds (Pattern 16): Backgrounds using literal #000000 or #ffffff", "Gray Text on Colored Backgrounds (Pattern 24): Using gray (#666, #999, etc.) for secondary text regardless of the background color", "Neon Accents on Dark (Pattern 22)" and "Purple-to-Blue Gradients (Pattern 5): from purple (#7c3aed range) to blue (#3b82f6 range)" — [pixelslop AI Slop Pattern Catalog](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)
- The same catalogue warns its tells are weak alone: severity 1 is "mild and common in legitimate designs"; "generic fonts or dark mode alone are not slop" — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)
- Search-result summaries (not opened individually) describe the "AI default purple gradient" `linear-gradient(135deg, #667eea 0%, #764ba2 100%)` and Tailwind indigo-500 as the cause of look-alike AI sites; one guide recommends building an OKLCH palette from a chosen brand hue — [dev.to, "Why every AI-built website looks the same: blame Tailwind's indigo-500"](https://dev.to/alanwest/why-every-ai-built-website-looks-the-same-blame-tailwinds-indigo-500-3h2p); [925studios, AI slop design tells](https://www.925studios.co/blog/ai-slop-design-tells); [Laith0003 ux-skill wiki, How to detect AI slop](https://github.com/Laith0003/ux-skill/wiki/How-to-detect-AI-slop-in-your-design) (UNVERIFIED: snippets only)

### Inferences
- The slop lists are mostly style tells (purple, Inter, glow), which AGENTS.md rejects as taste. The quality defects underneath them are: colour derived in a space whose lightness is meaningless (perceptual lightness), pure-white-on-pure-black (halation), and grey text that ignores its background (already notan). Use the lists only as rule-1 evidence.
- Nothing community-sourced was found for font synthesis, tracking or quotes in AI output; rule-1 evidence for those has to come from testing AI output directly (recommended before drafting: generate 5 landing pages and grep).

### Gaps
- No measured frequency for any tell in any source; all community evidence is anecdote or tooling heuristics.

## Candidate 1: font synthesis (faux bold, faux italic) — STRONG

Suggested Chinese: 字体合成（伪粗体 / 伪斜体）. Headword options: "faux bold" (practitioner word, A List Apart) or "font synthesis" (CSS name). Aliases: faux italic, fake bold, synthesized bold, font-synthesis. Classification: Design › Visual design › Typography.

### Takeaway
When a page asks for bold or italic and the matching font face was never loaded, the browser silently fakes it: bold is "a smeared version of regular glyphs", italic is "regular glyphs pushed over into a slant". It is a defect (not taste), it is invisible in code review, and an AI can test it mechanically.

### Cited Findings
- Mechanism: "So bold appears as a smeared version of regular glyphs, and italic appears as regular glyphs pushed over into a slant." Firefox smears heavily, Chrome barely, so bold can be hard to tell from normal; "None of these faux faces come close to what you can get from a real font." — [Alan Stearns, "Say No to Faux Bold", A List Apart](https://alistapart.com/article/say-no-to-faux-bold/)
- Cause on web-font sites: the web font has no bold or italic face, or `@font-face` rules are wrong (every face declared normal weight/style). Fix: declare a `@font-face` for every weight and style used — [A List Apart](https://alistapart.com/article/say-no-to-faux-bold/)
- Browsers synthesise by default: `font-synthesis` initial value is "weight style small-caps position"; `none` "Indicates that no bold, italic, or small-caps typeface may be synthesized by the browser." — [MDN, font-synthesis](https://developer.mozilla.org/en-US/docs/Web/CSS/font-synthesis)
- CJK angle: "Fonts used for Chinese, Japanese, Korean and other logographic scripts tend not to include these variants and synthesizing them might impede the legibility or change the meaning of the text." — [MDN, font-synthesis](https://developer.mozilla.org/en-US/docs/Web/CSS/font-synthesis)

### Inferences
- Likely AI failure modes (to confirm by testing): a Google Fonts link that loads `wght@400;600;700` but no `ital` axis while the Markdown body renders `<em>`; a display font with one face used on `<h1>` (UA default `font-weight: bold`); Chinese pages with `font-weight: 700` on a CJK web font subset loaded at 400 only.
- Check an AI can run: (a) collect every computed (family, weight, style) pair used by text; for each, `document.fonts.check()` / inspect loaded FontFace objects for a face whose weight range and style cover it; any uncovered pair whose weight ≥ 600 or style italic = fail. (b) Fault-injection check: screenshot, add `* { font-synthesis: none }`, screenshot again; any pixel difference in text = the page was relying on fake faces.
- Plain-words test: "make the headings bold" is exactly what produces the defect; "use real bold" means nothing to a non-specialist. The term names the hidden mechanism (the browser fakes a missing file), which passes rules 4 and 5.
- Room for sections: etymology (faux = fake, print-era "electronic bold" in DTP), easily confused (variable font weight axis; `font-weight` fallback to the nearest loaded weight, which is not synthesis), common mistakes (single-face display font; forgetting italic axis), in other fields (DTP "stroke to fake bold").

### Gaps
- The exact CSS Fonts rule for when synthesis triggers (e.g. requested weight ≥ 600 with only lighter faces) was not opened; verify in CSS Fonts Level 4 before citing.
- Article date not shown in the fetch (believed 2012); its statement that no browser implemented font-synthesis is outdated, MDN now documents it.
- No direct evidence yet that AI output triggers this; needs a test run.

## Candidate 2: perceptual lightness / perceptually uniform colour (OKLCH) — STRONG (check overlap with notan)

Suggested Chinese: 感知亮度（感知均匀色彩空间）. Headword candidates: "perceptual uniformity" or "perceptual lightness"; aliases OKLCH, Oklab, perceptually uniform colour space, HSL lightness. Classification is awkward: the term comes from colour science (CIE, Ottosson), used in UI colour. Per the taxonomy comment, "UI colour" belongs under Design › Visual design; flag for the coordinator.

### Takeaway
HSL "lightness" is not lightness: at hsl(… 100% 50%) yellow has OKLCH L 0.968 and blue 0.452 (computed), so palettes, hover states ("lighten 10%") and status colours generated by rotating hue in HSL land at wildly different real lightness and contrast. Deriving colours in OKLCH, where L tracks perceived lightness, makes the numbers predictable and checkable.

### Cited Findings
- "HSL lightness is not consistent across hue axes." "Different hues represent different "real" lightness values." "Hue changes (for instance, producing an error-like red color using a company's accent color) could also change lightness, thus making text unreadable." — [Evil Martians, "OKLCH in CSS: why we moved from RGB and HSL"](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- OKLCH "allows us to have predictable lightness values after color transformations"; "All backgrounds with L≥87% have good contrast with black text."; code comment: "a 20% lightness difference is not sufficient for good contrast and a11y"; changelog caveat: "Developers should use APCA to detect contrast. Just OKLCH is not enough." — [Evil Martians](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- Gradients: an OKLCH gradient "has no grayish area in the middle as default (sRGB) gradients" and "has not blue-to-purple shift as Lab"; "For gradients, there is no silver bullet" — [Evil Martians](https://evilmartians.com/chronicles/oklch-in-css-why-quit-rgb-hsl)
- Oklab motivation: HSV "Does not meet any of the requirements except having a D65 whitepoint"; for HSV-style gradients "there are clear differences in lightness for different hues"; "CIELAB, CIELUV and HSV all show hue shifts towards purple"; CIELAB's "Largest issue is their inability to predict hue. In particular blue hues are predicted badly." Conversion: linear sRGB → LMS (first row 0.4122214708, 0.5363325363, 0.0514459929) → cube root → L = 0.2104542553 l′ + 0.7936177850 m′ − 0.0040720468 s′ — [Björn Ottosson, "A perceptual color space for image processing"](https://bottosson.github.io/posts/oklab/)
- Computed with Ottosson's conversion and WCAG 2 luminance (computed, not quoted): hsl(h 100% 50%) gives OKLCH L = red 0.628, yellow 0.968, green 0.866, cyan 0.905, blue 0.452, magenta 0.702; contrast against white = red 4.00, yellow 1.07, green 1.37, cyan 1.25, blue 8.59, magenta 3.14. Same HSL "L = 50%", contrast against white ranging 1.07–8.59.

### Inferences
- AI failure: generated design tokens are typically HSL/hex ramps or Tailwind defaults; "make a red error colour to match the brand" in HSL keeps S and L, so the error text fails contrast while the brand text passed. sRGB gradients between complementary hues go grey in the middle (the slop purple-to-blue gradient is a mild case).
- Checks an AI can run: (1) convert every palette step to OKLCH; the same step (e.g. "500") across hues should have L within a fixed tolerance (proposed ±0.03; tolerance not sourced, set by the entry author); (2) for each hover/active state, ΔL in OKLCH within the intended step; (3) gradients: sample 11 points, no midpoint chroma dip below both endpoints (or interpolate `in oklch`); (4) contrast still verified with WCAG/APCA, per Evil Martians' caveat.
- Plain-words test: "make the colours consistent / the same brightness" gets an AI to tweak HSL L by eye; the term changes the tool (a colour space where the number means what it says) and gives a number to check. Passes rules 4 and 5 (the hidden mechanism: HSL L is a geometric property of RGB cubes, not perception).
- Overlap: notan checks the finished value structure (greyscale test); JND covers ΔE thresholds. This entry is about generation (ramps, states, gradients). Keep "Helmholtz–Kohlrausch effect" (saturated colours look brighter than their luminance) and "Bezold–Brücke shift" as easily-confused cards, not entries.

### Gaps
- No source opened gives a published tolerance for "same lightness step" across hues; the ±0.03 is a proposal.
- APCA thresholds not opened; do not cite APCA numbers without opening the APCA docs.
- CSS Color 4 spec (oklch(), `in oklch` interpolation) not opened in this session.

## Candidate 3: scrim (text protection over images) — STRONG (pending one more source)

Suggested Chinese: 文字保护遮罩（scrim，渐变压暗层）. Aliases: text protection, gradient overlay, image overlay. Classification: Design › Visual design. Etymology: from theatre and film lighting, where a scrim is a gauze or mesh cloth that softens light; Material Design adopted the word for semi-transparent layers (etymology UNVERIFIED in this session; source needed).

### Takeaway
AI hero sections put white headlines straight on photos (or under a uniform dark tint that kills the photo). The practitioner tool is a scrim: a gradient darkening only where the text sits, and the hidden mechanism is that contrast must be measured against the worst pixel behind the glyphs, at every crop, not against the image's average.

### Cited Findings
- Definition: a scrim "uses a semi-transparent, lightweight, and semi-opaque gradient layer that helps text appear more readable"; Material describes scrims as "temporary treatments that can be applied to Material surfaces"; overlays are "colored layers such as overlay light, overlay dark, dark gradients, or colored overlays." Thresholds cited: 4.5:1, and "3:1 for large text (text bigger than 18 pt normal, or text bigger than 14 pt bold)". Advice: use copy space, "an area of an image that is less busy". — [Smashing Magazine, "Designing Accessible Text Over Images" Part 1 (2023)](https://smashingmagazine.com/2023/08/designing-accessible-text-over-images-part1)
- Worst-case pixels: a W3C ACT rule note says that when some pixels have sufficient contrast and others do not, legibility should be considered; a WAI-IG reply notes tools that compute the lowest contrast if the text could sit anywhere on the gradient — [W3C ACT rule, Text has enhanced contrast](https://www.w3.org/WAI/standards-guidelines/act/rules/09o5cg); [w3c-wai-ig list, 2021](https://lists.w3.org/Archives/Public/w3c-wai-ig/2021AprJun/0252.html) (search snippets only, NOT opened)
- NN/g reports a semi-opaque black box behind text still failed for one site — [NN/g, Text over images](https://www.nngroup.com/articles/text-over-images/) (snippet only, NOT opened)

### Inferences
- Check an AI can run: render at 3 widths (e.g. 375, 768, 1440 px); hide the text, screenshot the region under each glyph box; compute WCAG contrast between text colour and the lightest (for light text) background pixel; pass if ≥ 4.5:1 (≥ 3:1 for large text) at every width. Fault injection: swap the photo for a bright one (e.g. snow scene) and the text must still pass, which catches scrims that depend on a dark stock photo.
- Hidden mechanism: average contrast lies; `object-fit: cover` crops differently per viewport so text moves onto sky; a uniform 50% overlay passes but dulls the image, whereas a gradient anchored to the text edge passes with less damage.
- Plain-words test: "make the text readable over the photo" tends to produce `bg-black/50` over the whole image or a text-shadow. The term plus the worst-pixel check beats it.
- Overlap risk with notan's contrast row is moderate; the distinct part is "worst pixel over a variable image, across crops".

### Gaps
- Material's own scrim page (m2/m3) not opened (JS-rendered); no opacity numbers found from an opened source.
- Etymology not verified from a source.

## Candidate 4: size-specific tracking / optical size — MAYBE-STRONG

Suggested Chinese: 随字号调字距（光学尺寸 optical size）. Headword choice: "optical size" (type-design term, OpenType `opsz` axis, CSS `font-optical-sizing`) with aliases tracking, letterspacing, dynamic metrics, size-specific tracking. Classification: Design › Visual design › Typography.

### Takeaway
Type spacing is drawn for one size; scaled up, it looks loose, scaled down it looks cramped, and capitals set together look too tight. The numbers: add 5–12% letterspacing to all caps and small caps (Butterick); Inter's published tracking curve goes from about +0.005 em at 11 px to −0.022 em at 48 px and above.

### Cited Findings
- "always add 5–12% extra letterspacing to text in all caps or small caps." "Lowercase letters don't ordinarily need letterspacing", though "typographers will often add letterspacing to lowercase text smaller than 9 point"; capitals set together look "too tight"; large text such as headlines often has letterspacing removed — [Butterick, Practical Typography, Letterspacing](https://practicaltypography.com/letterspacing.html)
- Inter dynamic metrics: "tracking = a + b × e(c × z)" with "a = -0.0223", "b = 0.185", "c = -0.1745", "z = font size" — [rsms, Inter v3 Dynamic Metrics (archived)](https://d.rsms.me/inter-website/v3/dynmetrics/)
- Computed from that formula (em): 11 px +0.0048; 12 px +0.0005; 14 px −0.0062; 16 px −0.0110; 20 px −0.0167; 24 px −0.0195; 32 px −0.0216; 48 px and up −0.0223 (≈ −1.1 px at 48 px, −1.4 px at 64 px). Note: the page's own example shows tracking 0.0 at size 15, while the formula gives −0.0088 em; the unit or the example may differ. Flag before citing.

### Inferences
- AI failure (partly by default): Tailwind output often applies `tracking-tight` to headings, which is right at 48 px and wrong when the same class lands on 14 px text; uppercase buttons and table headers often get no letterspacing; Inter is the default AI font (slop lists), so Inter's own curve is directly applicable. Rule 1 is weaker than for candidates 1–3 because AI gets the display case right some of the time.
- Check an AI can run: for every text node, compute letter-spacing / font-size; uppercase text (text-transform or all-caps string) must be within +0.05 to +0.12 em; for Inter, each size within ±0.005 em of the formula; lowercase body (≤ 18 px) must not be negative beyond the formula.
- Plain-words test: a non-specialist says "the big heading looks spread out" and gets a one-off fix; the term gives a rule per size and catches the caps case they would never mention.
- Easily confused: kerning (pairs) vs tracking (whole run); optical size axis vs font-size; leading-trim (vertical).

### Gaps
- Apple's SF tracking table (HIG) and Google Fonts' opsz guidance not opened; would give a second source.
- No opened source quantifies how often AI output gets caps tracking wrong.

## Candidate 5: halation (pure white on pure black) — MAYBE

Suggested Chinese: 光晕（光渗，halation）. Classification: Design › Visual design (dark theme); borrowed from photography (halation = light spreading around bright areas on film; etymology not verified in this session).

### Takeaway
Dark themes made of #000 and #fff make text appear to bleed or blur; Material's dark theme uses a #121212 surface and 87% / 60% / 38% white for text emphasis. The defect is real and AI-common (pure-black backgrounds and neon accents are on the slop lists), but the check lacks a sourced upper bound, so rule 2 is weak.

### Cited Findings
- "pure #FFFFFF text against a dark background can harm legibility since the light from that text appears to bleed or blur against the dark background." "In Material dark themes, the bottom-most layer of the interface is typically a dark gray with the hex value #121212." "High-emphasis text has an opacity of 87%," "medium emphasis text is applied at 60%," "disabled text uses an opacity of 38%." "More saturated colors tend to visually "vibrate" against darker backgrounds, making them harder to read." — [Google Codelabs, Design a dark theme with Material and Figma](https://codelabs.developers.google.com/codelabs/design-material-darktheme/index.html)
- AI tells: "Pure Black/White Backgrounds (Pattern 16)"; "Neon Accents on Dark (Pattern 22): Bright, saturated accent colors (often green, pink, or yellow) against near-black backgrounds." — [pixelslop](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)
- Computed (WCAG 2): white on #000 = 21:1; on #121212, white 100% = 18.73:1, 87% (#e0e0e0) = 14.19:1, 60% (#a0a0a0) = 7.16:1, 38% (#6c6c6c) = 3.57:1.
- Material m2 guidance reportedly states "at least 15.8:1" between dark surfaces and white text — [Material Design, Dark theme (m2)](https://m2.material.io/design/color/dark-theme) (search snippet; page did not render. My computation gives 18.73:1 for #121212, so 15.8:1 probably refers to the highest-elevation surface; UNVERIFIED)

### Inferences
- Check: dark theme background is not #000 (or L > 0 in OKLCH), body text is not #fff, body text contrast between about 7:1 and 15:1 (lower bound WCAG AAA; upper bound from Material's 87% ≈ 14:1, not a published limit), accent colours on dark lowered in chroma. Only the "not pure" checks are clean pass/fail.
- Rule 4 borderline: "don't use pure black" is a checklist item many designers already say. The hidden mechanism (astigmatism-related blur, vibration of saturated colour on dark) has no opened vision-science source.
- Recommendation: either fold into notan or perceptual lightness as a "dark mode" check, or find a vision-science source on halation and astigmatism before drafting.

### Gaps
- No opened source for the astigmatism explanation or prevalence; no published maximum contrast.

## Candidate 6: typographer's quotes and primes (smart quotes) — MAYBE, leaning checklist

Suggested Chinese: 弯引号与角分号（印刷引号 vs 直引号、撇号、′ ″）. For Chinese text the parallel issue is 全角标点 (half-width ASCII commas and quotes inside Chinese text).

### Takeaway
Straight quotes are a typewriter habit; typeset text uses curly quotes, except for feet and inches, which use primes (or straight marks). The mechanism that is not obvious from the name is the direction errors of auto-conversion (’70s needs an apostrophe, not an opening quote) and the prime exception.

### Cited Findings
- "Straight quotes should never, ever appear in your documents." "Straight quotes are a typewriter habit." "In traditional printing, all quotation marks were curly." Fixing leading apostrophes "(Patent ’211, ’70s rock)" can be undone by a later quote-conversion pass. — [Butterick, Straight and curly quotes](https://practicaltypography.com/straight-and-curly-quotes.html)
- Foot and inch marks "are not curly"; "proper foot and inch marks have a slight northeast-to-southwest slope to them"; primes are "less common in professional fonts", so "straight quotes are the most reliable tools for the job"; `"She's 6’ 10”."` is shown as wrong. — [Butterick, Foot and inch marks](https://practicaltypography.com/foot-and-inch-marks.html)

### Inferences
- AI failure: LLM text is emitted mostly as ASCII `"` and `'` (inference; verify by sampling). Posters and slides then show straight quotes in large display type, where they are most visible.
- Check: regex over rendered text nodes, excluding code/pre: count of U+0022 and U+0027 must be 0 except directly after a digit (feet/inches); leading apostrophe before digits must be U+2019. Clean and mechanical.
- Rule 4 concern: once someone knows the phrase "curly quotes" the plain request works, and the entry may fit in one sentence (rule 5). Best kept as a check inside a broader typography entry, unless paired with dashes (en dash for ranges, em dash) under a single standard headword like "typographer's quotes".

### Gaps
- No source opened on en/em dash rules; no evidence collected of AI frequency.

## Candidate 7: CJK punctuation compression (标点挤压) — MAYBE

Suggested Chinese: 标点挤压（含行首行尾标点处理）. English: punctuation compression / CJK punctuation spacing trim. Classification: Design › Visual design › Typography.

### Takeaway
Full-width CJK punctuation carries built-in blank space, so two marks in a row (e.g. "。」" or "）、") leave an obvious hole. CSS now has `text-spacing-trim`, but it only works if the font has the `halt` or `chws` OpenType feature, which is a non-obvious mechanism an AI would not know.

### Cited Findings
- "Many CJK punctuation characters include glyph-internal spacing... However, when they appear in a row, the glyph-internal spacing can become excessive." Spacing follows JLREQ and CLREQ. Values: `normal` (initial; collapses spacing between adjacent punctuation, full-width at line start for opening marks), `space-all`, `space-first`, `trim-start`; `trim-both`, `trim-all`, `auto` "are not currently implemented in any browser". "To avoid the risk of excessive kerning, fonts must have the OpenType Alternate Half Widths (`halt`) feature, the Contextual Half-width Spacing (`chws`) feature, or both. If the font doesn't have either feature, `text-spacing-trim` is disabled." Status: "Limited availability", experimental — [MDN, text-spacing-trim](https://developer.mozilla.org/en-US/docs/Web/CSS/text-spacing-trim)

### Inferences
- Rule 1 is unproven: whether AI pages fail depends on the browser and font more than on the AI's code. The AI-attributable failure is choosing a CJK web font subset without `chws`/`halt`, or setting `text-spacing-trim: space-all`.
- Check: render "他说：「好。」（注）" and measure the advance of each adjacent punctuation pair; pass if the pair is about 1.5 em or less instead of 2 em (threshold inferred from half-width compression, not from an opened source).
- Related Chinese ideas screened: 避头尾 (kinsoku; line-start/line-end prohibition) is done by browsers by default, so REJECT under "AI does it by default"; 中西文间距 / 盘古之白 (space between CJK and Latin; CSS `text-autospace`) is contested house style, so REJECT as taste; 全角/半角标点 mixing ("你好,世界") is a real AI defect but a checklist item.

### Gaps
- CLREQ (W3C Requirements for Chinese Text Layout) not opened; Chrome version that shipped text-spacing-trim not verified (Chrome blog URL returned 404).

## Rejected or folded ideas

### Takeaway
The following fail at least one rule; several survive as checks inside other entries.

### Cited Findings
- Overshoot is already an alias of optical-alignment (repo file src/content/terms/en/optical-alignment.mdx), so REJECT as duplicate.
- Grey text on coloured backgrounds is an AI tell ([pixelslop Pattern 24](https://cdn.jsdelivr.net/npm/pixelslop@0.3.8/dist/skill/resources/ai-slop-patterns.md)) but its check is the contrast ratio already in notan, so it is a check there, not a term.

### Inferences
- Hanging punctuation / optical margin alignment: near duplicate of optical-alignment (same principle at the text margin); add as a check there (opening “ of a pull quote hung into the margin). No source opened.
- Pixel snapping / pixel fitting (blurry text from `translate(-50%, -50%)` on odd sizes, 1 px strokes on half pixels): plausible AI defect with a hidden mechanism, but no source opened; MAYBE for a later round.
- Elevation / single light source: plain words ("make the shadows consistent") do as well; AI's real problem is shadow overuse, which is taste. REJECT.
- Simultaneous contrast, Bezold effect, Helmholtz–Kohlrausch: painter or colour-science perception facts with no clean pass/fail check for output; use as easily-confused cards under perceptual lightness. REJECT as entries.
- Colour vibration (equiluminant complementaries): the failing pair already fails notan's contrast check. REJECT as near duplicate.
- Vertical rhythm / baseline grid: contested on the web, mostly taste. REJECT.
- Common region (gestalt): overlaps law-of-proximity, and AI overuses cards rather than missing them. REJECT.
- Visual weight / optical balance: no measurable check. REJECT (rule 2).
- Icon stroke-weight consistency: plain words ("use one icon set") beat it. REJECT (rule 4).
- Small caps vs scaled caps: rare in AI requests. REJECT (wrong audience).
- Rag, rivers and hyphenation: AI rarely justifies text; widows-and-orphans covers text-wrap. REJECT (checklist).
- x-height matching / font-size-adjust / fallback size-adjust: the fallback part sits under cumulative-layout-shift; the inline-code-looks-too-big case is a niche check. REJECT for now.
- Tint/shade with hue shift (painters' warm-light/cool-shadow ramps): partly taste; the defect (muddy mix-with-black shades) is covered by the perceptual-lightness gradient/ramp checks. Fold.

### Gaps
- None of the folded checks have sources opened in this session; they need their own citations before being added to existing entries.
