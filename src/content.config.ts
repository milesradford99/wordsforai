import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { DOMAIN_IDS } from './data/domains';

// One file per term per language: src/content/terms/<lang>/<slug>.mdx
// The English file holds the full record; the Chinese file only needs the
// fields it translates (zh-name, area, summary, symptoms, family, typical).
// The term page merges them, English first.
const levers = ['parameter', 'metric', 'property', 'pattern', 'anti-pattern', 'principle'] as const;
const visuals = ['interactive', 'animated', 'static'] as const;

const terms = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/terms' }),
  schema: z.object({
    term: z.string().optional(),            // headword as written in English
    zh: z.string().optional(),              // Chinese name
    pos: z.string().optional(),             // part of speech
    domain: z.enum(DOMAIN_IDS).optional(),  // where the term lives (src/data/domains.ts)
    area: z.string().optional(),            // finer area inside the domain, in the file's language
    aliases: z.array(z.string()).optional(),
    summary: z.string(),                    // one sentence; wrap the key value in ==double equals==
    lever: z.array(z.enum(levers)).optional(),
    typical: z.string().optional(),         // the number people reach for first, if any
    family: z.string().optional(),          // the general idea it belongs to
    visuals: z.array(z.enum(visuals)).optional(),
    symptoms: z.array(z.string()).default([]), // how people describe the problem before they know the word
    related: z.array(z.string()).optional(),   // slugs of other terms
    sources: z.array(z.object({ title: z.string(), url: z.string().url(), note: z.string().optional() })).optional(),
    updated: z.string().optional(),         // YYYY-MM
  }),
});

export const collections = { terms };
