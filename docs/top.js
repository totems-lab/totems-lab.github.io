// A spinning top drawn as a stack of rings. In a dream it never falls; in reality it does.
const E = 20 * Math.PI / 180, R = 78, H = 92, REST = Math.atan(H / R); // REST: the lean at which the rim touches the table
const knots = [[0, 0], [5, 14], [14, 34], [34, 56], [62, 74], [77, 85], [R, H], [74, 99], [54, 108], [26, 116], [11, 126], [6, 140], [5, 160], [5, 190], [7, 195], [7, 201], [4, 204]];
const rings = [];
for (let i = 0; i < knots.length - 1; i++) { const [a, b] = knots[i], [c, d] = knots[i + 1]; const n = Math.max(3, Math.ceil(Math.hypot(c - a, d - b) / 2.2)); for (let k = 0; k < n; k++) rings.push([a + (c - a) * k / n, b + (d - b) * k / n, (a - c) / Math.hypot(c - a, d - b)]); }
const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`;
const up = [[91, 90, 95], [247, 247, 247], [150, 165, 170], [222, 200, 168], [91, 90, 95]], low = [[34, 34, 37], [136, 156, 157], [70, 69, 74], [169, 142, 108], [30, 30, 33]];
const paused = () => document.documentElement.classList.contains('paused');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

for (const cv of document.querySelectorAll('canvas.top')) {
  const g = cv.getContext('2d'), box = cv.closest('[data-top]'), say = box.querySelector('[role=status]'), buttons = [...box.querySelectorAll('button[data-mode]')];
  let mode = 'dream', since = 0, lean = .07, phase = 0, spin = 0, last = 0, seen = true, raf = 0, w = 0, h = 0;
  function draw() {
    const k = Math.min(h / 262, w / 350), x0 = w / 2, y0 = h * .9;
    g.clearRect(0, 0, w, h);
    const ax = Math.sin(lean) * Math.cos(phase), ay = Math.cos(lean), az = Math.sin(lean) * Math.sin(phase);
    const px = ax, py = -(ay * Math.cos(E) - az * Math.sin(E)), dot = ay * Math.sin(E) + az * Math.cos(E), turn = Math.atan2(py, px) + Math.PI / 2;
    g.save(); g.translate(x0 + k * ax * 80, y0 + k * (az * 30 + 2)); g.scale(1, .2); const pool = g.createRadialGradient(0, 0, 0, 0, 0, k * 125); pool.addColorStop(0, 'rgba(204,178,144,.42)'); pool.addColorStop(1, 'rgba(204,178,144,0)'); g.fillStyle = pool; g.beginPath(); g.arc(0, 0, k * 125, 0, 7); g.fill(); g.restore();
    const shift = .05 * Math.sin(spin);
    for (const [r, z, s] of dot >= 0 ? rings : [...rings].reverse()) {
      const rr = Math.max(r * k, .6), cx = x0 + px * z * k, cy = y0 + py * z * k, t = Math.min(1, Math.max(0, .5 + s * .9));
      g.save(); g.translate(cx, cy); g.rotate(turn);
      const f = g.createLinearGradient(-rr, 0, rr, 0); [0, .27 + shift, .5, .74 + shift, 1].forEach((p, i) => f.addColorStop(p, mix(low[i], up[i], t)));
      g.fillStyle = g.strokeStyle = f; g.lineWidth = 2.6 * k; g.beginPath(); g.ellipse(0, 0, rr, rr * Math.abs(dot), 0, 0, 7); g.fill(); g.stroke(); g.restore();
    }
  }
  function step(now) {
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now; since += dt;
    if (mode === 'dream') { lean += ((.06 + .07 * Math.max(0, Math.sin(since * .7)) ** 4) - lean) * dt * 2; phase += dt * 2.6; spin += dt * 34; }
    else { lean = Math.min(REST, lean + dt * (.012 + lean * .62 + lean ** 3 * 3)); const down = lean >= REST; phase += dt * (down ? 0 : 3 + lean * 5); spin += dt * (down ? 0 : 22);
      if (down) { draw(); raf = 0; say.textContent = 'It fell. This is real.'; return; } }
    draw(); raf = seen && !paused() ? requestAnimationFrame(step) : 0;
  }
  const go = () => { if (calm.matches) { if (mode === 'real') { lean = REST; phase = .5; say.textContent = 'It fell. This is real.'; } else lean = .07; draw(); } else if (!raf && !paused()) { last = performance.now(); raf = requestAnimationFrame(step); } };
  function set(m) { mode = m; since = 0; lean = m === 'real' ? Math.min(lean, .1) : lean; if (m === 'real' && lean < .05) lean = .06; buttons.forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === m)); say.textContent = m === 'dream' ? 'Still spinning. This is a dream.' : 'Watch it wobble.'; go(); }
  buttons.forEach(b => b.addEventListener('click', () => { if (b.dataset.mode === 'real') lean = .07; if (paused()) document.querySelector('#motion').click(); set(b.dataset.mode); }));
  new ResizeObserver(() => { const d = Math.min(2, devicePixelRatio || 1); w = cv.clientWidth; h = cv.clientHeight; cv.width = w * d; cv.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); draw(); }).observe(cv);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !(mode === 'real' && lean >= REST)) go(); }).observe(cv);
  addEventListener('motion', () => { if (!(mode === 'real' && lean >= REST)) go(); });
}
