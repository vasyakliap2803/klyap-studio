/* ВІДВЕС — interactions */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const num = n => Math.round(n).toLocaleString('uk-UA');

  /* header, burger */
  const header = $('#header'), burger = $('#burger'), nav = $('#nav');
  const setNav = o => { nav.classList.toggle('is-open', o); burger.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', o); };
  burger.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setNav(false)));

  /* stages progress line */
  const stages = $('#stagesList'), items = $$('li', stages);
  let tick = false;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', scrollY > 10);
    const r = stages.getBoundingClientRect(), mid = innerHeight * .6;
    const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
    stages.style.setProperty('--prog', `${p * 100}%`);
    items.forEach(li => li.classList.toggle('on', li.getBoundingClientRect().top < mid));
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { requestAnimationFrame(onScroll); tick = true; } }, { passive: true });
  onScroll();

  /* reveal + counters */
  const revObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); revObs.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 100}ms`; revObs.observe(el); });
  const cntObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, t0 = performance.now();
    const st = t => { const p = reduce ? 1 : Math.min((t - t0) / 1500, 1); el.textContent = num(to * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(st); };
    requestAnimationFrame(st); cntObs.unobserve(el);
  }), { threshold: .5 });
  $$('[data-count]').forEach(el => cntObs.observe(el));

  /* packages: materials switch */
  const sw = $('#matSwitch');
  sw.addEventListener('click', () => {
    const on = sw.getAttribute('aria-pressed') !== 'true';
    sw.setAttribute('aria-pressed', on);
    $$('.pack').forEach(p => {
      const b = $('.pack__price b', p);
      b.classList.remove('flip'); void b.offsetWidth; b.classList.add('flip');
      setTimeout(() => { b.textContent = num(+p.dataset.w + (on ? +p.dataset.m : 0)); }, 180);
    });
  });

  /* calculator */
  const rates = [2400, 4600, 7200], matRates = [1900, 3800, 6500], baseWeeks = [3, 8, 12];
  const extras = [['Тепла підлога', 950, 'м²', 'floor'], ['Кондиціонер', 14500, 'шт', 'ac'], ['Демонтаж старого', 350, 'м²', 'demo'], ['Вивіз сміття', 6500, 'об’єкт', 'trash'], ['Шумоізоляція', 780, 'м²', 'noise'], ['Розумний дім', 38000, 'об’єкт', 'smart']];
  $('#extras').innerHTML = extras.map((x, i) => `<label class="ex"><input type="checkbox" value="${i}">${x[0]}<em>${num(x[1])} ₴/${x[2]}</em></label>`).join('');
  const area = $('#area');
  let pack = 0, kind = 1, baths = 1, shown = 0;
  const animSum = v => {
    const from = shown, t0 = performance.now(), el = $('#sum');
    const s = t => { const p = reduce ? 1 : Math.min((t - t0) / 450, 1); el.textContent = num(from + (v - from) * p); if (p < 1) requestAnimationFrame(s); else shown = v; };
    requestAnimationFrame(s);
  };
  const calc = () => {
    const a = +area.value;
    area.style.setProperty('--p', `${(a - area.min) / (area.max - area.min) * 100}%`);
    $('#areaOut').textContent = a;
    let sum = a * rates[pack] * kind + (baths - 1) * 45000 * (pack + 1);
    let extraWeeks = 0;
    $$('#extras input:checked').forEach(i => {
      const x = extras[+i.value];
      sum += x[2] === 'м²' ? x[1] * a * (x[3] === 'floor' ? .3 : 1) : x[1];
      if (x[3] === 'smart' || x[3] === 'noise') extraWeeks += 1;
    });
    const weeks = Math.max(2, Math.round(baseWeeks[pack] * Math.sqrt(a / 60) + (baths - 1) * 1.5 + extraWeeks));
    $('#mat').textContent = num(a * matRates[pack] * kind);
    $('#weeks').textContent = `${weeks} ${weeks % 10 === 1 && weeks !== 11 ? 'тиждень' : weeks % 10 >= 2 && weeks % 10 <= 4 && (weeks < 12 || weeks > 14) ? 'тижні' : 'тижнів'}`;
    $('#wbar').innerHTML = Array.from({ length: Math.min(weeks, 40) }, (_, i) => `<i class="on" style="animation-delay:${i * 25}ms"></i>`).join('');
    animSum(sum);
  };
  const segPick = (id, fn) => $(id).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', e.currentTarget).forEach(x => x.classList.toggle('is-on', x === b)); fn(b); calc();
  });
  segPick('#pack', b => pack = +b.dataset.i);
  segPick('#kind', b => kind = +b.dataset.k);
  area.addEventListener('input', calc);
  $('#extras').addEventListener('change', calc);
  $('#bMinus').addEventListener('click', () => { baths = Math.max(1, baths - 1); $('#baths').textContent = baths; calc(); });
  $('#bPlus').addEventListener('click', () => { baths = Math.min(4, baths + 1); $('#baths').textContent = baths; calc(); });
  $$('.pack .link').forEach(l => l.addEventListener('click', () => { const b = $$('#pack button')[+l.dataset.pack]; b.click(); }));
  calc();

  /* before / after */
  const ba = $('#ba'), baR = $('#baRange');
  baR.addEventListener('input', () => ba.style.setProperty('--x', `${baR.value}%`));
  if (!reduce) {
    const baObs = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      baObs.disconnect();
      let t0 = null;
      const hint = t => { t0 ??= t; const p = Math.min((t - t0) / 1600, 1); const v = 50 + Math.sin(p * Math.PI * 2) * 22; ba.style.setProperty('--x', `${v}%`); baR.value = v; if (p < 1) requestAnimationFrame(hint); };
      requestAnimationFrame(hint);
    }), { threshold: .6 });
    baObs.observe(ba);
  }

  /* works filter + lightbox */
  const works = $$('.work');
  $('#wTabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#wTabs button').forEach(x => x.classList.toggle('is-on', x === b));
    works.forEach(w => w.classList.toggle('is-out', b.dataset.f !== 'all' && w.dataset.c !== b.dataset.f));
  });
  const lb = $('#lb'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
  let cur = 0, vis = [];
  const show = i => { cur = (i + vis.length) % vis.length; const w = vis[cur], im = $('img', w); lbImg.src = im.src; lbImg.alt = im.alt; lbCap.textContent = $('figcaption b', w).textContent; lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = ''; };
  works.forEach(w => {
    w.tabIndex = 0;
    const open = () => { vis = works.filter(x => !x.classList.contains('is-out')); show(vis.indexOf(w)); lb.hidden = false; $('#lbX').focus(); };
    w.addEventListener('click', open);
    w.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
  });
  const close = () => { lb.hidden = true; };
  $('#lbX').addEventListener('click', close);
  $('#lbPrev').addEventListener('click', () => show(cur - 1));
  $('#lbNext').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1);
  });

  /* form */
  const form = $('#form'), msg = $('#formMsg'), plan = $('#plan');
  plan.addEventListener('change', () => { $('#planLbl').textContent = plan.files[0] ? `Файл: ${plan.files[0].name}` : 'Додайте план квартири (необов’язково)'; });
  $('#calcCta').addEventListener('click', () => {
    const fs = $('#formSum');
    fs.hidden = false;
    fs.textContent = `Ваш розрахунок: ${$('#areaOut').textContent} м², пакет «${$('#pack .is-on').textContent}», ≈ ${$('#sum').textContent} ₴ за роботи, ${$('#weeks').textContent}.`;
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    const n = form.elements.name, p = form.elements.phone;
    const okN = !!n.value.trim(), okP = p.value.replace(/\D/g, '').length >= 10;
    n.classList.toggle('bad', !okN); p.classList.toggle('bad', !okP);
    if (!okN || !okP) { msg.className = 'form__msg err'; msg.textContent = 'Заповніть ім’я та телефон'; return; }
    msg.className = 'form__msg ok';
    msg.textContent = `Дякуємо, ${n.value.trim()}! Інженер зателефонує сьогодні, щоб погодити час заміру (демо-форма).`;
    form.reset(); $('#planLbl').textContent = 'Додайте план квартири (необов’язково)';
  });
})();
