# Words for AI

**English** · [中文](README.zh-CN.md)

A small, visual dictionary of **high-leverage terms**: precise words from game design, animation, interface design, the web, distributed systems and logic that turn a vague wish (“make it feel better”) into something you can build and check (“add 100 ms of coyote time”).

It has two purposes:

- **Talk to AI more precisely.** A named concept carries its parameters, its failure modes and its acceptance tests. Each entry ends with a ready-to-copy prompt.
- **Think with more words.** “The limits of my language mean the limits of my world.” Every entry links the term to its relatives in other fields.

Every term has an interactive, animated or static figure, because most of these ideas are easier to **see** than to read.

## Terms

<!-- terms:start (written by npm run readme) -->
45 terms so far.

| Discipline | Terms |
|---|---|
| Computing › Concurrency & distributed systems | [deadlock freedom](https://milesradford99.github.io/wordsforai/en/terms/deadlock-freedom/), [liveness](https://milesradford99.github.io/wordsforai/en/terms/liveness/), [local-first](https://milesradford99.github.io/wordsforai/en/terms/local-first/), [read-your-writes](https://milesradford99.github.io/wordsforai/en/terms/read-your-writes/) |
| Computing › Web & front end | [cumulative layout shift](https://milesradford99.github.io/wordsforai/en/terms/cumulative-layout-shift/), [debounce](https://milesradford99.github.io/wordsforai/en/terms/debounce/), [graceful degradation](https://milesradford99.github.io/wordsforai/en/terms/graceful-degradation/) |
| Design › Interaction design | [empty state](https://milesradford99.github.io/wordsforai/en/terms/empty-state/), [happy talk](https://milesradford99.github.io/wordsforai/en/terms/happy-talk/), [optimistic UI](https://milesradford99.github.io/wordsforai/en/terms/optimistic-ui/), [perceived latency](https://milesradford99.github.io/wordsforai/en/terms/perceived-latency/), [progressive disclosure](https://milesradford99.github.io/wordsforai/en/terms/progressive-disclosure/), [safe triangle](https://milesradford99.github.io/wordsforai/en/terms/safe-triangle/), [signifier](https://milesradford99.github.io/wordsforai/en/terms/signifier/), [touch target](https://milesradford99.github.io/wordsforai/en/terms/touch-target/) |
| Design › Information architecture | [information scent](https://milesradford99.github.io/wordsforai/en/terms/information-scent/) |
| Design › Visual design | [asymmetrical balance](https://milesradford99.github.io/wordsforai/en/terms/asymmetrical-balance/), [bento grid](https://milesradford99.github.io/wordsforai/en/terms/bento-grid/), [concentric radius](https://milesradford99.github.io/wordsforai/en/terms/concentric-radius/), [data-ink ratio](https://milesradford99.github.io/wordsforai/en/terms/data-ink-ratio/), [leading trim](https://milesradford99.github.io/wordsforai/en/terms/leading-trim/), [measure](https://milesradford99.github.io/wordsforai/en/terms/measure/), [modular grid](https://milesradford99.github.io/wordsforai/en/terms/modular-grid/), [optical alignment](https://milesradford99.github.io/wordsforai/en/terms/optical-alignment/), [perceptual uniformity](https://milesradford99.github.io/wordsforai/en/terms/perceptual-uniformity/), [tabular figures](https://milesradford99.github.io/wordsforai/en/terms/tabular-figures/), [tonal elevation](https://milesradford99.github.io/wordsforai/en/terms/tonal-elevation/), [type scale](https://milesradford99.github.io/wordsforai/en/terms/type-scale/), [widows and orphans](https://milesradford99.github.io/wordsforai/en/terms/widows-and-orphans/) |
| Design › Design styles | [Bauhaus](https://milesradford99.github.io/wordsforai/en/terms/bauhaus/), [editorial design](https://milesradford99.github.io/wordsforai/en/terms/editorial-design/), [flat design](https://milesradford99.github.io/wordsforai/en/terms/flat-design/), [glassmorphism](https://milesradford99.github.io/wordsforai/en/terms/glassmorphism/), [neo-brutalism](https://milesradford99.github.io/wordsforai/en/terms/neo-brutalism/), [Swiss Style](https://milesradford99.github.io/wordsforai/en/terms/swiss-style/), [Takahashi method](https://milesradford99.github.io/wordsforai/en/terms/takahashi-method/) |
| Design › Accessibility | [roving tabindex](https://milesradford99.github.io/wordsforai/en/terms/roving-tabindex/) |
| Media & arts › Game design | [coyote time](https://milesradford99.github.io/wordsforai/en/terms/coyote-time/), [hitstop](https://milesradford99.github.io/wordsforai/en/terms/hitstop/) |
| Media & arts › Animation | [impact frame](https://milesradford99.github.io/wordsforai/en/terms/impact-frame/) |
| Media & arts › Painting & visual art | [notan](https://milesradford99.github.io/wordsforai/en/terms/notan/) |
| Science & mathematics › Logic | [vacuously true](https://milesradford99.github.io/wordsforai/en/terms/vacuously-true/) |
| Humanities & social sciences › Linguistics | [metadiscourse](https://milesradford99.github.io/wordsforai/en/terms/metadiscourse/) |
| Humanities & social sciences › Psychology | [just-noticeable difference](https://milesradford99.github.io/wordsforai/en/terms/just-noticeable-difference/), [law of proximity](https://milesradford99.github.io/wordsforai/en/terms/law-of-proximity/) |
<!-- terms:end -->

## What an entry contains

1. A one-sentence definition with the key number or idea highlighted.
2. Meta: lever type (parameter, metric, property, pattern, anti-pattern, principle), typical value, family.
3. An interactive, animated, or static figure.
4. Sections tailored to the term: what it is in practice, reference numbers or key rules, real confusions and mistakes, how to check it, and a ready-to-copy prompt for an AI (plus etymology or cross-domain links when they genuinely add value).
5. Sources, every one opened and checked.

## Run it

Requires Node 22.23.4 or newer (see `engines` in package.json).

```sh
npm install
npm run dev      # http://localhost:4321/wordsforai/
npm run build    # static site in dist/
```

## Project layout

```
src/content/terms/en/<slug>.mdx   full entry, English (the source of truth)
src/content/terms/zh/<slug>.mdx   Chinese: translated fields and body
src/components/visuals/           one or more figures per term
src/data/taxonomy.ts              the taxonomy: field → discipline → topic
src/data/pictures.ts              one picture per term
src/styles/themes/default.css     the theme: every colour, font and radius
src/i18n/ui.ts                    interface strings in both languages
```

- To add a term, read the admission test in [AGENTS.md](AGENTS.md), then follow [CONTRIBUTING.md](CONTRIBUTING.md).
- To change the look, see [docs/THEMING.md](docs/THEMING.md).

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`. In the repository settings, set **Pages → Source** to **GitHub Actions**.

## Licence

Code: [MIT](LICENSE). Content (term entries and figures): [CC BY 4.0](LICENSE-CONTENT).
