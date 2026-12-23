// One small picture per word: the tile on the home page and the poster on the term page.
// Drawn by hand on a 100 × 100 grid, keyed by slug, inner SVG markup only.
//
// To draw one: show the idea at work, not a symbol for the field it comes from, and
// make it readable at 100 px. Use four colours, all from the theme: K ink, W white,
// S a shade of the ground, A one accent. The ground is the discipline's (--pic-<id>).
// A few large shapes, touching the edge if that helps; no outlines around everything.
// scripts/check-pictures.mjs fails the build if a term has no picture.

const K = 'var(--pic-ink)', W = 'var(--pic-paper)', S = 'var(--pic-shade)', A = 'var(--mark)';
/** rectangle */
const r = (x: number, y: number, w: number, h: number, f = K, q = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"/>`;
/** outlined rectangle */
const o = (x: number, y: number, w: number, h: number, s = K, q = 0, k = 4) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="none" stroke="${s}" stroke-width="${k}"/>`;
/** circle */
const c = (x: number, y: number, q: number, f = K) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"/>`;
/** stroked path */
const l = (d: string, s = K, k = 4, x = '') => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${k}" ${x}/>`;
/** filled path */
const p = (d: string, f = K) => `<path d="${d}" fill="${f}"/>`;
/** centred text */
const t = (s: string, x: number, y: number, z: number, f = K) => `<text x="${x}" y="${y}" font-size="${z}" font-weight="800" text-anchor="middle" fill="${f}">${s}</text>`;
const D = 'stroke-dasharray="5 5"';
/** repeat */
const n = (k: number, f: (i: number) => string) => Array.from({length:k},(_,i)=>f(i)).join('');
/** mouse pointer */
const pointer = (x: number, y: number) => `<path d="M${x} ${y}v21l5-5 4 9 5-2-4-9h7z" fill="${W}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`;

export const PICTURES: Record<string, string> = {
  'asymmetrical-balance': r(10,62,80,5)+p('M38 67l-10 17h20z')+c(28,40,22,W)+r(74,46,16,16,K),
  'bauhaus': r(0,50,50,50,K)+c(72,30,22,W)+p('M50 100L75 54l25 46z',A)+r(12,12,26,26,S),
  'bento-grid': r(12,12,48,48,W,5)+r(65,12,23,22,K,5)+r(65,39,23,21,A,5)+r(12,65,23,23,K,5)+r(40,65,48,23,S,5),
  'concentric-radius': p('M14 100V54a40 40 0 0 1 40-40h46v86z',W)+p('M34 100V54a20 20 0 0 1 20-20h46v66z')+l('M54 54L26 26',A,4)+c(54,54,4,A),
  'coyote-time': r(0,66,46,34)+l('M46 68h32',W,3,D)+p('M50 45q14-7 26-3l5-10 3 6 9 5-9 7-5 2-1 13h-5l-2-10-13 1-5 9h-5l3-13-13 5q3-9 12-12z')+c(84,42,1.6,W),
  'cumulative-layout-shift': r(14,12,72,8,W,2)+r(14,26,72,26,A,3)+o(24,34,40,14,S,4,3)+r(24,66,40,14,K,4)+l('M76 56v22m-7-8l7 8 7-8',K,4),
  'data-ink-ratio': r(16,56,12,30)+r(34,36,12,50)+r(52,46,12,40)+r(70,18,12,68,A)+l('M10 86h80',K,3),
  'deadlock-freedom': r(12,14,30,14,K,4)+r(72,12,14,30,W,4)+r(58,72,30,14,K,4)+r(14,58,14,30,W,4)+l('M46 21h20m-6-6l6 6-6 6M79 46v20m-6-6l6 6 6-6M54 79H34m6 6l-6-6 6-6M21 54V34m-6 6l6-6 6 6',A,4),
  'debounce': n(7,i=>r(12+i*7,46,3,16))+l('M60 54h12',K,3,'stroke-dasharray="3 3"')+r(76,18,12,66,W,3),
  'editorial-design': t('g',38,72,92,K)+r(70,16,20,3)+n(7,i=>r(70,26+i*8,i==6?12:20,3,S))+r(12,88,78,2),
  'empty-state': `<rect x="16" y="22" width="68" height="56" rx="6" fill="none" stroke="${K}" stroke-width="4" stroke-dasharray="8 6"/>`+c(50,50,14,W)+l('M50 43v14M43 50h14',K,4),
  'flat-design': r(14,20,72,60,W,6)+p('M14 70l22-24 16 16 12-12 22 24v0a6 6 0 0 1-6 6H20a6 6 0 0 1-6-6z')+c(66,36,8,A),
  'glassmorphism': c(36,38,24,A)+c(70,70,16,K)+`<rect x="30" y="32" width="56" height="42" rx="7" fill="${W}" fill-opacity=".62" stroke="${W}" stroke-width="2"/>`+r(38,42,26,4,K,2)+r(38,52,38,4,S,2),
  'graceful-degradation': p('M0 100V24h26v19h25v19h25v19h24v19z')+l('M10 14l78 56',W,4,D),
  'happy-talk': p('M12 18h76v48H42L28 82V66H12z',W)+l('M22 32h56M22 42h50M22 52h30',S,4)+l('M18 60L84 24',A,5),
  'hitstop': c(26,50,22)+c(74,50,22,W)+p('M50 18l5 22 12-10-7 20 7 20-12-10-5 22-5-22-12 10 7-20-7-20 12 10z',A),
  'impact-frame': r(0,0,100,100)+p('M50 50L0 20V0h12zM50 50L38 0h18zM50 50L84 0h16v14zM50 50l50-14v20zM50 50l50 32v18H86zM50 50l10 50H42zM50 50L16 100H0V84zM50 50L0 58V40z',W)+c(50,50,12,A),
  'information-scent': r(66,30,22,52)+c(82,57,2.5,W)+l('M8 74q8-14 16 0t16 0 16 0',W,4)+l('M12 58q7-10 14 0t14 0',S,4),
  'just-noticeable-difference': r(14,26,36,48,'color-mix(in srgb,var(--pic-ink) 42%,transparent)')+r(50,26,36,48,'color-mix(in srgb,var(--pic-ink) 48%,transparent)')+l('M50 14v8M50 78v8',W,4),
  'law-of-proximity': n(9,i=>c(18+i%3*11,28+(i/3|0)*11+11,4))+n(9,i=>c(62+i%3*11,28+(i/3|0)*11+11,4,W)),
  'leading-trim': t('Hx',50,72,58)+l('M8 30.5h84M8 72h84',W,3)+l('M8 14h84M8 88h84',S,2,'stroke-dasharray="4 4"'),
  'liveness': l('M80 50a30 30 0 1 1-9-21',K,7)+p('M60 24l22-6-4 22z')+l('M38 50l9 9 16-18',W,6),
  'local-first': o(16,18,36,64,K,6,5)+r(24,30,20,8,W,2)+r(24,42,20,8,W,2)+r(24,54,20,8,W,2)+`<path d="M66 62a9 9 0 0 1 1-18 11 11 0 0 1 20 3 8 8 0 0 1 0 15z" fill="none" stroke="${K}" stroke-width="3" stroke-dasharray="4 4"/>`,
  'measure': n(5,i=>r(20,38+i*9,i==4?34:60,4,i==4?S:K))+l('M20 16v14M80 16v14M20 23h60',W,4),
  'metadiscourse': p('M8 14h84v58H46L30 90V72H8z')+p('M22 24h56v36H50L40 70V60H22z',W)+p('M34 32h32v18H52l-6 6v-6H34z'),
  'modular-grid': n(16,i=>r(12+i%4*20,12+(i/4|0)*20,16,16,S))+r(12,12,36,36,W)+r(52,52,36,16)+r(12,72,16,16,A),
  'neo-brutalism': r(24,30,62,50)+`<rect x="14" y="20" width="62" height="50" fill="${W}" stroke="${K}" stroke-width="5"/>`+r(24,32,28,8,A)+r(24,48,40,6),
  'notan': r(50,0,50,100)+r(0,0,50,100,W)+p('M50 20a18 18 0 0 0 0 36z')+p('M50 20a18 18 0 0 1 0 36z',W)+p('M50 64h-24l24 22z')+p('M50 64h24l-24 22z',W),
  'optical-alignment': c(50,50,34)+p('M42 33l28 17-28 17z',W)+l('M50 8v84',A,2.5,'stroke-dasharray="4 3"'),
  'optimistic-ui': p('M46 80L18 50a17 17 0 0 1 28-20 17 17 0 0 1 28 20z')+c(72,70,16,W)+l('M72 61v10l6 4',K,4),
  'perceived-latency': p('M26 14h48v6L54 48v4l20 28v6H26v-6l20-28v-4L26 20z',W)+p('M36 28h28L50 47zM32 80l18-20 18 20z')+r(22,10,56,6)+r(22,84,56,6),
  'perceptual-uniformity': n(6,i=>`<rect x="${8+i*14}" y="24" width="14" height="52" fill="oklch(${.95-i*.14} .12 ${40+i*50})"/>`),
  'progressive-disclosure': r(18,16,64,16,K,3)+r(18,37,64,16,K,3)+r(10,58,80,28,W,3)+n(3,i=>r(47,[23,44,68][i],6,3,i==2?K:W))+l('M22 78h56',S,4),
  'read-your-writes': r(14,18,46,64,W,3)+l('M22 32h28M22 44h28',S,4)+l('M22 58h22',A,5)+p('M44 58l30-34 10 9-30 34-13 3z'),
  'roving-tabindex': n(4,i=>r(8+i*22,42,17,17,i==1?W:S,3))+o(25.5,37.5,26,26,K,6,4)+l('M60 78h22m-7-6l7 6-7 6M16 78h22M23 72l-7 6 7 6',K,4),
  'safe-triangle': r(8,14,36,72,W,4)+r(50,14,42,72,K,4)+n(4,i=>r(14,22+i*16,24,6,i==0?K:S,2))+p('M26 32L50 14v72z',A)+pointer(20,26),
  'signifier': r(24,8,52,92)+r(32,18,36,28,S)+r(60,54,8,22,W,2),
  'swiss-style': `<g transform="rotate(-32 50 50)">${r(-20,34,110,14)}${r(10,54,110,8,W)}${r(-20,68,70,20,A)}</g>`,
  'tabular-figures': n(3,i=>r(14+i*25,16,22,32,W)+r(14+i*25,52,22,32,W))+['1','0','1','8','4','6'].map((x,i)=>t(x,25+i%3*25,42+(i/3|0)*36,27)).join(''),
  'takahashi-method': r(8,18,84,58,W,2)+t('大',50,67,52)+r(46,76,8,14),
  'tonal-elevation': r(0,0,100,100)+r(14,30,62,60,'#3a342e',5)+r(24,20,62,56,'#6a625a',5)+r(36,30,40,30,'#b0a89f',4),
  'touch-target': `<circle cx="50" cy="50" r="36" fill="${S}" stroke="${K}" stroke-width="3" stroke-dasharray="6 5"/>`+r(42,42,16,16,W,3)+l('M46 50h8M50 46v8',K,2.5),
  'type-scale': t('A',16,82,20)+t('A',38,82,38)+t('A',72,82,68,W),
  'vacuously-true': l('M22 30v52h56V30',K,6)+l('M36 48l11 12 26-38',W,8),
  'widows-and-orphans': r(14,20,72,8)+r(14,34,66,8)+r(14,48,72,8)+r(14,66,13,8,A),
  'idempotency-key': c(26,50,16)+c(26,50,6,A)+r(40,46,48,8)+r(70,54,6,12)+r(80,54,6,9)+l('M56 18l12 14M72 14v16M88 18L76 32',W,4),
  'grapheme-cluster': o(10,20,80,60,K,8,4)+c(34,46,14,W)+c(66,46,14)+c(50,62,11,A)+l('M29 46h2M37 46h2',K,3),
  'row-level-security': n(5,i=>r(12,14+i*15,76,11,i==2?W:S,2))+c(22,49.5,3)+l('M74 49l4 4 6-8',K,3.5),
  'prompt-injection': r(18,10,56,78,W,3)+n(5,i=>r(26,20+i*13,40,5,i==3?A:S))+p('M94 50L74 58v-5H50v14h24v-5z'),
  'specification-gaming': l('M4 50h88',S,3)+c(66,42,26,W)+c(66,42,17)+c(66,42,8,A)+l('M20 80l42-34',K,4)+p('M14 76l12-1 1 12-9 4z')+l('M66 42l-6 5',K,4),
  'data-leakage': r(10,14,42,34,W,3)+r(48,58,42,30,K,3)+l('M42 48v22h14',A,6)+r(56,68,18,12,A),
  'positive-predictive-value': n(49,i=>c(17+i%7*11,17+(i/7|0)*11,3.8,i==17?A:[4, 20, 30, 38, 43].includes(i)?W:S)),
  'optional-stopping': l('M8 34h84',W,3,D)+l('M8 76l10-10 9 8 10-20 9 12 10-22 9 10 8-20',K,4.5)+c(74,32,7,A),
  'largest-remainder-method': n(3,i=>n([3,2,1][i],j=>r(14+i*26,72-j*16,20,13)))+r(14,35,20,2,W)+r(40,46,20,7,W)+r(66,58,20,11,A),
  'absolute-risk-reduction': o(20,12,24,76,K,0,3)+o(56,12,24,76,K,0,3)+r(20,76,24,12,W)+r(56,82,24,6,A),
  'real-value': c(28,40,22,W)+c(63,49,13,W)+c(85,56,6,W)+t('1',28,49,26)+t('1',63,55,16)+l('M6 72h88',K,4),
  'margin-vs-markup': r(12,40,50,20)+r(62,40,26,20,A)+l('M12 32V24h50v8',W,4)+l('M12 68v8h76v-8',K,4),
  'compound-annual-growth-rate': n(4,i=>r(14+i*19,[66,44,58,26][i],13,[18,40,26,58][i],i%3?S:K))+l('M20 62Q52 56 78 22',A,5)+l('M10 86h80',K,3),
  'shepardizing': r(12,14,32,42,W,2)+r(56,14,32,42,W,2)+r(34,50,32,40,K,2)+l('M18 24h20M18 32h20M62 24h20M62 32h20',S,4)+l('M60 48l24-30',A,6)+l('M42 62h16M42 70h16',W,3),
  'frame-rate-independence': r(0,74,100,26)+l('M12 74Q50 4 88 74',S,3)+n(5,i=>{const u=i/4;return c(12+76*u,66-140*u*(1-u)+(i%4?4:0),7)})+n(17,i=>{const u=i/16;return c(12+76*u,87,2.2,W)})+n(5,i=>r(10+76*i/4,82,4,10,A)),
  'hysteresis': l('M8 82h48q8 0 8-10V28q0-10 8-10h20',K,6)+l('M36 82V28q0-10 8-10h28',W,6)+p('M57 52h14l-7-11zM29 46h14l-7 11z',A),
  'semi-implicit-euler': c(50,50,8,A)+l('M50 22a28 28 0 1 1-.1 0',K,5)+l('M50 22c24 0 40 14 40 32s-14 38-42 38S4 72 4 46 24 6 52 6',W,3,D),
  'zipper-noise': l('M6 80h11V66h11V52h11V38h11V52h11V66h11V80h20',K,5)+l('M6 72q20 0 32-28t24 0 32 28',W,3.5),
  'subtitle-reading-speed': r(6,16,88,60)+p('M34 60q0-20 16-20t16 20z',S)+c(50,34,9,S)+r(18,54,64,6,W)+r(30,64,40,6,W)+l('M6 86h88',S,4)+l('M6 86h34',A,4),
  'overhang-angle': r(30,40,16,50)+p('M46 58V16h42z',W)+n(5,i=>r(30,42+i*10,16,2,S))+l('M46 58h26',K,2.5,'stroke-dasharray="4 3"')+l('M62 58a16 16 0 0 0-5-11',A,4),
};
