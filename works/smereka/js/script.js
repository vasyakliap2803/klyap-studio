/* Смерекова тиша — інтерактив */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const uah = (n) => Math.round(n).toLocaleString('uk-UA') + ' ₴';
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const nice = (s) => new Date(s + 'T12:00').toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' });

  /* header */
  const top = $('[data-top]');
  const onScroll = () => top.classList.toggle('is-light', scrollY > innerHeight * .75);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('.burger');
  const setMenu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', String(o)); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* reveal */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
  const watch = (root = document) => $$('.reveal:not(.is-in)', root).forEach((el, i) => { el.style.transitionDelay = (i % 3) * 110 + 'ms'; io.observe(el); });
  watch();

  /* counters */
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; const el = e.target, end = +el.dataset.to, t0 = performance.now();
    const f = (t) => { const p = Math.min((t - t0) / 1800, 1); el.textContent = Math.round(end * (1 - (1 - p) ** 4)).toLocaleString('uk-UA'); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f); cio.unobserve(el);
  }), { threshold: .5 });
  $$('[data-to]').forEach((el) => cio.observe(el));

  /* rooms */
  const ROOMS = [
    { id: 'grazhda', n: 'Шале «Ґражда»', img: 'img/room3.jpg', tag: 'для двох', area: 38, g: 2, p: 4200, d: 'Затишне шале з дерев\'яними стінами, ліжком king-size і терасою над потоком.', am: ['піч-камін', 'тераса', 'кавомашина', 'халати'] },
    { id: 'kolyba', n: 'Шале «Колиба»', img: 'img/room1.jpg', tag: 'хіт сезону', area: 64, g: 4, p: 6800, d: 'Дві спальні, вітальня з дров\'яною піччю і панорамою на зимовий ліс.', am: ['2 спальні', 'кухня', 'піч', 'вид на ліс'] },
    { id: 'kryvula', n: 'Вілла «Кривуля»', img: 'img/room2.jpg', tag: 'A-frame', area: 96, g: 6, p: 9900, d: 'Будинок-трикутник зі скляним фасадом до самого даху і власним чаном.', am: ['власний чан', '3 спальні', 'сауна', 'гриль'] },
  ];
  $('[data-rooms]').innerHTML = ROOMS.map((r) => `
    <article class="room reveal">
      <div class="room__img"><img src="${r.img}" alt="${r.n}: інтер'єр" loading="lazy"><span class="room__tag">${r.tag}</span>
        <div class="room__am">${r.am.map((a) => `<span>${a}</span>`).join('')}</div></div>
      <div class="room__body">
        <h3>${r.n}</h3>
        <div class="room__meta"><span>${r.area} м²</span><span>до ${r.g} гостей</span></div>
        <p>${r.d}</p>
        <div class="room__foot"><span class="room__price"><b>${r.p.toLocaleString('uk-UA')} ₴</b> <small>/ ніч</small></span>
        <a href="#book" class="link" data-choose="${r.id}">Обрати</a></div>
      </div>
    </article>`).join('');
  watch($('[data-rooms]'));

  /* seasons */
  const ACTS = {
    summer: [
      ['Сходження на Говерлу', 'img/valley.jpg', 'з гідом', 'Найвища точка України — 2 061 м. Виїзд о 6:00, пікнік на вершині, повернення до вечері.'],
      ['Рафтинг по Пруту', 'img/sunset.jpg', '3 години', 'Пороги, бризки і обід з юшкою на березі. Підходить для новачків від 10 років.'],
      ['Ранкова йога в тумані', 'img/fog.jpg', 'щодня 7:30', 'Дерев\'яний настил над смерековим лісом, чай з чебрецем і тиша.'],
    ],
    winter: [
      ['Лижі в Буковелі', 'img/ski.jpg', '35 хв трансфер', 'Щоранку шатл до підйомників, ski-pass зі знижкою 15% для гостей.'],
      ['Снігоступи і глінтвейн', 'img/winter.jpg', 'з гідом', 'Прогулянка засніженою полониною до старої колиби, де на вас чекає вогнище.'],
      ['Вечори біля печі', 'img/window.jpg', 'щовечора', 'Книжки, пледи, гуцульські колядки від сусідів і какао з маршмелоу.'],
    ],
  };
  const COPY = {
    summer: { word: 'чути', sub: 'Дванадцять шале серед смерек, чан на дровах під зорями і ранкова кава з видом на Чорногору.', temp: '+17°', sky: 'сонячно, вітер 2 м/с', title: 'Літо в горах' },
    winter: { word: 'видно', sub: 'Сніг по коліна, піч, що потріскує, і гарячий чан, поки навколо −10°. Зима, як у дитинстві.', temp: '−6°', sky: 'легкий сніг, видимість 4 км', title: 'Зима в горах' },
  };
  const actsBox = $('[data-acts]');
  const word = $('[data-hero-word]');
  const setSeason = (s, first) => {
    document.body.dataset.season = s;
    $$('[data-season-switch] button').forEach((b) => b.setAttribute('aria-checked', String(b.dataset.s === s)));
    $$('[data-bg]').forEach((b) => b.classList.toggle('is-on', b.dataset.bg === s));
    const c = COPY[s];
    $('[data-temp]').textContent = c.temp; $('[data-sky]').textContent = c.sky; $('[data-season-title]').textContent = c.title;
    if (first) { word.textContent = c.word; $('[data-hero-sub]').textContent = c.sub; }
    else {
      word.classList.add('out');
      setTimeout(() => { word.textContent = c.word; $('[data-hero-sub]').textContent = c.sub; word.classList.remove('out'); }, 400);
    }
    actsBox.innerHTML = ACTS[s].map(([t, img, tag, d], i) => `
      <article class="act" tabindex="0" style="animation-delay:${i * 120}ms"><img src="${img}" alt="${t}" loading="lazy">
      <div><span>${tag}</span><h3>${t}</h3><p>${d}</p></div></article>`).join('');
  };
  $$('[data-season-switch]').forEach((g) => g.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) setSeason(b.dataset.s); }));
  const m = new Date().getMonth();
  setSeason(m >= 10 || m <= 2 ? 'winter' : 'summer', true);

  /* booking */
  const form = $('[data-book]');
  $('[data-room-pick]').innerHTML = ROOMS.map((r, i) => `<label><input type="radio" name="room" value="${r.id}" ${i ? '' : 'checked'}><div><b>${r.n.replace(/^(Шале|Вілла) /, '')}</b><small>${uah(r.p)} / ніч · до ${r.g} гостей</small></div></label>`).join('');
  const today = new Date();
  const setDates = (f, a, b) => { f.in.min = iso(today); f.out.min = iso(addDays(a, 1)); f.in.value = iso(a); f.out.value = iso(b); };
  setDates(form, addDays(today, 7), addDays(today, 10));
  setDates($('[data-quick]'), addDays(today, 7), addDays(today, 10));
  let ad = 2, ch = 0;
  $$('[data-c]').forEach((b) => b.addEventListener('click', () => {
    if (b.dataset.c === 'ad') ad = Math.max(1, Math.min(8, ad + +b.dataset.d)); else ch = Math.max(0, Math.min(6, ch + +b.dataset.d));
    $('[data-ad]').textContent = ad; $('[data-ch]').textContent = ch; calc();
  }));
  const sumImg = $('[data-sum-img]');
  let lastRoom = '';
  const calc = () => {
    const r = ROOMS.find((x) => x.id === form.room.value);
    const a = new Date(form.in.value + 'T12:00'), b = new Date(form.out.value + 'T12:00');
    const nights = Math.round((b - a) / 864e5);
    form.out.min = form.in.value ? iso(addDays(a, 1)) : iso(today);
    $('[data-sum-room]').textContent = r.n;
    if (r.id !== lastRoom) { lastRoom = r.id; sumImg.style.opacity = 0; setTimeout(() => { sumImg.src = r.img; sumImg.alt = r.n; sumImg.style.opacity = 1; }, 250); }
    const warn = $('[data-sum-warn]');
    if (!(nights > 0)) { $('[data-sum-dates]').textContent = 'Оберіть коректні дати'; $('[data-sum-lines]').innerHTML = ''; $('[data-sum-total]').textContent = '—'; warn.hidden = true; return null; }
    const guests = ad + ch;
    const lines = [[`${uah(r.p)} × ${nights} ${nights === 1 ? 'ніч' : nights < 5 ? 'ночі' : 'ночей'}`, r.p * nights]];
    if (form.breakfast.checked) lines.push([`Сніданки × ${guests} × ${nights}`, 350 * guests * nights]);
    if (form.chan.checked) lines.push(['Вечір у чані', r.id === 'kryvula' ? 0 : 1500]);
    if (form.transfer.checked) lines.push(['Трансфер', 2200]);
    if (form.pet.checked) lines.push([`Собака × ${nights}`, 400 * nights]);
    if (nights >= 7) lines.push(['Знижка за тиждень −10%', -Math.round(r.p * nights * .1)]);
    const total = lines.reduce((s, l) => s + l[1], 0);
    $('[data-sum-dates]').textContent = `${nice(form.in.value)} — ${nice(form.out.value)} · ${guests} ${guests === 1 ? 'гість' : guests < 5 ? 'гості' : 'гостей'}`;
    $('[data-sum-lines]').innerHTML = lines.map(([t, v]) => `<li><span>${t}</span><span>${v === 0 ? 'включено' : (v < 0 ? '−' : '') + uah(Math.abs(v))}</span></li>`).join('');
    $('[data-sum-total]').textContent = uah(total);
    warn.hidden = guests <= r.g; warn.textContent = `Шале розраховане до ${r.g} гостей — оберіть більше шале або менше гостей.`;
    return { r, nights, total, guests };
  };
  form.addEventListener('change', calc); form.addEventListener('input', calc);
  calc();

  $$('[data-choose]').forEach((a) => a.addEventListener('click', () => { form.room.value = a.dataset.choose; calc(); }));
  $('[data-quick]').addEventListener('submit', (e) => {
    e.preventDefault(); const q = e.currentTarget;
    form.in.value = q.in.value; form.out.value = q.out.value; ad = +q.g.value; ch = 0;
    $('[data-ad]').textContent = ad; $('[data-ch]').textContent = 0;
    const fit = ROOMS.find((r) => r.g >= ad); if (fit) form.room.value = fit.id;
    calc(); $('#book').scrollIntoView({ behavior: 'smooth' });
  });

  const modal = $('[data-modal]');
  const close = () => { modal.hidden = true; };
  $('[data-modal-close]').addEventListener('click', close);
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  $('[data-sum-go]').addEventListener('click', () => {
    const res = calc(); if (!res) return;
    if (res.guests > res.r.g) { $('[data-sum-warn]').animate([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 300 }); return; }
    $('[data-modal-text]').textContent = `${res.r.n}, ${nice(form.in.value)} — ${nice(form.out.value)}, ${res.nights} н., разом ${uah(res.total)}. Це демо-сайт, тож бронювання не надсилається.`;
    modal.hidden = false; $('[data-modal-close]').focus();
  });

  /* lightbox */
  const lb = $('[data-lightbox]'), lbImg = $('[data-lb-img]'), shots = $$('[data-gallery] button');
  let li = 0;
  const show = (i) => { li = (i + shots.length) % shots.length; const im = $('img', shots[li]); lbImg.src = shots[li].dataset.full; lbImg.alt = im.alt; $('[data-lb-cap]').textContent = im.alt; lbImg.style.animation = 'none'; void lbImg.offsetWidth; lbImg.style.animation = ''; };
  shots.forEach((b, i) => b.addEventListener('click', () => { show(i); lb.hidden = false; $('[data-lb-close]').focus(); }));
  $('[data-lb-close]').addEventListener('click', () => { lb.hidden = true; });
  $$('[data-lb]').forEach((b) => b.addEventListener('click', () => show(li + +b.dataset.lb)));
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.hidden = true; });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { lb.hidden = true; close(); setMenu(false); }
    if (!lb.hidden && e.key === 'ArrowRight') show(li + 1);
    if (!lb.hidden && e.key === 'ArrowLeft') show(li - 1);
  });
})();
