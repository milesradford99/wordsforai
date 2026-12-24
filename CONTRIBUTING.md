# Contributing a term

A term belongs here if knowing its name changes what you can ask for. The test: can you write a vague request and a precise one side by side, where the precise one names this term, gives a number or a clear check, and an AI (or a colleague) could build it?

Before writing an entry, run the admission test in [AGENTS.md](AGENTS.md): it must let you specify or accept something you could not before, it must be checkable, it must be quality rather than taste, it must widen what you can say (a plain-words request should not do as well), and it must explain something not obvious from its name.

## Rules

1. **One place, by ancestry.** A term lives in exactly one spot in a three-level tree, field → discipline → topic (`src/data/taxonomy.ts`). Choose the discipline where the word was coined and is standard vocabulary, not the industry that uses it most: linearizability belongs to distributed systems even though banks rely on it. Set `discipline` and `topic` in the English front matter; leave `topic` out to use the discipline’s “General”.
   - **One classification only.** The tree is the only way terms are grouped and browsed. There are no industry tags or other parallel categories. `lever` and `family` are descriptive fields shown on the term page, not navigation.
   - **Growing the tree:** the nine fields are fixed. Add a discipline when a term needs it. Open a topic only when at least two terms already share it and you can name a third; a topic left with one term goes back to “General”. Pages only show disciplines and topics that hold terms.
   - **Moving a term** only changes its front matter. Term URLs (`/terms/<slug>/`) never include the taxonomy, so no link breaks.
2. **Numbers or checks are required.** If the term has a typical value, give it with a source. If it’s a principle or property, describe the concrete constraints and checks—don’t force a fake “Numbers” table.
3. **Every source is opened.** Don’t cite from memory. Each factual claim gets a `<Cite n={…} />` pointing at the `sources` list.
4. **Symptoms in plain words.** List how people describe the problem **before** they know the word (“I pressed jump but fell”). They feed the search box.
5. **A figure that explains.** Interactive if the idea is about a value you can tune, animated if it’s about timing, static if a diagram is enough. Respect `prefers-reduced-motion` and keep flashing below three times a second.
6. **No italics, anywhere.** Not in content, components, figures or themes. To emphasise, use bold, the accent colour, an underline or a tinted background. Writing `*word*` in content is fine: the site renders it upright, semibold and underlined. `npm run build` fails if any source asks for italic text.
   - **Bold and emphasis in Chinese.** Write `**优雅降级（graceful degradation）**本来` with no spaces, as Chinese should read. Plain CommonMark refuses to close bold after full-width punctuation followed by a character, which used to leave raw `**` on the page; the site's Markdown setup (`remark-cjk-friendly` in `astro.config.mjs`) fixes that. `npm run build` fails if any built page still shows literal `**` or `*…*`, so check the build output before pushing.
7. **English first, then idiomatic Chinese.** The English file holds the full record. The Chinese file only needs the fields it translates and a natural Chinese body—rewrite for Chinese rhythm rather than translating sentence by sentence.

## Writing style (avoiding template / AI-sounding prose)

Every term is different, so entries shouldn’t read like filled-in forms:

- **Drop sections that don’t pull their weight.** Only include *Where the name comes from* if the etymology is genuinely interesting or memorable. Only include *In other fields* when an analogy actually sharpens intuition.
- **Never pad to a fixed count.** One or two real confusions, mistakes, or checks are much better than three or four padded ones.
- **Vary the opening and rhythm.** Start with a bug, a UI moment, a line of code, or a direct explanation—don’t start every entry with a quoted complaint followed by a `<Callout>`.
- **Go easy on aphorisms.** Avoid repeating “It’s not X, it’s Y” / “X is for A; Y is for B” across the same entry. Plain cause-and-effect reads better.
- **Write prompts like a real person.** In `<Prompt>`, write what you would actually paste to an AI: concrete behaviour, numbers, and edge cases—not stiff boilerplate.
- **Keep Chinese natural.** Don’t put periods at the end of `<Callout>` titles in Chinese, don’t force literal heading translations (`它命名了什么`、`这样做 | 预期`), and only add `breaks` on `<Card>` when the analogy could actually mislead.

## Steps

1. Copy `docs/template/term.mdx` to `src/content/terms/en/<slug>.mdx` and adapt the sections to fit the term.
2. Add the figure under `src/components/visuals/`. Follow the existing ones:
   - put labels for both languages in the component and pass them via a `data-l` JSON attribute;
   - use only theme tokens (`var(--acc)`, `var(--ink)`…); for canvas, read colours from hidden `.probe` elements;
   - loop over every instance with `querySelectorAll`, so the component can appear twice.
   - put the main figure before the first `##` heading and the `<Prompt>` under a heading of its own: the page shows these two side by side at the top (`src/entry-layout.mjs`).
3. Draw the term’s picture in `src/data/pictures.ts`, keyed by slug. It stands for the term on the home page and at the top of its own page. See “Pictures” in [docs/THEMING.md](docs/THEMING.md).
4. Copy the English file to `src/content/terms/zh/<slug>.mdx`, keep only the translatable front-matter fields (`pos`, `aliases`, `summary`, `typical`, `family`, `symptoms`) and write the Chinese body naturally. Use natural Chinese section headings that fit the term (for example: `这是什么` / `解决什么问题`、`名字怎么来的`、`参考数值` / `落地要点`、`容易混淆`、`常见踩坑`、`怎么验收`、`怎么对 AI 说`、`跨领域联想`).
5. Add one query per language to `scripts/search-queries.json`, worded the way someone would describe the problem, then run `npm run readme` and `npm run build`. The build fails if a required field is missing, the term has no picture, italics appear anywhere, the README lists are stale, or search cannot find a term from its query.
6. Open a pull request with screenshots of the figure in light and dark mode.

## Front-matter reference

See the comments in `src/content.config.ts`. Lever types: `parameter`, `metric`, `property`, `pattern`, `anti-pattern`, `principle`. Visual kinds: `interactive`, `animated`, `static`.
