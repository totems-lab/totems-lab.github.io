import fs from 'node:fs';
import path from 'node:path';
import { site, topics, totems } from './site.mjs';
import { art, city, C } from './art.mjs';
import { groups, kinds } from './datasets.mjs';
import { readPosts, kindsOfPost } from './blog.mjs';

const root = import.meta.dirname, OUT = path.join(root, 'docs');
const base = site.account ? `https://${site.account}.github.io` : '';
const github = site.account ? `https://github.com/${site.account}` : '';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const urls = [];
const posts = readPosts(path.join(root, 'posts'), art, C, new Set(groups.flatMap(g => g.items.map(d => d.id))));

fs.rmSync(OUT, { recursive: true, force: true }); // generated folder only
fs.cpSync(path.join(root, 'static'), OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

// data: facts about the page for search engines (schema.org), not shown to visitors.
function page(url, title, description, main, data, type = 'website') {
  if (!url.endsWith('.html')) urls.push(url);
  const full = title ? `${title} | ${site.name}` : `${site.name} | Face anti-spoofing, deepfakes and document forgery`;
  const nav = [['/philosophy/', 'Philosophy'], ['/research/', 'Research'], ['/datasets/', 'Datasets'], ['/totems/', 'Totems'], ['/blog/', 'Blog'], ['/community/', 'Community']];
  const file = url.endsWith('.html') ? path.join(OUT, url) : path.join(OUT, url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title><meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="${type}"><meta property="og:site_name" content="${site.name}">
${url === '/404.html' ? '<meta name="robots" content="noindex">' : base ? `<meta property="og:image" content="${base}/preview.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${site.name}: a spinning top under an upside-down city"><meta name="twitter:card" content="summary_large_image">
<meta property="og:url" content="${base}${url}"><link rel="canonical" href="${base}${url}">` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">${base ? `<link rel="alternate" type="application/atom+xml" title="${site.name} blog" href="/feed.xml">` : ''}<meta name="theme-color" content="#222225">
<link rel="preload" href="/host-grotesk.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css">${data && base ? `
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c')}</script>` : ''}</head>
<body><a class="skip" href="#main">Skip to content</a>
<header><a class="home" href="/"><img src="/logo.svg" alt="" width="52" height="52">${site.name}</a><nav class="main" aria-label="Main">${nav.map(([h, t]) => `<a href="${h}"${url.startsWith(h) ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></header>
<main id="main">${main}</main>
<footer><p>Founded by <a href="${site.founder.url}">${site.founder.name}</a>${github ? ` · <a href="${github}">GitHub</a>` : ''}</p><p>Inspired by the film <i>Inception</i> (2010). Not affiliated with its makers.</p><button type="button" id="motion">Pause animations</button></footer>
<script src="/motion.js" type="module"></script>
</body></html>
`);
}

// The pages in reading order. Each has a colour from the poster, used for its stripe, its title and the link that leads to it.
const pages = [
  { url: '/philosophy/', title: 'Philosophy', q: 'Why a spinning top?', colour: 'coal', cover: 'totem' },
  ...topics.map(t => ({ url: `/research/${t.slug}/`, title: t.title, q: t.question, colour: t.colour, cover: t.cover })),
  { url: '/datasets/', title: 'Datasets', q: 'What do models learn from?', colour: 'coal', pic: 'phones' },
  { url: '/totems/', title: 'Totems', q: 'Which models can tell?', colour: 'mist', cover: 'eye' },
  { url: '/blog/', title: 'Blog', q: 'What did we learn today?', colour: 'coal', pic: 'scores' },
  { url: '/community/', title: 'Community', q: 'Come and take part.', colour: 'paper', pic: 'team' },
];
const sets = groups.map(g => ({ url: `/datasets/${g.slug}/`, title: g.title, colour: g.colour }));
const morph = u => `style="view-transition-name:p${u.replace(/\W+/g, '-')}"`; // a stripe grows into the title of its page
const stripes = (list, cls = '') => `<nav class="stripes ${cls}" aria-label="Explore">${list.map(p => `<a class="stripe ${p.colour}" href="${p.url}" ${morph(p.url)}><h2>${p.title}</h2><p>${p.q}</p>${art[p.cover](C[p.colour])}</a>`).join('')}</nav>`;
const title = (url, h, lead) => { const p = [...pages, ...sets].find(p => p.url === url); return `<section class="title ${p?.colour ?? 'coal'}" ${p ? morph(url) : ''}><h1>${h}</h1><p class="lead">${lead}</p></section>`; };
// Previous on the left, Next on the right. The first and last pages lead to the home page.
const home = { url: '/', title: 'Home', colour: 'coal', pic: 'dream' };
const step = (p, way) => `<a class="${way} ${p.colour}" href="${p.url}" rel="${way}">${art[p.pic ?? p.cover](C[p.colour]).replace('<svg ', '<svg preserveAspectRatio="xMidYMin slice" ')}<span class="arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${way === 'prev' ? 'M20 12H4M11 5L4 12L11 19' : 'M4 12H20M13 5L20 12L13 19'}"/></svg></span><span class="where"><small>${way === 'prev' ? 'Previous' : 'Next'}</small><strong>${p.title}</strong></span></a>`;
const steps = (url, prev, next) => { const i = pages.findIndex(p => p.url === url); return `<nav class="steps" aria-label="Previous and next page">${step(prev ?? pages[i - 1] ?? home, 'prev')}${step(next ?? pages[i + 1] ?? home, 'next')}</nav>`; };
const canvas = label => `<div class="stage"><canvas class="top" role="img" aria-label="${label}"></canvas></div>`;
const buttons = `<div class="switch"><button type="button" data-mode="dream" aria-pressed="true">In a dream</button><button type="button" data-mode="real" aria-pressed="false">In reality</button><p role="status">Still spinning. This is a dream.</p></div>`;
const list = items => `<ol class="cells">${items.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;

const org = { '@type': 'Organization', '@id': `${base}/#org`, name: site.name, url: `${base}/`, logo: `${base}/logo.svg`, description: site.tagline, sameAs: [github], founder: { '@type': 'Person', name: site.founder.name, url: site.founder.url }, knowsAbout: topics.map(t => t.title) };
const trail = (...steps) => ({ '@type': 'BreadcrumbList', itemListElement: steps.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: base + u })) });

page('/', '', 'Totems Lab is an open research community for telling real from fake: face anti-spoofing, deepfake detection and document forgery, explained with public datasets and models.', `
<section class="hero" data-top><div class="sky">${city(41)}</div><div class="say"><h1>Is this real?</h1><p class="lead">${esc(site.tagline)}</p>${buttons}</div>${canvas('A metal spinning top under an upside-down city')}</section>
${stripes(pages.filter(p => p.cover))}<script src="/top.js" type="module"></script>`, [org, { '@type': 'WebSite', name: site.name, alternateName: 'totems-lab', url: `${base}/`, publisher: { '@id': org['@id'] } }]);

page('/philosophy/', 'Philosophy', 'Why a research community about real and fake is named after the totems in Inception.', `
${title('/philosophy/', 'Why a totem?', 'A good dream feels real while you are inside it. So does a good fake.')}
<section class="band two mid" data-top>${canvas('A metal spinning top')}<div><h2>The top on the table</h2><p>In Christopher Nolan’s <i>Inception</i>, a team enters people’s dreams. The dreams are so convincing that its members rely on a totem: a small personal object whose behaviour only the owner truly knows.</p><p>Dom Cobb carries a spinning top that first belonged to his wife, Mal. In a dream it can spin forever. In reality it wobbles and falls. That top is our logo.</p>${buttons}</div></section>
<section class="band raise"><h2>From the film to the research</h2><ul class="cells five">${[
  ['dream', 'teal', 'The dream is the fake', 'A spoofed face, a deepfake or a forged ID card, made to be believed.'],
  ['reality', 'khaki', 'Reality is the real thing', 'A live person, an untouched video, a genuine document.'],
  ['totem', 'tan', 'The totem is the model', 'It tests for something the fake gets wrong.'],
  ['architect', 'mist', 'The architect is the forger', 'Whoever builds the fake, and keeps improving it.'],
  ['team', 'paper', 'The team is the community', 'Everyone working out which side of the dream they are on.'],
].map(([a, c, h, p]) => `<li>${art[a](C[c])}<h3>${h}</h3><p>${p}</p></li>`).join('')}</ul></section>
<section class="band two"><div><h2>Where we differ from the film</h2><p>A totem in the film works because it is secret. Research works the other way round: a detector that is only safe while nobody knows how it works isn’t safe for long. Our totems are meant to be shared, broken and made better.</p></div><div><h2>The top that never quite falls</h2><p>The film cuts away before we learn whether the top falls. Models leave us in a similar place. They give a score, not a certainty, and an honest one says how often it is wrong.</p></div></section>
${steps('/philosophy/')}<script src="/top.js" type="module"></script>`);

page('/research/', 'Research', 'Research areas: face anti-spoofing, deepfake detection and document forgery.', `
<section class="title coal"><h1>Research</h1><p class="lead">Three kinds of fake, one question: what does the real thing have that the copy can’t reproduce?</p></section>
${stripes(pages.filter(p => p.url.startsWith('/research/')), 'tall')}`);

for (const t of topics) { const url = `/research/${t.slug}/`, [first, ...rest] = t.sections;
  page(url, t.title, t.summary, `
${title(url, t.title, t.summary)}
<section class="band"><h2>${first.heading}</h2><p style="margin-bottom:1.5rem;color:var(--soft)">${first.text}</p><ul class="cells">${first.cells.map(([a, h, c, k]) => `<li>${art[a](k === 'real' ? C[t.colour] : C.coal)}<span class="tag ${k}">${k === 'real' ? 'Real' : 'Fake'}</span><h3>${h}</h3><p>${c}</p></li>`).join('')}</ul></section>
<section class="band raise"><div class="two">${rest.map(s => `<div><h2>${s.heading}</h2><p>${s.text}</p></div>`).join('')}</div>${groups.some(g => g.slug === t.slug) ? `<p style="margin-top:1.5rem"><a href="/datasets/${t.slug}/">See the datasets used to study this</a></p>` : ''}</section>
${steps(url)}`); }

// Datasets: a catalogue for all of them and one for each topic, and a page for each dataset. All of it is made from datasets.mjs.
const num = n => n.toLocaleString('en-US');
const all = groups.flatMap(g => g.items.map(d => ({ ...d, g, url: `/datasets/${d.id}/` }))).sort((a, b) => b.year - a.year || a.name.localeCompare(b.name, 'en', { numeric: true }));
const taken = new Set(groups.map(g => g.slug));
for (const d of all) {
  const stop = m => { throw new Error(`datasets.mjs, ${d.name ?? d.id}: ${m}`); };
  for (const k of ['id', 'name', 'year', 'by', 'kinds', 'what', 'known', 'care', 'link', ...(d.facts ? ['size'] : ['people', 'real', 'fake', 'unit'])]) if (d[k] === undefined || d[k].length === 0) stop(`"${k}" is missing`);
  if (!/^[a-z0-9-]+$/.test(d.id)) stop('id may only have small letters, numbers and hyphens'); if (taken.has(d.id)) stop(`the id "${d.id}" is used twice`); taken.add(d.id);
  for (const k of d.kinds) if (!kinds[k]) stop(`unknown kind "${k}". Known: ${Object.keys(kinds).join(', ')}`);
  d.art ??= kinds[d.kinds[0]][1]; if (!art[d.art]) stop(`no drawing called "${d.art}" in art.mjs`);
}
const drawing = d => `<div class="pic" style="view-transition-name:d-${d.id}">${art[d.art](C[d.g.colour]).replace('<svg ', '<svg preserveAspectRatio="xMidYMin slice" ')}</div>`;
const label = d => d.kinds.slice(0, 2).map(k => kinds[k][0]).join(', ') + (d.kinds.length > 2 ? ` +${d.kinds.length - 2}` : '');
const g1 = t => t[0].toLowerCase() + t.slice(1).replace(/s$/, ''); // 'Deepfake datasets' to 'deepfake dataset'
const card = d => `<li class="card" data-id="${d.id}" data-name="${esc(d.name)}" data-year="${d.year}" data-kinds="${d.kinds.join(' ')}" data-search="${esc([d.name, d.id, d.by, d.year, d.g.short, ...d.kinds.map(k => kinds[k][0]), d.what].join(' '))}">${drawing(d)}<div><h3><a href="${d.url}">${esc(d.name)}</a></h3><p>${label(d)}</p><p>${d.year} · ${d.size ?? `${num(d.real + d.fake)} ${d.unit}`}</p></div></li>`;
const tips = `<section class="band raise"><h2>Before you use one</h2>${list([
  ['Learn on one, test on another', 'A model can memorise the look of one dataset. Testing on a different one shows whether it really learned.'],
  ['Keep people apart', 'The same person should never be in both the training and the test part.'],
  ['Read the licence', 'Most need a request or a signed agreement, and many allow research use only. Never pass the files on.'],
  ['Remember who is in it', 'These are real people’s faces. Show them only where the licence allows it.'],
])}</section>`;
function catalogue(url, h, lead, items) {
  const used = Object.keys(kinds).filter(k => items.some(d => d.kinds.includes(k)));
  page(url, items === all ? `Datasets: ${groups.map(g => g.short.toLowerCase()).join(', ')}` : h, `${lead} ${items.length} datasets explained in plain language.`, `
${title(url, h, lead)}
<section class="catalogue" aria-label="Catalogue"><div class="tools"><nav class="topics" aria-label="Topic">${[['/datasets/', 'All', all.length], ...groups.map(g => [`/datasets/${g.slug}/`, g.short, g.items.length])].map(([u, t, n]) => `<a href="${u}"${u === url ? ' aria-current="page"' : ''}>${t} <span>${n}</span></a>`).join('')}</nav>
<form role="search" hidden><input type="search" name="q" placeholder="Search datasets" aria-label="Search datasets" autocomplete="off"><select name="kind" aria-label="Kind of fake"><option value="">Every kind</option>${used.map(k => `<option value="${k}">${kinds[k][0]}</option>`).join('')}</select><select name="sort" aria-label="Order"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="name">A to Z</option></select></form></div>
<ul class="cards">${items.map(card).join('')}</ul>
<div class="none" hidden><h2>Nothing matches</h2><p>Try a shorter word or another kind.</p><button type="button">Clear search</button></div>
<div class="foot"><p class="count" role="status" hidden></p><div class="pager" hidden><button type="button">Previous</button><span></span><button type="button">Next</button></div></div></section>
${tips}${steps('/datasets/')}<script src="/catalogue.js" type="module"></script>`, [{ '@type': 'CollectionPage', name: h, description: lead, url: base + url, mainEntity: { '@type': 'ItemList', itemListElement: items.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: d.name, url: base + d.url })) } }]);
}
catalogue('/datasets/', 'Datasets', 'A model learns the difference between real and fake from examples. These are the collections researchers share.', all);
for (const g of groups) catalogue(`/datasets/${g.slug}/`, g.title, g.lead, all.filter(d => d.g === g));

for (const d of all) {
  const mates = all.filter(x => x.g === d.g), i = mates.indexOf(d);
  const beside = x => x ? { url: x.url, title: esc(x.name), colour: d.g.colour, pic: x.art } : { url: `/datasets/${d.g.slug}/`, title: `All ${d.g.items.length} datasets`, colour: 'coal', pic: 'phones' };
  const near = mates.filter(x => x !== d).map(x => [x.kinds.filter(k => d.kinds.includes(k)).length * 100 - Math.abs(x.year - d.year), x]).sort((a, b) => b[0] - a[0]).slice(0, 4).map(x => x[1]);
  const facts = d.facts ?? [[num(d.people), d.peopleLabel ?? 'people'], [num(d.real), `real ${d.unit}`], [num(d.fake), `fake ${d.unit}`]], share = n => 100 * n / (d.real + d.fake);
  const noun = d.noun ?? g1(d.g.title), about = `${d.name} (${d.year}): ${facts.map(([n, l]) => `${n} ${l}`).join(', ')}. ${d.what}`;
  page(d.url, `${d.name}: ${noun}`, about, `
<nav class="crumbs ${d.g.colour}" aria-label="You are here"><a href="/datasets/">Datasets</a><a href="/datasets/${d.g.slug}/">${d.g.short}</a></nav>
<article class="set" style="--sel:${C[d.g.colour]}"><div>${drawing(d)}${d.real ? `<div class="ratio" aria-hidden="true"><i style="width:${share(d.real).toFixed(2)}%"></i></div><p class="share"><span>Real ${Math.round(share(d.real))}%</span><span>Fake ${Math.round(share(d.fake))}%</span></p>` : ''}</div>
<div class="about"><div class="head"><h1>${esc(d.name)}</h1><p class="by">${d.year}, ${d.by}</p><p>${d.what}</p><dl class="facts">${facts.map(([n, l]) => `<div><dt>${l}</dt><dd>${n}</dd></div>`).join('')}</dl></div><div class="notes"><div><h2>What’s inside</h2><p>${d.kinds.map(k => kinds[k][0]).join(', ')}</p></div><div><h2>Known for</h2><p>${d.known}</p></div><div><h2>Keep in mind</h2><p>${d.care}</p></div></div><a class="button" href="${d.link}">Official page</a></div></article>
${near.length ? `<section class="band raise"><h2>Similar datasets</h2><ul class="cards">${near.map(card).join('')}</ul></section>` : ''}
${steps(d.url, beside(mates[i - 1]), beside(mates[i + 1]))}`, [trail(['Datasets', '/datasets/'], [d.g.short, `/datasets/${d.g.slug}/`], [d.name, d.url]),
    { '@type': 'Dataset', name: d.name, description: `${about} Known for: ${d.known}`, url: base + d.url, sameAs: d.link, datePublished: String(d.year), keywords: [d.g.short, ...d.kinds.map(k => kinds[k][0])], ...(/colleagues/.test(d.by) ? {} : { creator: { '@type': 'Organization', name: d.by } }), includedInDataCatalog: { '@type': 'DataCatalog', name: `${site.name} datasets`, url: `${base}/datasets/` } }]);
}

// Blog: the newest post on top, then a searchable list, and a page for each post. All of it is made from posts/*.md.
const pic = (p, named = true) => `<div class="pic"${named ? ` style="view-transition-name:b-${p.slug}"` : ''}>${art[p.art](C[p.colour]).replace('<svg ', '<svg preserveAspectRatio="xMidYMin slice" ')}</div>`;
const byline = p => `<p class="by">${p.label} · <time datetime="${p.date}">${p.day}</time> · ${p.minutes} min read</p>`;
const postCard = (p, named) => `<li class="card" data-name="${esc(p.title)}" data-year="${p.date.replaceAll('-', '')}" data-kinds="${p.topic}" data-search="${esc([p.title, p.label, p.summary, p.day, ...p.datasets, p.plain.replace(/\s+/g, ' ')].join(' '))}">${pic(p, named)}<div><h3><a href="${p.url}">${esc(p.title)}</a></h3><p>${p.label}</p><p>${p.day}</p></div></li>`;
{ const lead = 'Papers, datasets, ideas and news about telling real from fake, in plain language.', top = posts[0], used = Object.keys(kindsOfPost).filter(k => posts.some(p => p.topic === k));
  page('/blog/', 'Blog', `${lead} By ${site.name}.`, `
${title('/blog/', 'Blog', lead)}
${top ? `<section class="latest"><a href="${top.url}" tabindex="-1" aria-hidden="true">${pic(top)}</a><div>${byline(top)}<h2><a href="${top.url}">${esc(top.title)}</a></h2><p class="lead">${esc(top.summary)}</p><a class="button" href="${top.url}">Read the post</a></div></section>` : '<section class="band"><p>The first post is on its way.</p></section>'}
${posts.length > 1 ? `<section class="catalogue raise" data-noun="post" aria-label="All posts"><div class="tools"><h2>All posts</h2>
<form role="search" hidden><input type="search" name="q" placeholder="Search posts" aria-label="Search posts" autocomplete="off"><select name="kind" aria-label="Kind of post"><option value="">Every kind</option>${used.map(k => `<option value="${k}">${kindsOfPost[k][0]}</option>`).join('')}</select><select name="sort" aria-label="Order"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="name">A to Z</option></select></form></div>
<ul class="cards">${posts.map(p => postCard(p, p !== top)).join('')}</ul>
<div class="none" hidden><h2>Nothing matches</h2><p>Try a shorter word or another kind.</p><button type="button">Clear search</button></div>
<div class="foot"><p class="count" role="status" hidden></p><div class="pager" hidden><button type="button">Previous</button><span></span><button type="button">Next</button></div></div></section><script src="/catalogue.js" type="module"></script>` : ''}
${steps('/blog/')}`, [{ '@type': 'Blog', name: `${site.name} blog`, description: lead, url: `${base}/blog/`, publisher: org, blogPost: posts.slice(0, 20).map(p => ({ '@type': 'BlogPosting', headline: p.title, url: base + p.url, datePublished: p.date })) }]); }

for (const [i, p] of posts.entries()) {
  const beside = x => x ? { url: x.url, title: esc(x.title), colour: x.colour, pic: x.art } : { url: '/blog/', title: 'All posts', colour: 'coal', pic: 'scores' };
  const about = p.datasets.map(id => all.find(d => d.id === id)).slice(0, 4), more = posts.filter(x => x !== p && x.topic === p.topic).slice(0, 4);
  page(p.url, p.title, p.summary, `
<nav class="crumbs ${p.colour}" aria-label="You are here"><a href="/blog/">Blog</a><a href="/blog/?kind=${p.topic}">${p.label}</a></nav>
<article class="post"><div class="cover ${p.colour}"><div><h1>${esc(p.title)}</h1><p class="lead">${esc(p.summary)}</p><p>${site.name} · <time datetime="${p.date}">${p.day}</time> · ${p.minutes} min read</p></div>${pic(p)}</div>
<div class="sheet"><nav class="contents" aria-label="In this post"><h2>In this post</h2><ol>${[...p.contents, ['sources', 'Sources']].map(([id, h]) => `<li><a href="#${id}">${h}</a></li>`).join('')}</ol></nav>
<div class="prose"><section class="short" aria-label="In short"><h2>In short</h2><ul>${p.short.map(s => `<li>${s}</li>`).join('')}</ul></section>
${p.html}<section class="sources"><h2 id="sources">Sources</h2>${p.sources}</section></div></div></article><script src="/read.js" type="module"></script>
${about.length ? `<section class="band raise"><h2>Datasets in this post</h2><ul class="cards">${about.map(card).join('')}</ul></section>` : ''}
${more.length ? `<section class="band${about.length ? '' : ' raise'}" style="padding-top:clamp(1.75rem,3.2vw,2.75rem)"><h2>More like this</h2><ul class="cards">${more.map(p => postCard(p, true)).join('')}</ul></section>` : ''}
${steps(p.url, beside(posts[i + 1]), posts[i - 1] ? beside(posts[i - 1]) : pages.find(x => x.url === '/community/'))}`, [trail(['Blog', '/blog/'], [p.title, p.url]), { '@type': 'BlogPosting', headline: p.title, description: p.summary, datePublished: p.date, url: base + p.url, mainEntityOfPage: base + p.url, image: `${base}/preview.png`, author: org, publisher: org, wordCount: p.words, articleSection: p.label }], 'article');
}

page('/totems/', 'Totems', 'The kinds of model used to tell real from fake, what each one reads, and where each one fails.', `
${title('/totems/', 'Totems', 'Our totems are models. Each kind notices something different, and each has a blind spot.')}
<section class="band"><ul class="cells five">${totems.map(t => `<li>${art[t.icon](C.mist)}<h3>${t.name}</h3><p>${t.type}</p><dl><dt>Reads</dt><dd>${t.reads}</dd><dt>Good at</dt><dd>${t.good}</dd><dt>Blind spot</dt><dd>${t.blind}</dd></dl></li>`).join('')}</ul></section>
<section class="band raise"><h2>When can you trust a totem?</h2><p style="margin-bottom:1.25rem">These are kinds of model. When the community adds a specific one, its page should answer four questions.</p>${list([
  ['What did it learn from?', 'The datasets used, and who or what is missing from them.'],
  ['Was it tested somewhere new?', 'Results on data from a different source than the training data.'],
  ['How often is it wrong?', 'Fakes it accepts and real cases it rejects. For presentation attacks, ISO/IEC 30107-3 calls these APCER and BPCER.'],
  ['When does it fail?', 'Known weak points, stated by its authors.'],
])}</section>${steps('/totems/')}`);

page('/community/', 'Community', 'Who Totems Lab is for and how to take part.', `
${title('/community/', 'Community', 'Totems Lab is just starting. It is open to students, researchers and engineers who care about telling real from fake.')}
<section class="band two mid"><div><h2>Say hello</h2><p class="lead" style="margin-bottom:1.25rem">Send an email to introduce yourself, suggest an idea or ask a question.</p><a class="button" href="mailto:${site.founder.email}?subject=${encodeURIComponent(`Hello ${site.name}`)}">Say hello by email</a><p style="margin-top:1rem;color:var(--soft)">Or write to ${site.founder.email}</p></div><div class="cells" style="max-width:20rem;width:100%;margin:0 auto">${art.team(C.night, C.mist)}</div></section>
<section class="band raise"><h2>What you can bring</h2>${list([
  ['A totem', 'A model or method, with its test results and its weak points.'],
  ['A dream', 'A public dataset, or a new kind of fake to test our models against.'],
  ['A reading', 'A paper worth discussing, explained in plain language.'],
  ['A question', 'Something you are stuck on, or a fake nobody here covers yet.'],
])}</section>
<section class="band"><h2>House rules</h2>${list([
  ['Protect people', 'Never share real identity documents, or anyone’s face without their consent.'],
  ['Detect, don’t deceive', 'We study fakes to stop them, never to help fool a person or a system.'],
  ['Show the failures', 'Report where a method breaks as clearly as where it works.'],
  ['Give credit', 'Cite the people, papers and data you build on, and respect their licences.'],
])}</section>${steps('/community/')}`);

page('/404.html', 'Page not found', 'Page not found.', `<section class="title coal"><h1>This page was a dream</h1><p class="lead">There is nothing at this address. <a href="/">Wake up on the home page</a>.</p></section>`);

if (base) {
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${base}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom"><title>${site.name} blog</title><id>${base}/blog/</id><link href="${base}/blog/"/><link rel="self" href="${base}/feed.xml"/><updated>${posts[0]?.date ?? '2026-12-29'}T00:00:00Z</updated><author><name>${site.name}</name></author>${posts.slice(0, 30).map(p => `\n<entry><title>${esc(p.title)}</title><id>${base}${p.url}</id><link href="${base}${p.url}"/><updated>${p.date}T00:00:00Z</updated><summary>${esc(p.summary)}</summary></entry>`).join('')}\n</feed>\n`);
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
}
// Every internal link must lead to a page or file that exists.
for (const f of fs.readdirSync(OUT, { recursive: true }).filter(f => f.endsWith('.html'))) for (const [, h] of fs.readFileSync(path.join(OUT, f), 'utf8').matchAll(/(?:href|src)="(\/[^"#?]*)["#?]/g))
  if (!fs.existsSync(path.join(OUT, h.endsWith('/') ? `${h}index.html` : h))) throw new Error(`${f}: broken link ${h}`);
console.log(`Built ${urls.length} pages. Address: ${base || 'not set (site.account in site.mjs)'}`);
