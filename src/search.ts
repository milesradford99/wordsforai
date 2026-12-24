// The home page's search: ranks terms by how well they match a plain-words
// description of a problem. No DOM and no Astro here, so the browser and
// scripts/check-search.mjs run exactly the same code.

/** The searchable text of one term, most telling fields first. */
export type SearchDoc = {
  slug: string;
  names: string[]; // headword, Chinese name, aliases
  symptoms: string[]; // how people describe the problem before they know the word
  text: string[]; // summary and place in the tree
};

const WEIGHT = { names: 3, symptoms: 2, text: 1 } as const;
const FIELDS = ['names', 'symptoms', 'text'] as const;
const STOP = new Set('a an and are as at be but by do does for from has have i if in is it its me my no not of off on or so than that the then there they this to too was when with you your'.split(' '));

/** Strip common endings so "jumps", "jumped" and "jumping" are one word. */
const stem = (w: string) => {
  if (w.length < 4) return w;
  const s = w.replace(/ies$/, 'y').replace(/(?:ing|ed|es|s|ly)$/, '');
  return s.length < 3 ? w : s.replace(/([^aeiouls])\1$/, '$1').replace(/e$/, '');
};

/** English words (stemmed) and, since Chinese has no spaces, every pair of neighbouring characters. */
export function tokens(s: string): string[] {
  const out: string[] = [];
  for (const [run] of s.toLowerCase().matchAll(/[a-z0-9]+|\p{Script=Han}+/gu)) {
    if (/[a-z0-9]/.test(run)) {
      if (!STOP.has(run)) out.push(stem(run));
    } else {
      const c = [...run];
      if (c.length === 1) out.push(run);
      for (let i = 0; i < c.length - 1; i++) out.push(c[i] + c[i + 1]);
    }
  }
  return out;
}

export function createSearch(docs: SearchDoc[]) {
  const index = docs.map((d) => ({
    slug: d.slug,
    raw: Object.fromEntries(FIELDS.map((f) => [f, d[f].join('\n').toLowerCase()])) as Record<(typeof FIELDS)[number], string>,
    sets: Object.fromEntries(FIELDS.map((f) => [f, new Set(d[f].flatMap(tokens))])) as Record<(typeof FIELDS)[number], Set<string>>,
  }));
  const df = new Map<string, number>();
  for (const d of index) for (const w of new Set(FIELDS.flatMap((f) => [...d.sets[f]]))) df.set(w, (df.get(w) ?? 0) + 1);
  // A word found in few terms says more than one found in many.
  const rarity = (n: number) => Math.log(1 + index.length / Math.max(1, n));

  /** Slugs of the matching terms, best first. */
  return function search(query: string, limit = 10): string[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const words = [...new Set(tokens(q))];
    const last = q.match(/[a-z0-9]+$/)?.[0]; // may still be half typed
    const scored = index.map((d) => {
      let score = 0;
      for (const w of words) {
        const f = FIELDS.find((k) => d.sets[k].has(w));
        if (f) score += WEIGHT[f] * rarity(df.get(w)!);
      }
      // The whole query inside a name ("coyote", "土狼", or a single character) beats anything else.
      if (d.raw.names.split('\n').some((n) => n.startsWith(q))) score += 20;
      else if (q.length > 2 && d.raw.names.includes(q)) score += 10;
      // Finish the word being typed.
      if (last && last.length > 1 && !d.sets.names.has(stem(last)))
        for (const f of FIELDS) if ([...d.sets[f]].some((w) => w.length > last.length && w.startsWith(last))) { score += WEIGHT[f] / 2; break; }
      if (/^\p{Script=Han}$/u.test(q)) for (const f of FIELDS) if (d.raw[f].includes(q)) { score += WEIGHT[f]; break; }
      return { slug: d.slug, score };
    });
    const best = Math.max(0, ...scored.map((x) => x.score));
    // Drop the long tail that shares only a common word with the query.
    return scored.filter((x) => x.score > 0 && x.score >= best * 0.35).sort((a, b) => b.score - a.score).slice(0, limit).map((x) => x.slug);
  };
}
