/* Світлотінь — interactions */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (n) => n.toLocaleString('uk-UA').replace(/,/g, ' ') + ' ₴';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Toast ---------- */
  const toast = $('[data-toast]');
  let tt;
  const say = (t) => { toast.textContent = t; toast.classList.add('is-shown'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-shown'), 2800); };

  /* ---------- Scroll: progress, header, parallax ---------- */
  const bar = $('[data-progress]');
  const header = $('[data-header]');
  const heroImg = $('[data-parallax] img');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    header.classList.toggle('is-scrolled', scrollY > 10);
    if (!reduce && scrollY < innerHeight * 1.2) heroImg.style.transform = `scale(1.15) translateY(${scrollY * .08}px)`;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Menu ---------- */
  const burger = $('[data-burger]');
  const setMenu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', String(o)); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  const navIO = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) $$('.nav a').forEach((a) => a.classList.toggle('is-current', a.hash === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => navIO.observe(s));

  /* ---------- Services ---------- */
  const services = [
    { key: 'portrait', tab: 'Портрет', title: 'Портретна зйомка', text: 'Година в студії з фотографом, візажистом і стилістом. Допоможемо з образом і позуванням — навіть якщо ви «не фотогенічні».', price: 4500, imgs: ['p1.jpg', 'p6.jpg'], list: ['1 година зйомки, 2 образи', '15 фото в ретуші', 'Візаж і зачіска — +1 800 ₴'] },
    { key: 'wedding', tab: 'Весілля', title: 'Весільний день', text: 'Від зборів нареченої до першого танцю. Працюємо в парі з другим фотографом, щоб нічого не пропустити.', price: 28000, imgs: ['w1.jpg', 'w4.jpg'], list: ['До 10 годин зйомки', '400+ фото в кольорокорекції', 'Фотокнига 30×30 у подарунок'] },
    { key: 'family', tab: 'Сім\'я', title: 'Сімейна історія', text: 'Справжні емоції без натягнутих посмішок. Дітям — іграшки й мильні бульбашки, батькам — спокій.', price: 6000, imgs: ['f1.jpg', 'f2.jpg'], list: ['1,5 години в студії або на природі', '30 фото в ретуші', 'До 6 людей у кадрі'] },
    { key: 'business', tab: 'Бізнес', title: 'Бізнес-портрет', text: 'Фото для LinkedIn, сайту компанії та медіа. Знімаємо команду в одному стилі за один день.', price: 2500, imgs: ['p5.jpg', 'cam.jpg'], list: ['20 хвилин на людину', '3 фото в ретуші', 'Знижка від 5 людей — 15%'] }
  ];
  const tabsEl = $('[data-tabs]');
  const svcEl = $('[data-service]');
  tabsEl.innerHTML = services.map((s, i) => `<button role="tab" aria-selected="${i === 0}" data-svc="${i}">${s.tab}</button>`).join('');
  const showSvc = (i) => {
    const s = services[i];
    $$('[data-svc]').forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.svc === i)));
    svcEl.innerHTML = `
      <div class="service__imgs">${s.imgs.map((m) => `<img src="img/${m}" alt="${s.title}">`).join('')}</div>
      <div class="service__body">
        <h3>${s.title}</h3><p>${s.text}</p>
        <div class="service__price"><span class="muted">від</span><b>${money(s.price)}</b></div>
        <ul>${s.list.map((l) => `<li>${l}</li>`).join('')}</ul>
        <a href="#booking" class="btn btn--blue">Обрати дату</a>
      </div>`;
  };
  tabsEl.addEventListener('click', (e) => { const b = e.target.closest('[data-svc]'); if (b) showSvc(+b.dataset.svc); });
  showSvc(0);

  /* ---------- Portfolio ---------- */
  const shots = [
    { img: 'p1.jpg', cat: 'portrait', t: 'Синє світло', a: 'Дарина Біла' },
    { img: 'w1.jpg', cat: 'wedding', t: 'Букет нареченої', a: 'Остап Мирон' },
    { img: 'p3.jpg', cat: 'portrait', t: 'Рожевий фон', a: 'Дарина Біла' },
    { img: 'f1.jpg', cat: 'family', t: 'Тато й діти', a: 'Яна Квітка' },
    { img: 'p4.jpg', cat: 'portrait', t: 'Денім', a: 'Дарина Біла' },
    { img: 'w2.jpg', cat: 'wedding', t: 'Кулі в небо', a: 'Остап Мирон' },
    { img: 'p7.jpg', cat: 'portrait', t: 'Веснянки', a: 'Яна Квітка' },
    { img: 'w3.jpg', cat: 'wedding', t: 'Обручки', a: 'Остап Мирон' },
    { img: 'f2.jpg', cat: 'family', t: 'Золота година', a: 'Яна Квітка' },
    { img: 'p6.jpg', cat: 'portrait', t: 'Low key', a: 'Дарина Біла' }
  ];
  const pf = $('[data-pf]');
  pf.innerHTML = shots.map((s, i) => `
    <button class="shot" data-cat="${s.cat}" data-i="${i}" aria-label="Відкрити фото: ${s.t}">
      <div class="shot__img"><img src="img/${s.img}" alt="${s.t}" loading="lazy" draggable="false"></div>
      <p><b>${s.t}</b><span>${s.a}</span></p>
    </button>`).join('');
  let vis = shots.map((_, i) => i);
  $('[data-pf-filter]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('[data-pf-filter] button').forEach((x) => x.classList.toggle('is-active', x === b));
    vis = [];
    $$('.shot').forEach((s) => {
      const ok = b.dataset.f === 'all' || s.dataset.cat === b.dataset.f;
      s.classList.toggle('is-hidden', !ok); if (ok) vis.push(+s.dataset.i);
    });
    pf.scrollTo({ left: 0, behavior: 'smooth' });
  });
  const stepW = () => ($('.shot:not(.is-hidden)')?.offsetWidth || 300) + 18;
  $('[data-pf-prev]').addEventListener('click', () => pf.scrollBy({ left: -stepW(), behavior: 'smooth' }));
  $('[data-pf-next]').addEventListener('click', () => pf.scrollBy({ left: stepW(), behavior: 'smooth' }));
  pf.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') pf.scrollBy({ left: stepW(), behavior: 'smooth' });
    if (e.key === 'ArrowLeft') pf.scrollBy({ left: -stepW(), behavior: 'smooth' });
  });
  // drag to scroll
  let down = false, sx = 0, sl = 0, moved = false;
  pf.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = pf.scrollLeft; });
  addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; pf.classList.add('is-drag'); } pf.scrollLeft = sl - dx; });
  addEventListener('pointerup', () => { down = false; pf.classList.remove('is-drag'); });

  /* ---------- Lightbox ---------- */
  const lb = $('[data-lightbox]'), lbImg = $('[data-lb-img]'), lbCap = $('[data-lb-cap]');
  let li = 0;
  const lbShow = (i) => { li = i; lbImg.src = 'img/' + shots[i].img; lbImg.alt = shots[i].t; lbCap.textContent = `${shots[i].t} — ${shots[i].a}`; };
  const lbOpen = (i) => { lbShow(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); $('[data-lb-close]').focus(); };
  const lbClose = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); };
  const lbStep = (d) => { const k = vis.indexOf(li); lbShow(vis[(k + d + vis.length) % vis.length]); };
  pf.addEventListener('click', (e) => { const s = e.target.closest('.shot'); if (s && !moved) lbOpen(+s.dataset.i); });
  $('[data-lb-close]').addEventListener('click', lbClose);
  $('[data-lb-prev]').addEventListener('click', () => lbStep(-1));
  $('[data-lb-next]').addEventListener('click', () => lbStep(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { lbClose(); setMenu(false); }
    if (lb.classList.contains('is-open') && e.key === 'ArrowLeft') lbStep(-1);
    if (lb.classList.contains('is-open') && e.key === 'ArrowRight') lbStep(1);
  });

  /* ---------- Before / after ---------- */
  const ba = $('[data-ba]');
  $('[data-ba-range]').addEventListener('input', (e) => ba.style.setProperty('--x', e.target.value + '%'));

  /* ---------- Booking ---------- */
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const months = ['січень', 'лютий', 'березень', 'квітень', 'травень', 'червень', 'липень', 'серпень', 'вересень', 'жовтень', 'листопад', 'грудень'];
  const monthsGen = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  const hours = [9, 11, 13, 15, 17, 19];
  const state = { hall: 'Біла', price: 900, view: new Date(today.getFullYear(), today.getMonth(), 1), date: null, time: null, dur: 2 };
  const busyDay = (d) => (d.getDate() * 7 + d.getMonth() * 3) % 11 === 0;
  const busyHour = (d, h) => (d.getDate() + h + state.price / 100) % 5 === 0;
  const calEl = $('[data-cal]'), timesEl = $('[data-times]');

  const renderCal = () => {
    const y = state.view.getFullYear(), m = state.view.getMonth();
    $('[data-cal-title]').textContent = `${months[m]} ${y}`;
    $('[data-cal-prev]').disabled = y === today.getFullYear() && m === today.getMonth();
    const first = (new Date(y, m, 1).getDay() + 6) % 7;
    const days = new Date(y, m + 1, 0).getDate();
    let html = '<span></span>'.repeat(first);
    for (let d = 1; d <= days; d++) {
      const dt = new Date(y, m, d);
      const past = dt < today, busy = !past && busyDay(dt);
      const cls = [busy ? 'is-busy' : '', +dt === +today ? 'is-today' : '', state.date && +dt === +state.date ? 'is-active' : ''].join(' ');
      html += `<button type="button" class="${cls}" data-d="${d}" ${past || busy ? 'disabled' : ''} aria-label="${d} ${monthsGen[m]}${busy ? ', зайнято' : ''}">${d}</button>`;
    }
    calEl.innerHTML = html;
  };
  const renderTimes = () => {
    timesEl.innerHTML = hours.map((h) => {
      const dis = !state.date || busyHour(state.date, h) || h + state.dur > 22;
      return `<button type="button" data-t="${h}" class="${state.time === h ? 'is-active' : ''}" ${dis ? 'disabled' : ''}>${h}:00</button>`;
    }).join('');
  };
  const sum = () => {
    $('[data-s-hall]').textContent = state.hall;
    $('[data-s-date]').textContent = state.date ? `${state.date.getDate()} ${monthsGen[state.date.getMonth()]}` : '—';
    $('[data-s-time]').textContent = state.time ? `${state.time}:00–${state.time + state.dur}:00` : '—';
    $('[data-s-total]').textContent = money(state.price * state.dur);
    $('[data-hours]').textContent = state.dur + ' год';
  };
  calEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-d]'); if (!b) return;
    state.date = new Date(state.view.getFullYear(), state.view.getMonth(), +b.dataset.d);
    state.time = null; renderCal(); renderTimes(); sum();
  });
  timesEl.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; state.time = +b.dataset.t; renderTimes(); sum(); });
  $('[data-cal-prev]').addEventListener('click', () => { state.view.setMonth(state.view.getMonth() - 1); renderCal(); });
  $('[data-cal-next]').addEventListener('click', () => { state.view.setMonth(state.view.getMonth() + 1); renderCal(); });
  $('[data-hall]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('[data-hall] button').forEach((x) => x.classList.toggle('is-active', x === b));
    state.hall = b.dataset.name; state.price = +b.dataset.price; state.time = null; renderTimes(); sum();
  });
  $$('[data-h]').forEach((b) => b.addEventListener('click', () => {
    state.dur = Math.min(8, Math.max(1, state.dur + +b.dataset.h));
    if (state.time && state.time + state.dur > 22) state.time = null;
    renderTimes(); sum();
  }));
  $('[data-book]').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget, msg = $('[data-msg]');
    if (!state.date || !state.time) { msg.textContent = 'Оберіть дату й час у календарі'; return; }
    let ok = true;
    [f.name, f.phone].forEach((i) => { const bad = i.value.trim().length < 2 || (i === f.phone && i.value.replace(/\D/g, '').length < 10); i.classList.toggle('is-error', bad); if (bad) ok = false; });
    if (!ok) { msg.textContent = 'Перевірте ім\'я та телефон'; return; }
    msg.textContent = '';
    say(`Зала «${state.hall}» заброньована на ${$('[data-s-date]').textContent}, ${$('[data-s-time]').textContent}`);
    f.reset(); state.time = null; renderTimes(); sum();
  });
  renderCal(); renderTimes(); sum();

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });
})();
