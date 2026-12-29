// Search, filter, sort and page through the cards of datasets or blog posts. Without this script, every card is listed.
const box = document.querySelector('.catalogue'), grid = box.querySelector('.cards'), cards = [...grid.children], SIZE = 8, noun = box.dataset.noun ?? 'dataset';
const form = box.querySelector('form'), { q, kind, sort } = form.elements, [prev, next] = box.querySelectorAll('.pager button');
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const text = new Map(cards.map(c => [c, plain(c.dataset.search)])), year = c => +c.dataset.year, name = c => c.dataset.name;
const byName = (a, b) => name(a).localeCompare(name(b), 'en', { numeric: true });
const orders = { new: (a, b) => year(b) - year(a) || byName(a, b), old: (a, b) => year(a) - year(b) || byName(a, b), name: byName };
let page = 1;

function draw() {
  const words = plain(q.value).split(/\s+/).filter(Boolean);
  const found = cards.filter(c => words.every(w => text.get(c).includes(w)) && (!kind.value || c.dataset.kinds.split(' ').includes(kind.value))).sort(orders[sort.value]);
  const pages = Math.max(1, Math.ceil(found.length / SIZE)); page = Math.min(Math.max(1, page), pages);
  const shown = found.slice((page - 1) * SIZE, page * SIZE);
  cards.forEach(c => { c.hidden = !shown.includes(c); }); grid.append(...found);
  box.querySelector('.count').textContent = `${found.length} ${noun}${found.length === 1 ? '' : 's'}`;
  box.querySelector('.none').hidden = found.length > 0;
  box.querySelector('.pager').hidden = pages === 1;
  box.querySelector('.pager span').textContent = `Page ${page} of ${pages}`; prev.disabled = page === 1; next.disabled = page === pages;
  // Keep the choices in the address, so Back returns to the same view and a search can be shared.
  const p = new URLSearchParams(); if (q.value.trim()) p.set('q', q.value.trim()); if (kind.value) p.set('kind', kind.value); if (sort.value !== 'new') p.set('sort', sort.value);
  box.querySelectorAll('.topics a').forEach(a => { a.search = p; }); if (page > 1) p.set('page', page);
  history.replaceState(null, '', location.pathname + (p.size ? `?${p}` : ''));
}
const restart = () => { page = 1; draw(); };
const turn = n => { page += n; draw(); if (box.getBoundingClientRect().top < 0) box.scrollIntoView(); };
form.addEventListener('submit', e => e.preventDefault()); form.addEventListener('input', restart);
prev.addEventListener('click', () => turn(-1)); next.addEventListener('click', () => turn(1));
box.querySelector('.none button').addEventListener('click', () => { q.value = kind.value = ''; restart(); q.focus(); });

// Older links looked like /datasets/face-anti-spoofing/#oulu-npu. They now lead to the dataset's own page.
const forward = () => { const c = cards.find(c => '#' + c.dataset.id === location.hash); if (c) location.replace(c.querySelector('a').href); return !!c; };
addEventListener('hashchange', forward);
if (!forward()) {
  const p = new URLSearchParams(location.search); q.value = p.get('q') ?? ''; page = parseInt(p.get('page')) || 1;
  if ([...kind.options].some(o => o.value === p.get('kind'))) kind.value = p.get('kind');
  if (p.get('sort') in orders) sort.value = p.get('sort'); else sort.value = 'new';
  form.hidden = false; box.querySelector('.count').hidden = false; draw();
}
