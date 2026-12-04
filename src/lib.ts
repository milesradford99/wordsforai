import { getCollection, type CollectionEntry } from 'astro:content';
import { LANGS } from './i18n/ui';
import { place } from './data/taxonomy';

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

/** Where a page sits in the tree, so the navigation can open and mark that path. */
export interface Current { field?: string; discipline?: string; topic?: string; slug?: string; industry?: string }
