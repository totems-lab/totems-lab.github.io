import fs from 'node:fs';
import path from 'node:path';
import { site, topics, totems } from './site.mjs';
import { art, city, C } from './art.mjs';
import { groups } from './datasets.mjs';

const root = import.meta.dirname, OUT = path.join(root, 'docs');
const base = site.account ? `https://${site.account}.github.io` : '';
const github = site.account ? `https://github.com/${site.account}` : '';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const urls = [];

fs.rmSync(OUT, { recursive: true, force: true }); // generated folder only
fs.cpSync(path.join(root, 'static'), OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

function page(url, title, description, main) {
  if (!url.endsWith('.html')) urls.push(url);
  const full = title ? `${title} | ${site.name}` : `${site.name} | Telling real from fake`;
  const nav = [['/philosophy/', 'Philosophy'], ['/research/', 'Research'], ['/datasets/', 'Datasets'], ['/totems/', 'Totems'], ['/community/', 'Community']];
  const file = url.endsWith('.html') ? path.join(OUT, url) : path.join(OUT, url, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title><meta name="description" content="${esc(description)}">
<meta property="og:title" content="${esc(full)}"><meta property="og:description" content="${esc(description)}"><meta property="og:type" content="website">
${base ? `<meta property="og:url" content="${base}${url}"><link rel="canonical" href="${base}${url}">` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#222225">
<link rel="preload" href="/host-grotesk.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/style.css"></head>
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
  { url: '/totems/', title: 'Totems', q: 'Which models can tell?', colour: 'mist', cover: 'eye' },
  { url: '/datasets/', title: 'Datasets', q: 'What do models learn from?', colour: 'coal' },
  { url: '/community/', title: 'Community', q: 'Come and take part.', colour: 'paper' },
];
const sets = groups.map(g => ({ url: `/datasets/${g.slug}/`, title: g.title, q: g.q, colour: g.colour, cover: g.cover }));
const morph = u => `style="view-transition-name:p${u.replace(/\W+/g, '-')}"`; // a stripe grows into the title of its page
const stripes = (list, cls = '') => `<nav class="stripes ${cls}" aria-label="Explore">${list.map(p => `<a class="stripe ${p.colour}" href="${p.url}" ${morph(p.url)}><h2>${p.title}</h2><p>${p.q}</p>${art[p.cover](C[p.colour])}</a>`).join('')}</nav>`;
const title = (url, h, lead) => { const p = [...pages, ...sets].find(p => p.url === url); return `<section class="title ${p?.colour ?? 'coal'}" ${p ? morph(url) : ''}><h1>${h}</h1><p class="lead">${lead}</p></section>`; };
const next = (url, to) => { const p = to ?? pages[(pages.findIndex(p => p.url === url) + 1) % pages.length]; return `<a class="next ${p.colour}" href="${p.url}"><strong>Next: ${p.title}</strong><span>${p.q}</span></a>`; };
const canvas = label => `<div class="stage"><canvas class="top" role="img" aria-label="${label}"></canvas></div>`;
const buttons = `<div class="switch"><button type="button" data-mode="dream" aria-pressed="true">In a dream</button><button type="button" data-mode="real" aria-pressed="false">In reality</button><p role="status">Still spinning. This is a dream.</p></div>`;
const list = items => `<ol class="cells">${items.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;

page('/', '', site.tagline, `
<section class="hero" data-top><div class="sky">${city(41)}</div><div class="say"><h1>Is this real?</h1><p class="lead">${esc(site.tagline)}</p>${buttons}</div>${canvas('A metal spinning top under an upside-down city')}</section>
${stripes(pages.filter(p => p.cover))}<script src="/top.js" type="module"></script>`);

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
${next('/philosophy/')}<script src="/top.js" type="module"></script>`);

page('/research/', 'Research', 'Research areas: face anti-spoofing, deepfake detection and document forgery.', `
<section class="title coal"><h1>Research</h1><p class="lead">Three kinds of fake, one question: what does the real thing have that the copy can’t reproduce?</p></section>
${stripes(pages.filter(p => p.url.startsWith('/research/')), 'tall')}`);

for (const t of topics) { const url = `/research/${t.slug}/`, [first, ...rest] = t.sections;
  page(url, t.title, t.summary, `
${title(url, t.title, t.summary)}
<section class="band"><h2>${first.heading}</h2><p style="margin-bottom:1.5rem;color:var(--soft)">${first.text}</p><ul class="cells">${first.cells.map(([a, h, c, k]) => `<li>${art[a](k === 'real' ? C[t.colour] : C.coal)}<span class="tag ${k}">${k === 'real' ? 'Real' : 'Fake'}</span><h3>${h}</h3><p>${c}</p></li>`).join('')}</ul></section>
<section class="band raise"><div class="two">${rest.map(s => `<div><h2>${s.heading}</h2><p>${s.text}</p></div>`).join('')}</div>${groups.some(g => g.slug === t.slug) ? `<p style="margin-top:1.5rem"><a href="/datasets/${t.slug}/">See the datasets used to study this</a></p>` : ''}</section>
${next(url)}`); }

page('/datasets/', 'Datasets', 'The public datasets behind research on face anti-spoofing and deepfake detection, explained in plain language.', `
${title('/datasets/', 'Datasets', 'A model learns the difference between real and fake from examples. These are the collections researchers share.')}
${stripes(sets, 'tall')}
<section class="band raise"><h2>Before you use one</h2>${list([
  ['Learn on one, test on another', 'A model can memorise the look of one dataset. Testing on a different one shows whether it really learned.'],
  ['Keep people apart', 'The same person should never be in both the training and the test part.'],
  ['Read the licence', 'Most need a request or a signed agreement, and many allow research use only. Never pass the files on.'],
  ['Remember who is in it', 'These are real people’s faces. Show them only where the licence allows it.'],
])}</section>${next('/datasets/')}`);

const num = n => n.toLocaleString('en-US');
groups.forEach((g, i) => { const url = `/datasets/${g.slug}/`;
  page(url, g.title, `${g.lead} ${g.items.map(d => d.name).join(', ')}.`, `
${title(url, g.title, g.lead)}
<section class="picker" style="--sel:${C[g.colour]};--cols:${g.items.length > 7 ? Math.ceil(g.items.length / 2) : g.items.length}"><div class="tabs" role="tablist" aria-label="${g.title}">${g.items.map(d => `<a role="tab" id="tab-${d.id}" href="#${d.id}" aria-controls="${d.id}">${d.name}</a>`).join('')}</div>
<div class="panels">${g.items.map(d => { const facts = d.facts ?? [[num(d.people), d.peopleLabel ?? 'people'], [num(d.real), `real ${d.unit}`], [num(d.fake), `fake ${d.unit}`]];
  return `<article class="set" id="${d.id}" role="tabpanel" aria-labelledby="tab-${d.id}"><div>${art[d.art](C[g.colour]).replace('<svg ', '<svg preserveAspectRatio="xMidYMid slice" ')}${d.real ? `<div class="ratio" aria-hidden="true"><i style="width:${(100 * d.real / (d.real + d.fake)).toFixed(2)}%"></i></div><p class="share"><span>Real ${Math.round(100 * d.real / (d.real + d.fake))}%</span><span>Fake ${Math.round(100 * d.fake / (d.real + d.fake))}%</span></p>` : ''}</div>
<div class="about"><div class="head"><h2>${d.name}</h2><p class="by">${d.year}, ${d.by}</p><p>${d.what}</p><dl class="facts">${facts.map(([n, l]) => `<div><dt>${l}</dt><dd>${n}</dd></div>`).join('')}</dl></div><div class="notes"><div><h3>Known for</h3><p>${d.known}</p></div><div><h3>Keep in mind</h3><p>${d.care}</p></div></div><a class="button" href="${d.link}">Official page</a></div></article>`; }).join('')}</div></section>
${next(url, sets[i + 1] ?? pages.at(-1))}<script src="/picker.js" type="module"></script>`); });

page('/totems/', 'Totems', 'The kinds of model used to tell real from fake, what each one reads, and where each one fails.', `
${title('/totems/', 'Totems', 'Our totems are models. Each kind notices something different, and each has a blind spot.')}
<section class="band"><ul class="cells five">${totems.map(t => `<li>${art[t.icon](C.mist)}<h3>${t.name}</h3><p>${t.type}</p><dl><dt>Reads</dt><dd>${t.reads}</dd><dt>Good at</dt><dd>${t.good}</dd><dt>Blind spot</dt><dd>${t.blind}</dd></dl></li>`).join('')}</ul></section>
<section class="band raise"><h2>When can you trust a totem?</h2><p style="margin-bottom:1.25rem">These are kinds of model. When the community adds a specific one, its page should answer four questions.</p>${list([
  ['What did it learn from?', 'The datasets used, and who or what is missing from them.'],
  ['Was it tested somewhere new?', 'Results on data from a different source than the training data.'],
  ['How often is it wrong?', 'Fakes it accepts and real cases it rejects. For presentation attacks, ISO/IEC 30107-3 calls these APCER and BPCER.'],
  ['When does it fail?', 'Known weak points, stated by its authors.'],
])}</section>${next('/totems/')}`);

page('/community/', 'Community', 'Who Totems Lab is for and how to take part.', `
${title('/community/', 'Community', 'Totems Lab is just starting. It is open to students, researchers and engineers who care about telling real from fake.')}
<section class="band two mid"><div><h2>Say hello</h2><p class="lead" style="margin-bottom:1.25rem">${github ? 'Start on GitHub: open an issue to introduce yourself or suggest an idea.' : `For now, the way in is a message to the founder, ${site.founder.name}.`}</p><a class="button" href="${github ? `${github}/${site.account}.github.io/issues` : site.founder.contact}">${github ? 'Introduce yourself on GitHub' : `Message ${site.founder.name.split(' ')[0]} on LinkedIn`}</a></div><div class="cells" style="max-width:20rem;width:100%;margin:0 auto">${art.team(C.night, C.mist)}</div></section>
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
])}</section>${next('/community/')}`);

page('/404.html', 'Page not found', 'Page not found.', `<section class="title coal"><h1>This page was a dream</h1><p class="lead">There is nothing at this address. <a href="/">Wake up on the home page</a>.</p></section>`);

if (base) {
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `<url><loc>${base}${u}</loc></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
}
// Every internal link must lead to a page or file that exists.
for (const f of fs.readdirSync(OUT, { recursive: true }).filter(f => f.endsWith('.html'))) for (const [, h] of fs.readFileSync(path.join(OUT, f), 'utf8').matchAll(/(?:href|src)="(\/[^"#]*)["#]/g))
  if (!fs.existsSync(path.join(OUT, h.endsWith('/') ? `${h}index.html` : h))) throw new Error(`${f}: broken link ${h}`);
console.log(`Built ${urls.length} pages. Address: ${base || 'not set (site.account in site.mjs)'}`);
