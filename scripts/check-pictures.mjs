// The site is a wall of pictures, so every term needs one. Fails if a term has no
// drawing in src/data/pictures.ts, or a discipline has no --pic-/--mark- colour.
// A drawing may come before its term.
import { readdirSync, readFileSync } from 'node:fs';
import { PICTURES } from '../src/data/pictures.ts';
import { DISCIPLINE_IDS } from '../src/data/taxonomy.ts';

const css = readFileSync('src/styles/themes/default.css', 'utf8');
const slugs = readdirSync('src/content/terms/en').filter((f) => f.endsWith('.mdx')).map((f) => f.slice(0, -4));
const problems = [
  ...slugs.filter((s) => !PICTURES[s]).map((s) => `${s}: no picture. Draw one in src/data/pictures.ts (the rules are at the top of that file)`),
  ...DISCIPLINE_IDS.flatMap((d) => [`--pic-${d}`, `--mark-${d}`]).filter((v) => !css.includes(`${v}:`)).map((v) => `${v} is missing from src/styles/themes/default.css`),
];
if (problems.length) {
  console.error('Picture check failed:\n- ' + problems.join('\n- '));
  process.exit(1);
}
console.log(`Pictures OK: ${slugs.length} terms.`);
