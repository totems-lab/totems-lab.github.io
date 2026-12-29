// Reads the blog posts in posts/*.md. A mistake in a post stops the build with a message.
import fs from 'node:fs';
import path from 'node:path';

// Kinds of post: the name shown, the colour, and the drawing used when a post names none.
export const kindsOfPost = {
  paper: ['Paper explained', 'tan', 'wave'], dataset: ['Dataset story', 'teal', 'phones'],
  idea: ['Idea explained', 'mist', 'eye'], news: ['News', 'khaki', 'web'],
};
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const curly = s => s.replace(/(^|[\s(\[*])"/g, '$1“').replace(/"/g, '”').replace(/(\w)'/g, '$1’').replace(/'/g, '‘');
const text = s => esc(curly(s)).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*(.+?)\*/g, '<em>$1</em>');
const inline = s => s.split(/(\[[^\]]+\]\([^)\s]+\))/).map(p => { const m = p.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/); if (!m) return text(p); if (!/^(https:\/\/|\/)/.test(m[2])) throw new Error(`link must start with https:// or /: ${m[2]}`); return `<a href="${esc(m[2])}">${text(m[1])}</a>`; }).join('');

// Special blocks, written as ::: name, then one line for each item with its parts separated by |, then :::
const blocks = {
  // ::: bars Title | what the line at 50 means (optional)      then: label | value from 0 to 100 | note (optional; a note marks the bar)
  bars([title, line], rows) { return `<figure class="bars wide"><figcaption>${inline(title)}</figcaption><dl>${rows.map(([l, v, note]) => { if (!(+v >= 0 && +v <= 100)) throw new Error(`a bar needs a value from 0 to 100: ${l}`); return `<div${note ? ' class="mark"' : ''}><dt>${inline(l)}${note ? `<small>${inline(note)}</small>` : ''}</dt><dd><i style="width:${+v}%"></i><b>${v}</b></dd></div>`; }).join('')}</dl>${line ? `<p class="half"><span>${inline(line)}</span></p>` : ''}</figure>`; },
  // ::: numbers                 then: number | what it means
  numbers(_, rows) { return `<dl class="numbers wide">${rows.map(([n, l]) => `<div><dt>${inline(l)}</dt><dd>${inline(n)}</dd></div>`).join('')}</dl>`; },
  // ::: cards                   then: drawing from art.mjs | title | text
  cards(_, rows, art, C) { return `<ul class="trio wide">${rows.map(([a, h, p], i) => { if (!Object.hasOwn(art, a)) throw new Error(`no drawing called "${a}" in art.mjs`); return `<li>${art[a](C[['teal', 'khaki', 'tan', 'mist'][i % 4]])}<h3>${inline(h)}</h3><p>${inline(p)}</p></li>`; }).join('')}</ul>`; },
  // ::: note Title              then: text
  note([title], rows) { return `<aside class="note"><h3>${inline(title)}</h3>${rows.map(r => `<p>${inline(r.join('|'))}</p>`).join('')}</aside>`; },
};
const cut = l => l.split('|').map(s => s.trim());

// The part of Markdown the posts use: headings, paragraphs, lists, quotes, tables, bold, italic and links.
function html(md, art, C, contents = []) {
  return md.trim().split(/\n{2,}/).map(b => {
    const lines = b.split('\n'), every = re => lines.every(l => re.test(l)), items = re => lines.map(l => `<li>${inline(l.replace(re, ''))}</li>`).join('');
    if (/^:::/.test(b)) { const [, name, rest] = lines[0].match(/^::: ?(\w+) ?(.*)$/) ?? []; if (!Object.hasOwn(blocks, name ?? '') || lines.at(-1) !== ':::' || lines.length < 3) throw new Error(`write a block as "::: ${Object.keys(blocks).join(' or ')}", its lines, then ":::", with no empty line inside: ${lines[0]}`); return blocks[name](cut(rest), lines.slice(1, -1).map(cut), art, C); }
    if (/^## /.test(b) && lines.length === 1) { const h = b.slice(3), id = h.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); if (contents.some(c => c[0] === id)) throw new Error(`two headings are the same: ${h}`); contents.push([id, inline(h)]); return `<h2 id="${id}">${inline(h)}</h2>`; }
    if (/^#{2,3} /.test(b) && lines.length === 1) { const n = b.indexOf(' '); return `<h${n}>${inline(b.slice(n + 1))}</h${n}>`; }
    if (/^#/.test(b)) throw new Error(`use ## or ### for headings, with an empty line after: ${lines[0]}`);
    if (every(/^- /)) return `<ul>${items(/^- /)}</ul>`;
    if (every(/^\d+\. /)) return `<ol>${items(/^\d+\. /)}</ol>`;
    if (every(/^> ?/)) return `<blockquote><p>${inline(lines.map(l => l.replace(/^> ?/, '')).join(' '))}</p></blockquote>`;
    if (every(/^\|.*\|$/) && /^[|\s:-]+$/.test(lines[1] ?? '')) { const row = (l, t) => `<tr>${l.slice(1, -1).split('|').map(c => `<${t}>${inline(c.trim())}</${t}>`).join('')}</tr>`; return `<div class="table"><table><thead>${row(lines[0], 'th')}</thead><tbody>${lines.slice(2).map(l => row(l, 'td')).join('')}</tbody></table></div>`; }
    return `<p>${inline(lines.join(' '))}</p>`;
  }).join('\n');
}

export function readPosts(dir, art, C, datasetIds) {
  const seen = new Set();
  return (fs.existsSync(dir) ? fs.readdirSync(dir) : []).filter(f => f.endsWith('.md')).map(f => {
    const stop = m => { throw new Error(`posts/${f}: ${m}`); };
    const name = f.match(/^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.md$/) ?? stop('name the file like 2026-12-29-short-title.md');
    const [, head, body] = fs.readFileSync(path.join(dir, f), 'utf8').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n([\s\S]+)$/) ?? stop('it must start with settings between two --- lines');
    const p = Object.fromEntries(head.split('\n').filter(Boolean).map(l => { const i = l.indexOf(':'); if (i < 1) stop(`cannot read the setting "${l}"`); return [l.slice(0, i).trim(), l.slice(i + 1).trim()]; }));
    for (const k of ['title', 'date', 'topic', 'summary', 'short']) if (!p[k]) stop(`"${k}" is missing`);
    if (p.date !== name[1] || Number.isNaN(Date.parse(p.date))) stop('the date must match the file name');
    if (!kindsOfPost[p.topic]) stop(`unknown topic "${p.topic}". Known: ${Object.keys(kindsOfPost).join(', ')}`);
    if (seen.has(name[2])) stop(`another post already uses the address "${name[2]}"`); seen.add(name[2]);
    p.art ||= kindsOfPost[p.topic][2]; if (!Object.hasOwn(art, p.art)) stop(`no drawing called "${p.art}" in art.mjs`);
    p.datasets = (p.datasets ?? '').split(',').map(s => s.trim()).filter(Boolean); for (const d of p.datasets) if (!datasetIds.has(d)) stop(`no dataset "${d}" on this site`);
    const parts = body.split(/\n## Sources\n/); if (parts.length !== 2 || !/\]\(https:\/\//.test(parts[1])) stop('it must end with "## Sources" and at least one link');
    const short = cut(p.short); if (short.length !== 3) stop('"short" needs three points separated by |');
    try { p.contents = []; Object.assign(p, { html: html(parts[0], art, C, p.contents), sources: html(parts[1], art, C), short: short.map(inline) }); } catch (e) { stop(e.message); }
    const [label, colour] = kindsOfPost[p.topic], words = parts[0].split(/\s+/).length;
    return { ...p, title: curly(p.title), summary: curly(p.summary), slug: name[2], url: `/blog/${name[2]}/`, label, colour, words, minutes: Math.max(1, Math.round(words / 220)), plain: parts[0],
      day: new Date(p.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) };
  }).sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}
