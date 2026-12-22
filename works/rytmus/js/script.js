/* Taneční studio Rytmus — interactions */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const T = window.__T || {};

  /* toast */
  const toastEl = $('[data-toast]'); let tt;
  const toast = (m) => { toastEl.textContent = m; toastEl.classList.add('is-on'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('is-on'), 2600); };

  /* header */
  const hd = $('[data-hd]'); let lastY = 0;
  const onScroll = () => {
    const y = scrollY;
    hd.classList.toggle('is-solid', y > 30);
    hd.classList.toggle('is-hidden', y > 500 && y > lastY && !document.body.classList.contains('menu-open'));
    lastY = y;
    const bar = $('[data-progress]');
    if (bar) bar.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* burger */
  const burger = $('[data-burger]');
  const setMenu = (open) => { document.body.classList.toggle('menu-open', open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') { setMenu(false); closeLb(); } });

  /* reveal */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-rv]').forEach((el, i) => { el.style.setProperty('--d', (i % 4) * 70 + 'ms'); io.observe(el); });
  requestAnimationFrame(() => document.body.classList.add('is-ready'));

  /* count-up */
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, raw = el.dataset.count, m = raw.match(/[\d.,]+/);
    if (!m || RM) return;
    const num = parseFloat(m[0].replace(',', '.')), dec = (m[0].split(/[.,]/)[1] || '').length, sep = m[0].includes(',') ? ',' : '.';
    const pre = raw.slice(0, m.index), post = raw.slice(m.index + m[0].length), t0 = performance.now();
    (function f(now) { const k = Math.min(1, (now - t0) / 1500), v = num * (1 - Math.pow(1 - k, 4)); el.textContent = pre + v.toFixed(dec).replace('.', sep) + post; if (k < 1) requestAnimationFrame(f); })(t0);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cio.observe(el));

  /* tabs filter */
  const tabs = $$('[data-tab]');
  tabs.forEach(b => b.addEventListener('click', () => {
    tabs.forEach(x => x.setAttribute('aria-selected', x === b));
    const t = b.dataset.tab;
    $$('[data-item]').forEach(it => {
      const show = t === 'all' || it.dataset.item === t;
      it.classList.toggle('is-off', !show);
    });
  }));

  /* pick items -> booking */
  const picked = new Set(); const pickOut = $('[data-picked]');
  const renderPicked = () => {
    if (!pickOut) return;
    pickOut.textContent = picked.size ? [...picked].join(', ') : (T.none || '—');
    const c = $('[data-pick-count]'); if (c) { c.textContent = picked.size; c.classList.toggle('is-on', picked.size > 0); }
  };
  $$('[data-pick]').forEach(b => b.addEventListener('click', () => {
    const n = b.dataset.pick;
    if (picked.has(n)) { picked.delete(n); b.setAttribute('aria-pressed', 'false'); }
    else { picked.add(n); b.setAttribute('aria-pressed', 'true'); toast((T.added || 'Added') + ': ' + n); }
    renderPicked();
  }));
  renderPicked();

  /* reviews slider */
  const track = $('[data-slides]');
  if (track) {
    const slides = $$('.rv', track); let i = 0, timer;
    const dots = $('[data-dots]');
    dots.innerHTML = slides.map((_, k) => `<button type="button" aria-label="${k + 1}"></button>`).join('');
    const go = (k) => { i = (k + slides.length) % slides.length; track.style.transform = `translateX(${-i * 100}%)`; $$('button', dots).forEach((d, j) => d.setAttribute('aria-current', j === i)); slides.forEach((s, j) => s.setAttribute('aria-hidden', j !== i)); };
    $$('button', dots).forEach((d, k) => d.addEventListener('click', () => { go(k); restart(); }));
    $('[data-prev]').addEventListener('click', () => { go(i - 1); restart(); });
    $('[data-next]').addEventListener('click', () => { go(i + 1); restart(); });
    const restart = () => { clearInterval(timer); if (!RM) timer = setInterval(() => go(i + 1), 6000); };
    let sx = null;
    track.addEventListener('pointerdown', e => sx = e.clientX);
    track.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; if (Math.abs(dx) > 40) { go(i + (dx < 0 ? 1 : -1)); restart(); } sx = null; });
    go(0); restart();
  }

  /* faq: one open at a time */
  $$('.faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('.faq details').forEach(o => { if (o !== d) o.open = false; }); }));

  /* lightbox */
  const lb = $('[data-lb]'), lbImg = $('img', lb);
  function closeLb() { if (lb && lb.classList.contains('is-on')) { lb.classList.remove('is-on'); document.body.classList.remove('lock'); } }
  $$('[data-zoom]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); lbImg.src = a.getAttribute('href'); lbImg.alt = $('img', a).alt; lb.classList.add('is-on'); document.body.classList.add('lock'); }));
  lb.addEventListener('click', closeLb);

  /* tilt on hero media */
  const tilt = $('[data-tilt]');
  if (tilt && !RM && matchMedia('(hover:hover)').matches) {
    addEventListener('pointermove', e => {
      const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      tilt.style.setProperty('--tx', (x * 14).toFixed(2) + 'px'); tilt.style.setProperty('--ty', (y * 14).toFixed(2) + 'px');
    }, { passive: true });
  }

  /* form */
  const form = $('[data-form]');
  const date = $('input[type=date]', form);
  if (date) { const d = new Date(); d.setDate(d.getDate() + 1); date.min = d.toISOString().slice(0, 10); }
  form.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('[required]', form).forEach(f => {
      const bad = !f.value.trim() || (f.type === 'tel' && f.value.replace(/\D/g, '').length < 9) || (f.type === 'email' && !/^\S+@\S+\.\S+$/.test(f.value));
      f.closest('.fld').classList.toggle('is-bad', bad); if (bad) ok = false;
    });
    if (!ok) { toast(T.check || 'Please check the fields'); return; }
    form.reset(); picked.clear(); $$('[data-pick]').forEach(b => b.setAttribute('aria-pressed', 'false')); renderPicked();
    form.classList.add('is-sent'); toast(T.sent || 'Thank you!');
    setTimeout(() => form.classList.remove('is-sent'), 5000);
  });
  $$('input,select,textarea', form).forEach(f => f.addEventListener('input', () => f.closest('.fld') && f.closest('.fld').classList.remove('is-bad')));

  /* year */
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());
})();
