// Fails the build if Markdown emphasis leaked into a page as literal asterisks,
// e.g. "**优雅降级（graceful degradation）**本来" showing the stars instead of bold.
// Runs on the built HTML, so it also catches front matter and component strings.
// Code, scripts and styles are skipped: `a ** b` or a glob there is not Markdown.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = process.argv[2] ?? 'dist';
const skip = /<(script|style|code|pre|textarea)\b[\s\S]*?<\/\1>/gi;
const bad = [
  { re: /\*\*/, why: 'literal **' },
  { re: /(^|[^\w*])\*(?![\s*])[^*\n]{1,80}?(?<![\s*])\*(?![\w*])/, why: 'literal *emphasis*' },
];
const hits = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (name.endsWith('.html')) {
      const text = readFileSync(p, 'utf8').replace(skip, ' ').replace(/<[^>]*>/g, '\n');
      text.split('\n').forEach((line) => {
        for (const { re, why } of bad) {
          const m = line.match(re);
          if (m) hits.push(`${relative(root, p)}: ${why}: …${line.slice(Math.max(0, m.index - 20), m.index + 50).trim()}…`);
        }
      });
    }
  }
};
walk(root);
if (hits.length) {
  console.error('Raw Markdown emphasis in built pages. The asterisks did not become bold/emphasis:\n' + hits.join('\n'));
  console.error('Usually the closing ** sits next to punctuation and a letter; see CONTRIBUTING.md › Bold and emphasis.');
  process.exit(1);
}
console.log('No raw Markdown emphasis in built pages.');
