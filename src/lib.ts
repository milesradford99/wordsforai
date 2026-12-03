import { getCollection, type CollectionEntry } from 'astro:content';
import { LANGS } from './i18n/ui';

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
      for (const k of ['term', 'domain', 'lever', 'sources'] as const) {
        if (!base.data[k]) throw new Error(`${base.id}: English file must set "${k}"`);
      }
      return { lang, slug, entry: local, base, data: { ...(merged as Entry['data']), slug } as TermData };
    }),
  );
}
