/* ОБЕРТИ — interactions */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = n => Math.round(n).toLocaleString('uk-UA').replace(/,/g, ' ');

  /* header, progress, to-top, parallax */
  const header = $('#header'), bar = $('.progress span'), toTop = $('#toTop'), promoBg = $('.promo__bg');
  let tick = false;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('is-scrolled', y > 40);
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    toTop.classList.toggle('is-shown', y > 800);
    if (promoBg && !reduce) {
      const r = promoBg.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) promoBg.style.transform = `translateY(${((r.top + r.height / 2 - innerHeight / 2) * -0.12).toFixed(1)}px)`;
    }
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { requestAnimationFrame(onScroll); tick = true; } }, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* burger */
  const burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    burger.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open);
  });
  $$('a', nav).forEach(a => a.addEventListener('click', () => { nav.classList.remove('is-open'); burger.classList.remove('is-open'); burger.setAttribute('aria-expanded', false); }));

  /* reveal */
  const revObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); revObs.unobserve(e.target); }
  }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; revObs.observe(el); });

  /* counters */
  const cntObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, t0 = performance.now(), d = reduce ? 0 : 1600;
    const step = t => { const p = d ? Math.min((t - t0) / d, 1) : 1; el.textContent = fmt(to * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); cntObs.unobserve(el);
  }), { threshold: .5 });
  $$('[data-count]').forEach(el => cntObs.observe(el));

  /* service filter */
  $('#svcFilter').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip', e.currentTarget).forEach(c => c.classList.toggle('is-on', c === b));
    const f = b.dataset.f;
    $$('#svcGrid .card').forEach(c => c.classList.toggle('is-hidden', f !== 'all' && c.dataset.cat !== f));
  });

  /* calculator */
  const works = [
    ['Діагностика ходової', 400, .5], ['Заміна мастила + фільтр', 450, .7], ['Заміна колодок (вісь)', 600, 1],
    ['Заміна ременя ГРМ', 2800, 4], ['Розвал-сходження', 700, 1], ['Шиномонтаж R15–R18', 800, .5],
    ['Заміна амортизаторів (пара)', 1400, 2], ['Чистка форсунок', 1200, 2], ['Заправка кондиціонера', 900, 1],
    ['Мийка + хімчистка', 2200, 4]
  ];
  const wbox = $('#works');
  wbox.innerHTML = works.map((w, i) => `<label class="chk"><input type="checkbox" value="${i}"${i === 1 ? ' checked' : ''}>${w[0]}<em>${fmt(w[1])} ₴</em></label>`).join('');
  const total = $('#total'), hours = $('#hours'), list = $('#sumList'), promo = $('#promo');
  let shown = 0;
  const animateTo = v => {
    const from = shown, t0 = performance.now();
    const st = t => { const p = reduce ? 1 : Math.min((t - t0) / 450, 1); total.textContent = fmt(from + (v - from) * p); if (p < 1) requestAnimationFrame(st); else shown = v; };
    requestAnimationFrame(st);
  };
  const calc = () => {
    const k = +$('input[name=cls]:checked').value;
    const sel = $$('input:checked', wbox).map(i => works[+i.value]);
    let sum = sel.reduce((s, w) => s + w[1] * k, 0);
    if (promo.checked) sum *= .9;
    const h = sel.reduce((s, w) => s + w[2], 0);
    hours.textContent = h ? `${h.toString().replace('.', ',')} год` : '0 год';
    list.innerHTML = sel.length ? sel.map(w => `<li><span>${w[0]}</span><span>${fmt(w[1] * k)} ₴</span></li>`).join('') : '<li class="muted">Оберіть хоча б одну послугу</li>';
    animateTo(sum);
  };
  $('#calc').addEventListener('change', calc);
  calc();

  /* promo countdown: to the end of next February */
  const now = new Date();
  const end = new Date(now.getMonth() < 2 ? now.getFullYear() : now.getFullYear() + 1, 1, 28, 23, 59, 59);
  const tb = $$('#timer b');
  const tickT = () => {
    let s = Math.max(0, Math.floor((end - new Date()) / 1000));
    const v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
    v.forEach((n, i) => tb[i].textContent = String(n).padStart(2, '0'));
  };
  tickT(); setInterval(tickT, 1000);

  /* reviews slider */
  const track = $('#revTrack');
  const slide = dir => { const c = track.firstElementChild; track.scrollBy({ left: dir * (c.offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth' }); };
  $('#revPrev').addEventListener('click', () => slide(-1));
  $('#revNext').addEventListener('click', () => slide(1));
  track.tabIndex = 0;
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') slide(1); if (e.key === 'ArrowLeft') slide(-1); });

  /* FAQ: one open at a time */
  $$('#acc details').forEach(d => d.addEventListener('toggle', () => { if (d.open) $$('#acc details').forEach(o => { if (o !== d) o.open = false; }); }));

  /* booking: days + slots */
  const daysEl = $('#days'), slotsEl = $('#slots');
  const wd = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const days = Array.from({ length: 10 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d; });
  daysEl.innerHTML = days.map((d, i) => `<button type="button" class="day${i === 0 ? ' is-on' : ''}" data-i="${i}">${wd[d.getDay()]}<b>${d.getDate()}</b></button>`).join('');
  const renderSlots = i => {
    const d = days[i], sun = d.getDay() === 0, from = sun ? 10 : 8, to = sun ? 16 : 20;
    const out = [];
    for (let h = from; h < to; h++) {
      const busy = (h * 7 + d.getDate() * 3) % 5 === 0;
      out.push(`<button type="button" class="slot" ${busy ? 'disabled' : ''}>${h}:00</button>`);
    }
    slotsEl.innerHTML = out.join('');
  };
  renderSlots(0);
  daysEl.addEventListener('click', e => {
    const b = e.target.closest('.day'); if (!b) return;
    $$('.day', daysEl).forEach(x => x.classList.toggle('is-on', x === b));
    renderSlots(+b.dataset.i);
  });
  slotsEl.addEventListener('click', e => {
    const b = e.target.closest('.slot'); if (!b || b.disabled) return;
    $$('.slot', slotsEl).forEach(x => x.classList.toggle('is-on', x === b));
  });

  const phoneOk = v => v.replace(/\D/g, '').length >= 10;
  const bf = $('#bookForm'), msg = $('#bookMsg');
  bf.addEventListener('submit', e => {
    e.preventDefault();
    const n = bf.elements.name, p = bf.elements.phone;
    n.classList.toggle('bad', !n.value.trim()); p.classList.toggle('bad', !phoneOk(p.value));
    const slot = $('.slot.is-on', slotsEl), day = $('.day.is-on', daysEl);
    if (!n.value.trim() || !phoneOk(p.value)) { msg.className = 'form__msg err'; msg.textContent = 'Вкажіть ім’я та телефон'; return; }
    if (!slot) { msg.className = 'form__msg err'; msg.textContent = 'Оберіть вільний час'; return; }
    const d = days[+day.dataset.i];
    msg.className = 'form__msg ok';
    msg.textContent = `Дякуємо, ${n.value.trim()}! Чекаємо вас ${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')} о ${slot.textContent}. (демо-форма)`;
    bf.reset(); slot.classList.remove('is-on');
  });

  const qf = $('#quick');
  qf.addEventListener('submit', e => {
    e.preventDefault();
    const note = $('.quick__note', qf);
    if (!phoneOk(qf.elements.phone.value)) { note.textContent = 'Перевірте номер телефону'; note.style.color = '#ff6b6b'; return; }
    note.style.color = '#3ddc84'; note.textContent = 'Заявку прийнято! Передзвонимо за 10 хвилин (демо)';
    qf.reset();
  });
})();
