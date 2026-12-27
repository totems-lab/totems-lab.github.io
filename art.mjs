// Animated illustrations, 240 x 180. Colours come from the CINETONE poster for Inception; night, shade and line are darker tones of them.
// The drawings move with the CSS animations in style.css (classes starting with a-). Without motion, each one is complete as it stands.
export const C = { teal: '#889c9d', khaki: '#bbb691', tan: '#ccb290', mist: '#bec8d0', coal: '#5b5a5f', paper: '#f7f7f7', night: '#222225', shade: '#a98e6c' };
const svg = (bg, b) => `<svg viewBox="0 0 240 180" aria-hidden="true"><rect width="240" height="180" fill="${bg}"/>${b}</svg>`;
const g = (cls, b, extra = '') => `<g class="${cls}"${extra}>${b}</g>`;
const at = (x, y, b, more = '') => `<g transform="translate(${x} ${y}) ${more}">${b}</g>`;
const clue = 'fill="none" stroke="#f7f7f7" stroke-width="3" stroke-dasharray="7 5"';
let id = 0;
const clip = (shape, b) => { const k = `c${id++}`; return `<clipPath id="${k}">${shape}</clipPath><g clip-path="url(#${k})">${b}</g>`; };

// move: class for the eyes, nose and mouth. inner: drawn between the skin and the features.
function face(x, y, s = 1, { move = 'a-turn', inner = '', body = true, blink = true, style = '' } = {}) {
  return at(x, y, `${body ? `<path d="M-62 100C-60 62-34 56-16 52V30H16V52C34 56 60 62 62 100Z" fill="${C.paper}"/><path d="M-16 30H16V54Q0 68-16 54Z" fill="${C.shade}"/>` : ''}
<path d="M-36-12C-38-54 38-54 36-12C36 22 18 44 0 44S-36 22-36-12Z" fill="${C.tan}"/><path d="M8-42C30-40 37-28 36-12C36 22 18 44 0 44C18 30 24-4 8-42Z" fill="${C.shade}" opacity=".6"/>${inner}
${g(move, `<path d="M-23-15q7-5 14 0M9-15q7-5 14 0" fill="none" stroke="${C.night}" stroke-width="3" stroke-linecap="round"/><g class="${blink ? 'a-blink' : ''}"><circle cx="-16" cy="-5" r="3.4" fill="${C.night}"/><circle cx="16" cy="-5" r="3.4" fill="${C.night}"/></g><path d="M1-4L-4 12H3" fill="none" stroke="${C.night}" stroke-width="2" stroke-linejoin="round" opacity=".6"/><path d="M-11 24q11 7 22 0" fill="none" stroke="${C.night}" stroke-width="3" stroke-linecap="round"/>`, style)}
<path d="M-39 0C-48-62 46-68 39 0C35-14 32-24 22-30C2-22-24-24-30-26C-35-18-36-8-39 0Z" fill="${C.night}"/>`, `scale(${s})`);
}
const roll = (x, y, w, h) => { let p = ''; for (let i = -h; i < w + 16; i += 8) p += `M${x + i} ${y}l${h * .12} ${h}`; return clip(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`, g('a-roll', `<path d="${p}" stroke="${C.night}" stroke-width="1.6" opacity=".5"/>`)); };
const portrait = () => `<rect x="42" y="60" width="52" height="66" fill="${C.teal}"/>${clip('<rect x="42" y="60" width="52" height="66"/>', face(68, 91, .5, { move: '', blink: false }))}`;
function card({ photo = '', field = '', over = '' } = {}) {
  let w = ''; for (let i = 0; i < 9; i++) w += `<path d="M36 ${46 + i * 11}q21-16 42 0t42 0t42 0t42 0" fill="none" stroke="${C.mist}" stroke-width="1.5"/>`;
  const bar = (y, wd, h = 5) => `<rect x="108" y="${y}" width="${wd}" height="${h}" rx="2" fill="${C.coal}"/>`;
  return `<rect x="34" y="38" width="180" height="116" rx="9" fill="${C.night}" opacity=".3"/><rect x="28" y="30" width="184" height="116" rx="9" fill="${C.paper}"/>${w}<path d="M28 48V39a9 9 0 0 1 9-9H203a9 9 0 0 1 9 9V48Z" fill="${C.night}"/>${portrait()}${photo}${bar(62, 66, 7)}${bar(80, 86)}${field || bar(96, 74)}${bar(112, 52)}<circle cx="190" cy="124" r="11" fill="${C.tan}"/><circle cx="190" cy="124" r="6" fill="${C.khaki}"/>${over}`;
}
const frames = (moves, box) => [0, 1, 2].map(i => at(12 + i * 74, 44, `<rect width="68" height="92" fill="${C.mist}"/>${clip('<rect width="68" height="92"/>', face(34, 48, .66, { move: moves[i], blink: false }))}<rect width="68" height="92" fill="none" stroke="${C.night}" stroke-width="3"/>${g('a-step', `<rect width="68" height="92" ${box}/>`, ` style="animation-delay:${i * 2 - 6}s"`)}`)).join('');
const TOP = `<path d="M-2-86Q0-89 2-86L3-52C5-42 36-40 36-28C36-16 8-14 0 0C-8-14-36-16-36-28C-36-40-5-42-3-52Z" fill="${C.paper}"/><path d="M0-88Q1-88 2-86L3-52C5-42 36-40 36-28C36-16 8-14 0 0C8-14 18-18 18-28C18-38 1-40 0-52Z" fill="${C.tan}"/><path d="M-36-28C-30-20 30-20 36-28C36-16 8-14 0 0C-8-14-36-16-36-28Z" fill="${C.teal}"/>`;
const blocks = [[8, 34, 70], [46, 30, 104], [80, 40, 58], [124, 32, 118], [160, 38, 82], [202, 32, 100]];
const town = (cls = '') => blocks.map(([x, w, h], i) => g(cls, `<rect x="${x}" y="${180 - h}" width="${w}" height="${h}" fill="${i % 2 ? C.night : C.coal}"/>${[0, 1, 2, 3].map(k => 180 - h + 14 + k * 20 < 172 ? `<rect class="a-window" style="animation-delay:${-(i * 1.7 + k * 2.3) % 6}s" x="${x + 7 + (k % 2) * 11}" y="${180 - h + 12 + k * 20}" width="6" height="9" fill="${C.tan}"/>` : '').join('')}`, ` style="animation-delay:${i * .25}s"`)).join('');
const wavy = (y, a, l, col) => `<path d="M-${l * 2} ${y}${`q${l / 4}-${a} ${l / 2} 0t${l / 2} 0`.repeat(Math.ceil(300 / l) + 2)}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;

export const art = {
  // Real: turns its head and blinks.
  live: bg => svg(bg, face(120, 88, 1.15)),
  // The whole sheet tilts, the face on it never moves.
  print: bg => { let d = ''; for (let y = -62; y < 66; y += 9) for (let x = -52; x < 54; x += 9) d += `<circle cx="${x}" cy="${y}" r="1.4"/>`;
    return svg(bg, at(120, 92, g('a-tilt', `<path d="M-62-74H42L62-54V76H-62Z" fill="${C.paper}"/><rect x="-54" y="-66" width="108" height="134" fill="${C.mist}"/>${face(0, 0, .82, { body: false, move: '', blink: false })}<path d="M-44 68C-40 46-24 42 0 42S40 46 44 68Z" fill="${C.teal}"/><g fill="${C.night}" opacity=".4">${d}</g><path d="M42-74V-54H62Z" fill="${C.khaki}"/>`))); },
  // It moves, behind rolling screen lines.
  replay: bg => svg(bg, `<rect x="56" y="6" width="124" height="186" rx="16" fill="${C.night}"/><rect x="64" y="20" width="108" height="170" rx="4" fill="${C.mist}"/>${clip('<rect x="64" y="20" width="108" height="170"/>', face(118, 98, .86, { move: 'a-turn a-stiff' }))}${roll(64, 20, 108, 170)}<rect x="74" y="164" width="88" height="5" rx="2" fill="${C.night}" opacity=".4"/>${g('a-type', `<rect x="74" y="164" width="88" height="5" rx="2" fill="${C.paper}"/>`)}`),
  // The mask is lifted off someone else.
  mask: bg => svg(bg, face(120, 88, 1.15) + g('a-lift', `<path d="M82 60Q120 42 158 60Q164 112 120 140Q76 112 82 60Z" fill="${C.mist}"/><path d="M122 51Q146 53 158 60Q164 112 120 140Q146 104 122 51Z" fill="${C.teal}"/><path d="M82 60Q120 42 158 60Q164 112 120 140Q76 112 82 60Z" ${clue}/><ellipse cx="102" cy="82" rx="10" ry="6" fill="${C.night}"/><ellipse cx="138" cy="82" rx="10" ry="6" fill="${C.night}"/><path d="M107 114h26" stroke="${C.night}" stroke-width="4" stroke-linecap="round"/>`)),
  // Another face slides in and is blended into place.
  swap: bg => svg(bg, face(120, 88, 1.15, { move: 'a-slide', inner: g('a-slide', `<path d="M-27-20Q0-32 27-20Q31 16 0 35Q-31 16-27-20Z" fill="#e6d6bf"/><path class="a-march" d="M-27-20Q0-32 27-20Q31 16 0 35Q-31 16-27-20Z" ${clue}/>`) })),
  jitter: bg => svg(bg, frames(['a-jitter', 'a-jitter', 'a-jitter'], clue)),
  // A scan passes and finds nothing wrong.
  card: bg => svg(bg, card({ over: g('a-scan', `<path d="M22 30H218" stroke="${C.night}" stroke-width="3"/>`) + g('a-ok', `<circle cx="206" cy="34" r="17" fill="${C.night}"/><path d="M198 34l6 6 11-12" fill="none" stroke="${C.paper}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`) })),
  cardphoto: bg => svg(bg, card({ photo: g('a-drop', `<g transform="rotate(5 68 93)"><rect x="40" y="57" width="58" height="72" fill="${C.khaki}"/><g transform="translate(136 0) scale(-1 1)">${portrait()}</g><rect x="38" y="55" width="62" height="76" fill="none" stroke="${C.night}" stroke-width="3" stroke-dasharray="7 5" class="a-march"/></g>`) })),
  cardtext: bg => svg(bg, card({ field: `<rect x="103" y="89" width="100" height="19" fill="${C.khaki}"/>${g('a-type', `<rect x="108" y="94" width="86" height="9" rx="1" fill="${C.night}"/>`)}<rect x="103" y="89" width="100" height="19" fill="none" stroke="${C.night}" stroke-width="2.5" stroke-dasharray="6 4" class="a-march"/>` })),
  cardscreen: bg => svg(bg, `<rect x="8" y="12" width="224" height="152" rx="12" fill="${C.night}"/><rect x="18" y="22" width="204" height="132" rx="4" fill="${C.teal}"/>${card()}${roll(18, 22, 204, 132)}`),

  // Totems
  eye: bg => svg(bg, face(104, 88, 1.15) + g('a-look', `<circle cx="140" cy="72" r="29" fill="${C.paper}"/>${[0, 1, 2, 3, 4].map(i => [0, 1, 2, 3, 4].map(j => `<circle cx="${124 + i * 8}" cy="${56 + j * 8}" r="${(i + j) % 2 ? 3 : 1.6}" fill="${C.coal}"/>`).join('')).join('')}<circle cx="140" cy="72" r="29" fill="none" stroke="${C.night}" stroke-width="6"/><path d="M161 93L186 120" stroke="${C.night}" stroke-width="10" stroke-linecap="round"/>`)),
  time: bg => svg(bg, frames(['a-turn', 'a-turn', 'a-turn'], `fill="none" stroke="${C.paper}" stroke-width="6"`)),
  wave: bg => svg(bg, g('a-wave', wavy(58, 44, 120, C.night)) + g('a-wave a-fast', wavy(122, 34, 30, C.coal)) + `<path d="M0 92H240" stroke="${C.night}" opacity=".25" stroke-width="2" stroke-dasharray="4 6"/>`),
  both: bg => svg(bg, `${g('a-left', `<circle cx="92" cy="90" r="50" fill="${C.teal}"/>`)}${g('a-right', `<circle cx="148" cy="90" r="50" fill="${C.tan}" style="mix-blend-mode:multiply"/>`)}${g('a-ok', `<path d="M106 90l10 11 20-23" fill="none" stroke="${C.night}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`)}`),
  doc: bg => { let t = ''; for (let i = 0; i < 24; i++) { const x = 48 + (i % 6) * 25, y = 38 + Math.floor(i / 6) * 27; t += i === 15 ? g('a-odd', `<rect x="${x}" y="${y}" width="21" height="23" fill="${C.night}"/>`) : `<rect x="${x}" y="${y}" width="21" height="23" fill="${[C.mist, C.tan, C.khaki][i % 3]}" opacity=".75"/>`; }
    return svg(bg, `<rect x="36" y="26" width="170" height="130" rx="6" fill="${C.paper}"/>${t}${g('a-scan', `<path d="M28 30H214" stroke="${C.night}" stroke-width="3"/>`)}`); },

  // Datasets
  // A printed photo with the eyes cut out: the paper is still, the real eyes behind it move and blink.
  cutphoto: bg => svg(bg, at(120, 92, `<path d="M-66-78H50L66-60V80H-66Z" fill="${C.paper}"/><rect x="-57" y="-69" width="114" height="140" fill="${C.mist}"/>${face(0, 2, .95, { body: false, move: '', blink: false })}<path d="M-50 71C-46 50-26 46 0 46S46 50 50 71Z" fill="${C.teal}"/>${[-15.2, 15.2].map(x => `<ellipse cx="${x}" cy="-3" rx="11" ry="7.5" fill="${C.paper}"/>`).join('')}${g('a-turn', `<g class="a-blink"><circle cx="-15.2" cy="-3" r="5" fill="${C.night}"/><circle cx="15.2" cy="-3" r="5" fill="${C.night}"/></g>`)}${[-15.2, 15.2].map(x => `<ellipse cx="${x}" cy="-3" rx="12" ry="8.5" fill="none" stroke="${C.night}" stroke-width="2" stroke-dasharray="4 3"/>`).join('')}`)),
  // One person, two cameras.
  devices: bg => svg(bg, `<rect x="18" y="38" width="130" height="92" rx="6" fill="${C.night}"/><rect x="24" y="44" width="118" height="78" fill="${C.mist}"/>${clip('<rect x="24" y="44" width="118" height="78"/>', face(83, 82, .62))}<path d="M6 134H160L152 144H14Z" fill="${C.coal}"/><rect x="168" y="34" width="58" height="110" rx="9" fill="${C.night}"/><rect x="173" y="44" width="48" height="90" fill="${C.tan}"/>${clip('<rect x="173" y="44" width="48" height="90"/>', face(197, 88, .48))}${g('a-step', `<rect x="24" y="44" width="118" height="78" ${clue}/>`, ' style="animation-delay:-6s;animation-duration:4s"')}${g('a-step', `<rect x="173" y="44" width="48" height="90" ${clue}/>`, ' style="animation-delay:-4s;animation-duration:4s"')}`),
  // Six phones record in turn.
  phones: bg => svg(bg, [0, 1, 2, 3, 4, 5].map(i => { const x = 18 + (i % 3) * 72, y = 8 + Math.floor(i / 3) * 86; return `<rect x="${x}" y="${y}" width="60" height="78" rx="8" fill="${C.night}"/><rect x="${x + 5}" y="${y + 7}" width="50" height="64" fill="${[C.mist, C.khaki, C.paper, C.tan, C.mist, C.khaki][i]}"/>${clip(`<rect x="${x + 5}" y="${y + 7}" width="50" height="64"/>`, face(x + 30, y + 40, .42, { style: ` style="animation-delay:${-i}s"` }))}<circle class="a-node" style="animation-delay:${i * .42 - 6}s" cx="${x + 48}" cy="${y + 15}" r="4" fill="${C.night}"/>`; }).join('')),
  // Many people, many looks.
  many: bg => { const T = [C.mist, C.khaki, C.tan, C.teal, C.paper], S = [C.tan, '#8d6f52', '#e0c9a8', '#6b523c']; let o = ''; for (let i = 0; i < 40; i++) { const x = 4 + (i % 8) * 29, y = 18 + Math.floor(i / 8) * 29; o += `<g class="a-pop" style="animation-delay:${((i * 7) % 40) * .06 - 6}s"><rect x="${x}" y="${y}" width="27" height="27" fill="${T[(i * 3 + (i >> 3)) % 5]}"/><path d="M${x + 4} ${y + 27}q9.5-11 19 0Z" fill="${C.night}" opacity=".6"/><circle cx="${x + 13.5}" cy="${y + 12}" r="7" fill="${S[(i * 5 + (i >> 2)) % 4]}"/><path d="M${x + 6.5} ${y + 12}a7 7 0 0 1 14 0q-7-6-14 0Z" fill="${C.night}"/></g>`; } return svg(bg, o); },
  // One real face, five different manipulations of it.
  five: bg => svg(bg, `${face(72, 88, .95)}${[0, 1, 2, 3, 4].map(i => { const x = [150, 194, 150, 194, 172][i], y = [14, 14, 68, 68, 122][i]; return g('a-pop', `<rect x="${x}" y="${y}" width="38" height="48" fill="${[C.mist, C.tan, C.paper, C.teal, C.khaki][i]}" stroke="${C.night}" stroke-width="2"/>${clip(`<rect x="${x + 1}" y="${y + 1}" width="36" height="46"/>`, face(x + 19, y + 24, .36, { move: 'a-jitter', blink: false, inner: `<path d="M-27-20Q0-32 27-20Q31 16 0 35Q-31 16-27-20Z" fill="${['#e6d6bf', '#8d6f52', '#c9a27a', '#f0e2cd', '#6b523c'][i]}"/>` }))}`, ` style="animation-delay:${i * .5 - 6}s"`); }).join('')}`),
  // Two actors trade faces.
  actors: bg => { const P = 'M-27-20Q0-32 27-20Q31 16 0 35Q-31 16-27-20Z'; return svg(bg, `${face(66, 88, .95, { blink: false, move: '' })}${face(174, 88, .95, { blink: false, move: '' })}${at(66, 88, `<path d="${P}" fill="${C.tan}"/>${g('a-trade', `<path d="${P}" fill="#e6d6bf" stroke="${C.paper}" stroke-width="2.5" stroke-dasharray="6 4"/><circle cx="-14" cy="-5" r="3.4" fill="${C.night}"/><circle cx="14" cy="-5" r="3.4" fill="${C.night}"/><path d="M-10 20q10 7 20 0" fill="none" stroke="${C.night}" stroke-width="3" stroke-linecap="round"/>`)}`, 'scale(.95)')}${at(174, 88, `<path d="${P}" fill="${C.tan}"/>${g('a-trade a-back', `<path d="${P}" fill="#8d6f52" stroke="${C.paper}" stroke-width="2.5" stroke-dasharray="6 4"/><circle cx="-14" cy="-5" r="3.4" fill="${C.night}"/><circle cx="14" cy="-5" r="3.4" fill="${C.night}"/><path d="M-10 24h20" fill="none" stroke="${C.night}" stroke-width="3" stroke-linecap="round"/>`)}`, 'scale(.95)')}`); },
  // A crowd, in which the fakes light up.
  crowd: bg => { let o = ''; for (let i = 0; i < 84; i++) { const r = Math.floor(i / 14), x = 6 + (i % 14) * 17.5 + (r % 2) * 8, y = 34 + r * 25, fake = (i * 11) % 9 > 1; o += `<path d="M${x - 9} ${y + 20}q9-16 18 0Z" fill="${C.night}"/><circle cx="${x}" cy="${y}" r="6.5" fill="${C.night}"/>${fake ? `<circle class="a-window" style="animation-delay:${-((i * 17) % 60) / 10}s" cx="${x}" cy="${y}" r="4.5" fill="${C.paper}"/>` : ''}`; } return svg(bg, o); },
  // A video playing in a web page.
  web: bg => svg(bg, `<rect x="16" y="16" width="208" height="148" rx="8" fill="${C.night}"/><rect x="22" y="36" width="196" height="122" fill="${C.paper}"/>${[0, 1, 2].map(i => `<circle cx="${28 + i * 10}" cy="26" r="3" fill="${C.coal}"/>`).join('')}<rect x="60" y="21" width="150" height="10" rx="5" fill="${C.coal}"/><rect x="30" y="44" width="122" height="88" fill="${C.mist}"/>${clip('<rect x="30" y="44" width="122" height="88"/>', face(91, 86, .72, { move: 'a-turn a-stiff' }))}${g('a-type', `<rect x="30" y="127" width="122" height="5" fill="${C.night}"/>`)}<rect x="30" y="140" width="90" height="5" fill="${C.coal}"/><rect x="30" y="149" width="60" height="4" fill="${C.mist}"/>${[0, 1, 2].map(i => g('a-pop', `<rect x="162" y="${44 + i * 38}" width="48" height="30" fill="${[C.khaki, C.tan, C.teal][i]}"/><path d="M181 ${52 + i * 38}l12 7-12 7Z" fill="${C.night}"/>`, ` style="animation-delay:${i * .4 - 6}s"`)).join('')}`),
  // Forty tiles for forty methods, in four families.
  forty: bg => { let o = ''; for (let i = 0; i < 40; i++) { const f = i < 10 ? 0 : i < 23 ? 1 : i < 35 ? 2 : 3; o += `<rect class="a-pop" style="animation-delay:${i * .05 - 6}s" x="${10 + (i % 8) * 28}" y="${20 + Math.floor(i / 8) * 29}" width="24" height="25" rx="3" fill="${[C.night, C.paper, C.tan, C.teal][f]}"/>`; } return svg(bg, o); },

  // Philosophy
  dream: bg => svg(bg, g('a-float', `<g transform="translate(0 180) scale(1 -1)">${town()}</g>`)),
  reality: bg => svg(bg, `<circle class="a-sun" cx="176" cy="46" r="20" fill="${C.paper}"/>${town()}`),
  totem: bg => svg(bg, `<ellipse cx="120" cy="150" rx="52" ry="9" fill="${C.night}" opacity=".35"/>${at(120, 150, g('a-rock', TOP), 'scale(1.35)')}`),
  architect: bg => svg(bg, town('a-build')),
  team: (bg, line = C.night) => { const P = [[120, 40], [196, 84], [168, 146], [72, 146], [44, 84]]; let l = ''; P.forEach((a, i) => P.slice(i + 1).forEach(b => l += `M${a}L${b}`)); return svg(bg, `<path class="a-march" d="${l}" fill="none" stroke="${line}" stroke-width="2" stroke-dasharray="6 6"/>${P.map(([x, y], i) => `<circle class="a-node" style="animation-delay:${i * .5 - 6}s" cx="${x}" cy="${y}" r="17" fill="${[C.teal, C.tan, C.khaki, C.mist, C.coal][i]}" stroke="${C.night}" stroke-width="3"/>`).join('')}`); },
};

// The upside-down city above the landing page.
export function city(seed) {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const layer = (col, side, lit, lo, hi) => { let x = -20, o = '';
    while (x < 1620) { const w = 60 + r() * 60, h = (lo + r() * (hi - lo)) * (.4 + .8 * Math.abs(x + w / 2 - 800) / 800), k = r();
      o += `<path fill="${col}" d="M${x | 0} 0V${h | 0}h${w | 0}V0Z"/><path fill="${side}" d="M${(x + w * .7) | 0} 0V${h | 0}h${(w * .3) | 0}V0Z"/>`;
      if (k > .7) o += `<path fill="${col}" d="M${(x + w * .2) | 0} ${h | 0}v12h${(w * .6) | 0}v-12Z"/><path stroke="${col}" stroke-width="3" d="M${(x + w * .5) | 0} ${(h + 12) | 0}v22"/>`;
      if (lit) for (let y = h - 20; y > 4; y -= 17) for (let a = x + 9; a < x + w * .62; a += 14) if (r() > .62) o += `<rect class="${r() > .6 ? 'a-window' : ''}" style="animation-delay:-${(r() * 6).toFixed(1)}s" x="${a | 0}" y="${y | 0}" width="6" height="8" fill="${C.tan}"/>`;
      x += w; } return o; };
  return `<svg viewBox="0 0 1600 230" preserveAspectRatio="none" aria-hidden="true">${layer('#2c2c30', '#29292d', '', 110, 190)}${layer('#3b3a3f', '#333237', C.tan, 40, 130)}</svg>`;
}
