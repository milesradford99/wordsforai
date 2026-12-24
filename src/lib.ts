import { getCollection, type CollectionEntry } from 'astro:content';
import { LANGS } from './i18n/ui';
import { place, FIELDS, type Field, type Discipline, type Topic } from './data/taxonomy';

export type Entry = CollectionEntry<'terms'>;
export type TermData = Entry['data'] & { slug: string };

/** Every term in every language, English fields filled in where a translation leaves them out. */
export async function loadTerms() {
  const all = await getCollection('terms');
  const en = all.filter((e) => e.id.startsWith('en/'));
  return LANGS.flatMap((lang) =>
    en.map((base) => {
      const slug = base.id.slice(3);
      const local = all.find((e) => e.id === `${lang}/${slug}`) ?? base;
      const merged: Record<string, unknown> = { ...base.data };
      for (const [k, v] of Object.entries(local.data)) {
        if (v === undefined) continue;
        if (Array.isArray(v) && v.length === 0) continue;
        merged[k] = v;
      }
      for (const k of ['term', 'discipline', 'lever', 'sources'] as const) {
        if (!base.data[k]) throw new Error(`${base.id}: English file must set "${k}"`);
      }
      const where = place(base.data.discipline!, base.data.topic);
      return { lang, slug, entry: local, base, where, data: { ...(merged as Entry['data']), slug } as TermData };
    }),
  );
}

export type Placed = Awaited<ReturnType<typeof loadTerms>>[number];

export type Branch = {
  f: Field;
  n: number;
  disciplines: { d: Discipline; topics: Topic[]; items: Placed[] }[];
};

/** The part of the tree that holds terms, for one language: fields with the most terms first,
    then disciplines and topics in the order of src/data/taxonomy.ts, then terms by name. */
export function branches(terms: Placed[]): Branch[] {
  return FIELDS.map((f) => {
    const disciplines = f.disciplines.map((d) => {
      const at = (x: Placed) => d.topics.indexOf(x.where.topic);
      const items = terms.filter((x) => x.where.discipline === d).sort((a, b) => at(a) - at(b) || a.data.term!.localeCompare(b.data.term!));
      return { d, items, topics: d.topics.filter((tp) => items.some((x) => x.where.topic === tp)) };
    }).filter((g) => g.items.length);
    return { f, disciplines, n: disciplines.reduce((n, g) => n + g.items.length, 0) };
  }).filter((b) => b.n).sort((a, b) => b.n - a.n);
}
