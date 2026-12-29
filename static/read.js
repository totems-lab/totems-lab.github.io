// Blog posts: a line at the top shows how far you have read, and the contents mark the part you are in.
const sheet = document.querySelector('.sheet'), links = [...document.querySelectorAll('.contents a')], heads = links.map(a => document.getElementById(a.hash.slice(1)));
const bar = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'read', ariaHidden: 'true' }));
function draw() {
  const r = sheet.getBoundingClientRect(), done = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  bar.style.transform = `scaleX(${r.height > innerHeight ? done : 0})`;
  const now = done === 1 ? heads.length - 1 : heads.findLastIndex(h => h.getBoundingClientRect().top < innerHeight * .35);
  links.forEach((a, i) => i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}
addEventListener('scroll', draw, { passive: true }); addEventListener('resize', draw); draw();
