// House rule: quiet layers are just-noticeable, the same in both modes, and
// text stays readable. Reads the light-dark() pairs in the theme file and fails
// if a rule below breaks. See docs/THEMING.md and the just-noticeable-difference entry.
//
// ΔE is CIE 1976 ΔE*ab, where about 2.3 is one just-noticeable difference (JND).
// Contrast is the WCAG ratio.
import { readFileSync } from 'node:fs';

const JND = 2.3;
const THEME = 'src/styles/themes/default.css';
const css = readFileSync(THEME, 'utf8');
const global = readFileSync('src/styles/global.css', 'utf8');

const tokens = {};
for (const m of css.matchAll(/--([\w-]+):\s*light-dark\((#[0-9a-fA-F]{6}),\s*(#[0-9a-fA-F]{6})\)/g)) tokens[m[1]] = [m[2], m[3]];

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const luminance = (hex) => { const [r, g, b] = rgb(hex).map(lin); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const lab = (hex) => {
  const [r, g, b] = rgb(hex).map(lin);
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  const X = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), Y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), Z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883);
  return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)];
};
const dE = (a, b) => { const A = lab(a), B = lab(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); };
const contrast = (a, b) => { const [lo, hi] = [luminance(a), luminance(b)].sort((x, y) => x - y); return (hi + 0.05) / (lo + 0.05); };
// color-mix(in srgb, a p%, b): straight sRGB interpolation, as the browser does it.
const mix = (a, b, p) => '#' + rgb(a).map((x, i) => Math.round(x * p + rgb(b)[i] * (1 - p)).toString(16).padStart(2, '0')).join('');

const problems = [];
const need = (ok, msg) => { if (!ok) problems.push(msg); };
const get = (name, mode) => {
  const t = tokens[name];
  if (!t) { problems.push(`--${name} is missing or is not light-dark(#rrggbb, #rrggbb)`); return '#000000'; }
  return t[mode];
};
const MODES = ['light', 'dark'];
const fields = Object.keys(tokens).filter((k) => /^field-.+-tint$/.test(k)).map((k) => k.slice(6, -5));

// The breadcrumb hover: the tint fading toward the page (global.css).
const hover = global.match(/\.crumbs a:hover\{[^}]*background:color-mix\(in srgb,var\(--bg\) (\d+)%,var\(--tint\)\)/);
need(hover, 'global.css: .crumbs a:hover must set background:color-mix(in srgb,var(--bg) N%,var(--tint)), so this check can measure it');
const fade = hover ? Number(hover[1]) / 100 : 0;

const table = [];
for (const [i, mode] of MODES.entries()) {
  const bg = get('bg', i), soft = get('soft', i), hair = get('hair', i);
  const row = (what, a, b) => { const d = dE(a, b); table.push(`${mode.padEnd(5)} ${what.padEnd(34)} ΔE ${d.toFixed(2)}`); return d; };
  // 1. Every quiet layer is at least one JND from what it sits on.
  for (const [name, d] of [['soft on bg', row('--soft on --bg', soft, bg)], ['hair on bg', row('--hair on --bg', hair, bg)], ['hair on soft', row('--hair on --soft', hair, soft)], ['sky on bg', row('--sky on --bg', get('sky', i), bg)]])
    need(d >= JND, `${mode}: ${name} is ΔE ${d.toFixed(2)}, under one JND (${JND})`);
  for (const f of fields) {
    const tint = get(`field-${f}-tint`, i), acc = get(`field-${f}`, i);
    const d = row(`--field-${f}-tint on --bg`, tint, bg);
    need(d >= JND, `${mode}: --field-${f}-tint is ΔE ${d.toFixed(2)} from --bg, under one JND`);
    const ds = dE(tint, soft);
    need(ds >= JND, `${mode}: --field-${f}-tint is ΔE ${ds.toFixed(2)} from --soft, under one JND: the two would read as one`);
    // 4. The breadcrumb hover is seen, in every field.
    const h = mix(bg, tint, fade);
    const dh = dE(h, tint);
    need(dh >= JND, `${mode}: the ${f} breadcrumb hover changes ΔE ${dh.toFixed(2)}, under one JND`);
    // 5. Text: the accent on the page, on its tint and on the hover.
    for (const [on, c] of [['--bg', bg], [`its tint`, tint], ['the breadcrumb hover', h]]) {
      const r = contrast(acc, c);
      need(r >= 4.5, `${mode}: --field-${f} on ${on} is ${r.toFixed(2)}:1, under 4.5:1`);
    }
    const r = contrast(get('on-acc', i), acc);
    need(r >= 4.5, `${mode}: --on-acc on --field-${f} is ${r.toFixed(2)}:1, under 4.5:1`);
  }
  for (const name of ['ink', 'mute']) {
    const r = contrast(get(name, i), bg);
    need(r >= 4.5, `${mode}: --${name} on --bg is ${r.toFixed(2)}:1, under 4.5:1`);
  }
  // The "pass" green is text too: on the page, on the quiet strip under a figure, and on its own badge.
  const good = get('good', i);
  for (const [on, c] of [['--bg', bg], ['--soft', soft], ['its own 14% badge', mix(good, bg, 0.14)]]) {
    const r = contrast(good, c);
    need(r >= 4.5, `${mode}: --good on ${on} is ${r.toFixed(2)}:1, under 4.5:1`);
  }
}

// 2. A layer looks as strong in dark mode as in light: within one JND.
for (const name of ['soft', 'hair', 'sky']) {
  const [l, d] = [0, 1].map((i) => dE(get(name, i), get('bg', i)));
  need(Math.abs(l - d) <= JND, `--${name} is ΔE ${l.toFixed(2)} in light mode but ${d.toFixed(2)} in dark: set the dark value to match`);
}
// 3. Every field's tint plays the same part, so all of them, in both modes, sit within one JND of each other.
const tintD = fields.flatMap((f) => [0, 1].map((i) => ({ f, mode: MODES[i], d: dE(get(`field-${f}-tint`, i), get('bg', i)) })));
if (tintD.length) {
  const lo = tintD.reduce((a, b) => (b.d < a.d ? b : a)), hi = tintD.reduce((a, b) => (b.d > a.d ? b : a));
  need(hi.d - lo.d <= JND, `field tints range from ΔE ${lo.d.toFixed(2)} (${lo.f}, ${lo.mode}) to ${hi.d.toFixed(2)} (${hi.f}, ${hi.mode}): keep them within one JND (${JND}) of each other`);
}

if (process.argv.includes('--table')) console.log(table.join('\n'));
if (problems.length) {
  console.error(`${THEME} breaks the contrast rules (docs/THEMING.md):\n- ` + problems.join('\n- '));
  process.exit(1);
}
console.log(`Theme contrast OK: ${fields.length} fields, both modes.`);
