// Pembantu animasi truk muatan (dipakai halaman Optimasi dan hasilnya)
(function () {
  const COLORS = ['#e0483a', '#4f8fb6', '#8fae4a', '#a371c9', '#e98a7a', '#3aa6a0', '#d98a1d'];
  const SLOTS = 18;   // truk muat 18 karung (2 baris x 9)
  const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
  const body = t => (t === 'Robusta' ? '#b98552' : '#d9a867'), cap = t => (t === 'Robusta' ? '#a5703f' : '#c9954f');

  function sackSVG(type, color, rank) {
    return `<svg viewBox="0 0 200 220" aria-hidden="true">
<image href="/karung.png" x="28" y="4" width="143" height="214"/>
<rect x="80" y="100" width="82" height="46" rx="8" fill="${color}"/>
<text x="121" y="135" text-anchor="middle" font-family="Fraunces,serif" font-weight="800" font-size="36" fill="#fff">${rank}</text></svg>`;
  }

  // Bagi 18 slot ke tiap biji sesuai kg (metode sisa terbesar), lalu kembalikan urutan indeks biji per slot
  function allocate(plan, capacity) {
    const used = plan.reduce((s, p) => s + p.kg, 0);
    if (used <= 0 || capacity <= 0) return [];
    const total = Math.max(1, Math.round(Math.min(1, used / capacity) * SLOTS));
    const raw = plan.map(p => p.kg / used * total), n = raw.map(Math.floor);
    let left = total - n.reduce((a, b) => a + b, 0);
    raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0 && plan[i].kg > 0) { n[i]++; left--; } });
    const out = []; n.forEach((c, i) => { for (let k = 0; k < c; k++) out.push(i); });
    return out;
  }

  // Gambar karung ke bak truk. Karung yang tidak berubah dibiarkan, yang baru muncul dengan animasi.
  function paint(bed, plan, capacity, opt = {}) {
    const slots = allocate(plan, capacity), prev = bed._slots || [];
    while (bed.children.length > slots.length) bed.lastChild.remove();
    slots.forEach((bi, j) => {
      const el = bed.children[j];
      if (el && prev[j] === bi) return;
      const n = document.createElement('div');
      n.className = 'ms ' + (opt.drop ? 'drop' : 'pop');
      if (opt.drop) n.style.animationDelay = (opt.delay || 0) + j * (opt.step || 0.09) + 's';
      n.innerHTML = sackSVG(plan[bi].type, COLORS[bi % COLORS.length], bi + 1);
      el ? el.replaceWith(n) : bed.appendChild(n);
    });
    bed._slots = slots;
    return slots.length;
  }

  function clear(bed) { bed.innerHTML = ''; bed._slots = []; }

  function legend(ul, plan) {
    ul.innerHTML = plan.map((p, i) => p.kg > 0 ? `<li style="--c:${COLORS[i % COLORS.length]};animation-delay:${i * 0.12}s"><i>${i + 1}</i><b></b><span>${p.kg} kg</span></li>` : '').join('');
    [...ul.children].forEach((li, k) => { li.querySelector('b').textContent = plan.filter(p => p.kg > 0)[k].name; });
  }

  function countUp(el, to, fmt = rp, ms = 1400, delay = 0) {
    const t0 = performance.now() + delay;
    (function tick(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / ms)), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(to * e);
      if (k < 1) requestAnimationFrame(tick);
    })(performance.now());
  }

  function coinRain(host, n = 40) {
    for (let i = 0; i < n; i++) {
      const c = document.createElement('i');
      c.className = 'cf coin'; c.textContent = '🪙';
      c.style.cssText = `left:${Math.random() * 100}%;animation-delay:${Math.random() * 1.2}s;animation-duration:${1.8 + Math.random() * 1.6}s;animation-iteration-count:1;font-size:${1 + Math.random() * 1.2}rem`;
      host.appendChild(c); setTimeout(() => c.remove(), 4500);
    }
  }

  window.Truck = { COLORS, SLOTS, rp, allocate, paint, clear, legend, countUp, coinRain };
})();
