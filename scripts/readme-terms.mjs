// Writes the term tables and the term count in README.md and README.zh-CN.md from
// the entries' front matter, so they cannot fall behind.
//   npm run readme          rewrite both files
//   node scripts/readme-terms.mjs --check    fail if they are out of date (npm run build)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { FIELDS } from '../src/data/taxonomy.ts';

const DIR = 'src/content/terms/en';
const SITE = 'https://milesradford99.github.io/wordsforai';
const field = (front, key) => front.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))?.[1].trim().replace(/^(['"])(.*)\1$/, '$2');

const terms = readdirSync(DIR).filter((f) => f.endsWith('.mdx')).map((f) => {
  const front = readFileSync(`${DIR}/${f}`, 'utf8').split(/^---$/m)[1];
  return { slug: f.slice(0, -4), term: field(front, 'term'), zh: field(front, 'zh'), discipline: field(front, 'discipline') };
}).sort((a, b) => a.term.localeCompare(b.term, 'en'));

const table = (lang) => {
  const rows = FIELDS.flatMap((f) => f.disciplines.map((d) => {
    const mine = terms.filter((x) => x.discipline === d.id);
    const link = (x) => `[${lang === 'zh' ? `${x.term} ${x.zh}` : x.term}](${SITE}/${lang}/terms/${x.slug}/)`;
    return mine.length && `| ${f[lang]} › ${d[lang]} | ${mine.map(link).join(lang === 'zh' ? '、' : ', ')} |`;
  })).filter(Boolean);
  const head = lang === 'zh' ? [`共 ${terms.length} 个词。`, '', '| 学科 | 词条 |'] : [`${terms.length} terms so far.`, '', '| Discipline | Terms |'];
  return [...head, '|---|---|', ...rows].join('\n');
};

const START = '<!-- terms:start (written by npm run readme) -->', END = '<!-- terms:end -->';
const stale = [];
for (const [file, lang] of [['README.md', 'en'], ['README.zh-CN.md', 'zh']]) {
  const old = readFileSync(file, 'utf8');
  const a = old.indexOf(START), b = old.indexOf(END);
  if (a < 0 || b < a) throw new Error(`${file}: the terms:start / terms:end markers are missing`);
  const next = `${old.slice(0, a + START.length)}\n${table(lang)}\n${old.slice(b)}`;
  if (next === old) continue;
  stale.push(file);
  if (!process.argv.includes('--check')) writeFileSync(file, next);
}
if (process.argv.includes('--check') && stale.length) {
  console.error(`${stale.join(' and ')} out of date with the entries. Run: npm run readme`);
  process.exit(1);
}
console.log(stale.length ? `Updated ${stale.join(' and ')}.` : 'README term lists are up to date.');
