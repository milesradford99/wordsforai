# Words for AI

**English** · [中文](README.zh-CN.md)

A small, visual dictionary of **high-leverage terms**: precise words from game design, animation, interface design, the web, distributed systems and logic that turn a vague wish (“make it feel better”) into something you can build and check (“add 100 ms of coyote time”).

It has two purposes:

- **Talk to AI more precisely.** A named concept carries its parameters, its failure modes and its acceptance tests. Each entry ends with a ready-to-copy prompt.
- **Think with more words.** “The limits of my language mean the limits of my world.” Every entry links the term to its relatives in other fields.

Every term has an interactive, animated or static figure, because most of these ideas are easier to **see** than to read.

## Terms

| Domain | Terms |
|---|---|
| Game feel | coyote time, hitstop |
| Animation & motion | impact frame |
| Visual art & aesthetics | chiaroscuro, atmospheric perspective, edge control, value over hue, notan |
| Interaction design | perceived latency, optimistic UI, progressive disclosure, information scent |
| Web & front end | graceful degradation |
| Concurrency & distributed systems | liveness, deadlock freedom, linearizability |
| Logic & testing | vacuously true |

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
src/data/industries.ts            industry tags (who uses a term)
src/styles/themes/default.css     the theme: every colour, font and radius
src/i18n/ui.ts                    interface strings in both languages
```

- To add a term, see [CONTRIBUTING.md](CONTRIBUTING.md).
- To change the look, see [docs/THEMING.md](docs/THEMING.md).

## Deploy

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`. In the repository settings, set **Pages → Source** to **GitHub Actions**.

## Licence

Code: [MIT](LICENSE). Content (term entries and figures): [CC BY 4.0](LICENSE-CONTENT).
