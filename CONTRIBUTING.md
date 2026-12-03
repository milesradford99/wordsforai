# Contributing a term

A term belongs here if knowing its name changes what you can ask for. The test: can you write a vague request and a precise one side by side, where the precise one names this term, gives a number or a check, and an AI (or a colleague) could build it?

## Rules

1. **One domain.** Pick the craft whose results the term describes, from `src/data/domains.ts`. When two fit, the first in that list wins.
2. **Numbers or checks are required.** If the term has a typical value, give it with a source. If it’s a principle or property, the **How to check it** table carries the weight instead.
3. **Every source is opened.** Don’t cite from memory. Each claim in **Numbers** gets a `<Cite n={…} />` pointing at the `sources` list.
4. **Symptoms in plain words.** List how people describe the problem **before** they know the word (“I pressed jump but fell”). They feed the search box.
5. **A figure that explains.** Interactive if the idea is about a value you can tune, animated if it’s about timing, static if a diagram is enough. Respect `prefers-reduced-motion` and keep flashing below three times a second.
6. **No italics, anywhere.** Not in content, components, figures or themes. To emphasise, use bold, the accent colour, an underline or a tinted background. Writing `*word*` in content is fine: the site renders it upright, semibold and underlined. `npm run build` fails if any source asks for italic text.
7. **English first, then Chinese.** The English file holds the full record. The Chinese file only needs the fields it translates and the translated body.

## Steps

1. Copy `docs/template/term.mdx` to `src/content/terms/en/<slug>.mdx` and fill it in.
2. Add the figure under `src/components/visuals/`. Follow the existing ones:
   - put labels for both languages in the component and pass them via a `data-l` JSON attribute;
   - use only theme tokens (`var(--acc)`, `var(--ink)`…); for canvas, read colours from hidden `.probe` elements;
   - loop over every instance with `querySelectorAll`, so the component can appear twice.
3. Copy the English file to `src/content/terms/zh/<slug>.mdx`, keep only the translatable front-matter fields (`pos`, `area`, `aliases`, `summary`, `typical`, `family`, `symptoms`) and translate the body. Section headings in Chinese: 它命名了什么 · 名字的来历 · 参数 · 容易混淆 · 常见的坑 · 怎么验收 · 怎么对 AI 说 · 其他领域的亲戚.
4. Run `npm run build`. It fails if a required field is missing.
5. Open a pull request with screenshots of the figure in light and dark mode.

## Front-matter reference

See the comments in `src/content.config.ts`. Lever types: `parameter`, `metric`, `property`, `pattern`, `anti-pattern`, `principle`. Visual kinds: `interactive`, `animated`, `static`.
