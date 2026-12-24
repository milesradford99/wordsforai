# AGENTS.md

Instructions for AI agents (and people) adding or editing terms in this repository. Read this before writing an entry. [CONTRIBUTING.md](CONTRIBUTING.md) covers the mechanics (files, front matter, figures, build); this file covers what deserves to be an entry at all.

## What the site is for

"The limits of my language mean the limits of my world." Each entry names something a person could not ask for before they had the word. Every term must work in two directions:

- as an **acceptance criterion** for something an AI delivered (code, a UI, an image, a text): you can look at the output and say pass or fail;
- as a **revision prompt**: naming the term, with its number or rule, gets a better second attempt.

The shape every entry should support is **term → measurable parameter or rule → acceptance check**.

## The admission test

A term is added only if it passes all five questions.

1. **AI really gets it wrong.** Without being told the word, does AI output regularly miss this or get it wrong? If AI already does it by default, the word has no leverage. Name the concrete failure in the entry ("AI-written platformers have no coyote time", "`[].every()` returns true, so an empty order ships").
2. **It can be checked.** You can write at least one check that gives pass or fail, preferably with a number (ms, frames, ratio, count) or a test that runs against the output. "Squint and see if it feels right" does not count.
3. **It is quality, not taste (unless filed under Design styles).** For general entries, lacking the property is a defect, not just a different style. Pure mood adjectives never belong, while established design systems and visual styles with identifiable structural rules (such as Swiss Style or Editorial design) go in the dedicated **Design › Design styles** discipline.
4. **It widens thinking.** It names something specific the reader could not say before, not a synonym for "make it better" ("robust", "clean", "consistent"). Run the plain-words test: write the request a non-specialist would type without the term ("don't centre the paragraphs", "only one main button"). If that plain request gets the same result as the term, the term adds nothing and is rejected, however checkable it is.
5. **It has a hidden mechanism.** The entry explains something that is not obvious from the name: a number nobody guesses (100 ms of coyote time), a reason the obvious fix fails (a hover delay makes every menu slow; centring by bounding box makes a triangle look off), or a perception the reader has felt but never explained (why a nested corner looks bloated). If the whole entry fits in one sentence of advice, it is a checklist item, not a term.

### Reject or rework when

- **Too broad.** If the honest check is a list of unrelated things, pick the narrower term the failures actually share. Example: most "stale data" bugs in AI-built apps are read-your-writes failures, not linearizability.
- **Wrong audience.** The term is real, but the failure only happens in systems people rarely ask AI to build. Prefer the everyday form of the same idea.
- **AI does it by default.** Example: image models already add atmospheric haze to distant mountains.
- **A maxim, not a term.** "Value over hue" is a saying; the standard term is value structure. Use the name practitioners use.
- **A near duplicate.** If two entries share the same check, merge them and keep the better-known name as the slug, the other as an alias.
- **A checklist item.** Common-sense rules from a style guide or an anti-pattern list ("one primary button per page", "don't nest cards", "left-align body text") fail rule 4 even when AI breaks them. Keep them as checks inside a real entry instead.
- **A trend word.** Lists of "AI slop" tells and other recent blog posts are good evidence that AI gets something wrong (rule 1). They are not evidence that a word is standard vocabulary. The headword must be the name practitioners used before the trend, and the entry should cite at least one source from the discipline itself.

## Checks that AI can run

The "How to check it" table should lead with checks an AI can run on its own output:

- automated tests with concrete inputs (90 ms jumps, 160 ms falls; empty, partial and full order);
- measurements against a threshold (INP ≤ 200 ms, contrast ≥ 4.5:1, CLS ≤ 0.1);
- fault injection (block this request, throw in that widget, disable JavaScript) with the expected result;
- image operations (threshold to two values, convert to greyscale) with what must still be visible.

User research, analytics and expert judgement can follow, but an entry whose only checks are those fails rule 2.

The `<Prompt>` must contain the number or rule from the check, so pasting it to an AI produces something the check can verify.

## Classification

- One tree only: field → discipline → topic (`src/data/taxonomy.ts`). No tags or parallel categories.
- File by ancestry: the discipline where the word was coined and is standard vocabulary.
- **Topics:** open one only when at least two terms already share it and you can name a third. A topic left with one term is folded back into the discipline's "General".
- **Visual design vs painting:** words coined for screens and print (layout, type, UI colour, contrast) go under Design › Visual design. Words coined by painters go under Media & arts › Painting & visual art, even when the check also applies to UI.
- `lever` describes what the term is: use `anti-pattern` only for a named mistake, not for a fact that people misuse (vacuous truth is a `property`).

## Calibrate against the benchmark entries

Before drafting, read two of the benchmark entries in full: coyote-time, notan, hitstop, vacuously-true, information-scent. A new entry should be able to stand next to them:

- the name alone makes a reader say "so that's what it's called";
- it has room for at least two of: where the name comes from, easily confused, common mistakes, in other fields. If the term cannot fill them without padding, it is too thin;
- grep the existing entries for its check before writing (contrast ratio was already covered by notan).

Do not turn the categories of a request into one term each ("hierarchy, whitespace, contrast" → three entries). Look for the terms practitioners reach for when something feels wrong, and drop a category if it has none. Three strong entries beat ten thin ones.

## Before you open a pull request

- Run the admission test on every new term and say in the PR description, for each one, what AI gets wrong, which check proves it, and the plain-words request it beats.
- Every number has a source you opened; no citations from memory. Put `<Cite>` only on what that source actually says. If a useful number is our own starting value, say so in the text and leave the `<Cite>` off.
- Add a plain-words query per language for each new term to `scripts/search-queries.json`; `npm run build` fails if the home page's search does not find the term in the first three results.
- Draw a picture for each new term in `src/data/pictures.ts`; the build fails without one. Look at it at 90 pixels next to its neighbours on the home page.
- Run `npm run readme` to refresh the term lists in both READMEs; the build fails if they are stale.
- English file first, idiomatic Chinese second.
- No italics anywhere; `npm run build` enforces it.
- No raw `**` on any page; `npm run build` checks the built HTML for leaked Markdown asterisks.
