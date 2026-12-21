/* Dentique — interactions */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const uah = n => Math.round(n).toLocaleString('uk-UA') + ' ₴';

  /* header + menu */
  const header = $('#header');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 40), { passive: true });
  const burger = $('#burger'), nav = $('#nav');
  const setMenu = o => { nav.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', o); };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('a', nav).forEach(a => a.classList.toggle('is-active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* reveal + counters */
  const count = el => {
    const end = +el.dataset.count, t0 = performance.now();
    const tick = t => { const p = Math.min((t - t0) / 1500, 1); el.textContent = Math.round(end * (1 - (1 - p) ** 4)).toLocaleString('uk-UA'); if (p < 1) requestAnimationFrame(tick); };
    reduce ? el.textContent = end.toLocaleString('uk-UA') : requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const sib = $$(':scope > .reveal', e.target.parentElement);
    e.target.style.transitionDelay = `${Math.max(sib.indexOf(e.target), 0) * 80}ms`;
    e.target.classList.add('is-in');
    $$('[data-count]', e.target).forEach(count);
    io.unobserve(e.target);
  }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* before / after */
  const cmp = $('#compare'), rng = $('#compareRange');
  rng.addEventListener('input', () => cmp.style.setProperty('--pos', rng.value + '%'));
  if (!reduce) {
    const hint = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      hint.disconnect();
      let t0 = null;
      const anim = t => { t0 ??= t; const p = Math.min((t - t0) / 1400, 1); const v = 50 + Math.sin(p * Math.PI * 2) * 22; cmp.style.setProperty('--pos', v + '%'); rng.value = v; if (p < 1) requestAnimationFrame(anim); };
      requestAnimationFrame(anim);
    }, { threshold: .6 });
    hint.observe(cmp);
  }

  /* cost calculator */
  const items = [['Імплант Straumann під ключ', 'з абатментом і коронкою', 32900, 1], ['Вінір Emax', 'один зуб, цифровий дизайн', 14500, 0],
    ['Коронка цирконієва', 'один зуб', 11800, 0], ['Лікування каналу', 'під мікроскопом', 4900, 0], ['Пломба', 'світлополімерна', 1900, 2], ['Професійна гігієна', 'повний протокол', 1800, 1]];
  const qty = items.map(i => i[3]);
  $('#costItems').innerHTML = items.map((it, i) => `<div class="item" data-i="${i}"><div><h3>${it[0]}</h3><small>${it[1]}</small></div><span class="item__price">${uah(it[2])}</span><div class="step"><button type="button" data-d="-1" aria-label="Менше">−</button><output>${qty[i]}</output><button type="button" data-d="1" aria-label="Більше">+</button></div></div>`).join('');
  let months = 1;
  const totalEl = $('#costTotal');
  let shown = 0;
  const animateTo = v => {
    const from = shown, t0 = performance.now();
    const tick = t => { const p = Math.min((t - t0) / 500, 1); shown = from + (v - from) * (1 - (1 - p) ** 3); totalEl.textContent = uah(shown); if (p < 1) requestAnimationFrame(tick); };
    reduce ? (shown = v, totalEl.textContent = uah(v)) : requestAnimationFrame(tick);
  };
  const recalc = () => {
    const sum = items.reduce((a, it, i) => a + it[2] * qty[i], 0);
    $$('.item').forEach((el, i) => { el.classList.toggle('is-active', qty[i] > 0); $('output', el).textContent = qty[i]; });
    animateTo(sum);
    $('#monthly').innerHTML = months === 1 ? `Оплата одразу −5%: <b>${uah(sum * .95)}</b>` : `${months} платежів по <b>${uah(sum / months)}</b> / міс`;
  };
  $('#costItems').addEventListener('click', e => {
    const b = e.target.closest('button[data-d]'); if (!b) return;
    const i = +b.closest('.item').dataset.i;
    qty[i] = Math.min(Math.max(qty[i] + +b.dataset.d, 0), 16);
    recalc();
  });
  $('#planOpts').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    months = +b.dataset.m;
    $$('#planOpts button').forEach(x => x.classList.toggle('is-on', x === b));
    recalc();
  });
  recalc();

  /* faq: one open at a time */
  const dets = $$('#acc details');
  dets.forEach(d => d.addEventListener('toggle', () => { if (d.open) dets.forEach(o => { if (o !== d) o.open = false; }); }));

  /* booking */
  const form = $('#bookForm'), modal = $('#modal');
  form.phone.addEventListener('focus', () => { if (!form.phone.value) form.phone.value = '+380 '; });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const okN = form.name.value.trim().length > 1, okP = form.phone.value.replace(/\D/g, '').length >= 12, okA = form.agree.checked;
    form.name.classList.toggle('is-err', !okN); form.phone.classList.toggle('is-err', !okP);
    if (!okN || !okP || !okA) return;
    $('#modalText').textContent = `${form.name.value.trim()}, дякуємо! Тема: «${form.reason.value}». На демо-сайті заявка нікуди не надсилається.`;
    modal.hidden = false; $('#modalClose').focus();
    form.reset();
  });
  const close = () => { modal.hidden = true; };
  $('#modalClose').addEventListener('click', close);
  modal.addEventListener('click', e => { if (e.target === modal) close(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();
