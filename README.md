# Words for AI

**English** · [中文](README.zh-CN.md)

A small, visual dictionary of **high-leverage terms**: precise words from game design, animation, interface design, the web, distributed systems and logic that turn a vague wish (“make it feel better”) into something you can build and check (“add 100 ms of coyote time”).

It has two purposes:

- **Talk to AI more precisely.** A named concept carries its parameters, its failure modes and its acceptance tests. Each entry ends with a ready-to-copy prompt.
- **Think with more words.** “The limits of my language mean the limits of my world.” Every entry links the term to its relatives in other fields.

Every term has an interactive, animated or static figure, because most of these ideas are easier to **see** than to read.

## The first twelve

| Domain | Terms |
|---|---|
| Game feel | coyote time, hitstop |
| Animation & motion | impact frame |
| Interaction design | perceived latency, optimistic UI, progressive disclosure, information scent |
| Web & front end | graceful degradation |
| Concurrency & distributed systems | liveness, deadlock freedom, linearizability |
| Logic & testing | vacuously true |

## What an entry contains

1. A one-sentence summary with the key value highlighted.
2. Meta: lever type (parameter, metric, property, pattern, anti-pattern, principle), typical value, family.
3. Figure 1: the visual explanation.
4. **What it names** · **Where the name comes from** · **Numbers** (with citations) · **Easily confused** · **Common mistakes** · **How to check it** · **Say it to an AI** · **Relatives in other fields**.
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
src/data/domains.ts               the taxonomy (domains and their order)
src/styles/themes/default.css     the theme: every colour, font and radius
src/i18n/ui.ts                    interface strings in both languages
```

- To add a term, see [CONTRIBUTING.md](CONTRIBUTING.md).
- To change the look, see [docs/THEMING.md](docs/THEMING.md).

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`. In the repository settings, set **Pages → Source** to **GitHub Actions**.

## Licence

Code: [MIT](LICENSE). Content (term entries and figures): [CC BY 4.0](LICENSE-CONTENT).
