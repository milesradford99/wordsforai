// House rule: no italics. Fails if any source file asks for italic text.
// Emphasis in content (*text*) is allowed: global.css renders <em> upright.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const bad = [/font-style\s*:\s*(italic|oblique)/i, /font-style=["'](italic|oblique)/i, /<i>[^<\s]/, /<cite[\s>]/];
const hits = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(astro|css|mdx?|ts|mjs|js)$/.test(name))
      readFileSync(p, 'utf8').split('\n').forEach((line, i) => bad.some((re) => re.test(line)) && hits.push(`${p}:${i + 1}: ${line.trim()}`));
  }
};
walk('src');
if (hits.length) {
  console.error('Italics are not allowed. Use weight, the accent colour, underline or a tinted background instead:\n' + hits.join('\n'));
  process.exit(1);
}
console.log('No italics found.');
