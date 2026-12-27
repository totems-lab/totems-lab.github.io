// The button in the footer that stops and starts every animation.
const root = document.documentElement, b = document.querySelector('#motion'), calm = matchMedia('(prefers-reduced-motion: reduce)');
const show = () => { b.textContent = root.classList.contains('paused') ? 'Play animations' : 'Pause animations'; b.hidden = calm.matches; };
try { root.classList.toggle('paused', sessionStorage.paused === '1'); } catch {}
b.addEventListener('click', () => { const p = root.classList.toggle('paused'); try { sessionStorage.paused = p ? '1' : ''; } catch {} show(); dispatchEvent(new Event('motion')); });
calm.addEventListener('change', show); show();
