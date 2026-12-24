// The home page promises "describe the problem in plain words". This holds it to
// that: each query below is something a person would type before knowing the word,
// and the right term must come up in the first three results. It reads the built
// pages and runs the same ranking code as the browser (src/search.ts).
// Add a query or two here when you add a term. --table prints every rank.
import { readFileSync } from 'node:fs';
import { createSearch } from '../src/search.ts';

const TOP = 3;
const QUERIES = JSON.parse(readFileSync(new URL('./search-queries.json', import.meta.url), 'utf8'));
const unescape = (s) => s.replace(/&quot;|&#34;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

const problems = [];
let n = 0;
for (const [lang, queries] of Object.entries(QUERIES)) {
  const html = readFileSync(`dist/${lang}/index.html`, 'utf8');
  const docs = [...html.matchAll(/ data-search="([^"]*)"/g)].map((m) => JSON.parse(unescape(m[1])));
  if (!docs.length) problems.push(`${lang}: no data-search found on the home page`);
  const search = createSearch(docs);
  for (const [query, slug] of queries) {
    n++;
    const found = search(query);
    const rank = found.indexOf(slug) + 1;
    if (process.argv.includes('--table')) console.log(`${lang} ${String(rank || '-').padStart(2)} of ${String(found.length).padStart(2)}  ${query} → ${slug}`);
    if (!rank || rank > TOP) problems.push(`${lang}: “${query}” should find ${slug} in the first ${TOP}, got ${found.slice(0, TOP).join(', ') || 'nothing'}`);
  }
}
if (problems.length) {
  console.error('Search check failed. Add the missing wording to the term\'s symptoms, or fix src/search.ts:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(`Search OK: ${n} plain-words queries find their term in the first ${TOP}.`);
