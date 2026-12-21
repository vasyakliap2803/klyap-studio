/* Тиша — interactions */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header, menu, parallax, word reveal */
  const header = $('#header'), retreatImg = $('.retreat > img');
  const intro = $('#introText');
  intro.innerHTML = intro.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  const words = $$('.w', intro);
  let ticking = false;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', scrollY > 60);
    const r = intro.getBoundingClientRect();
    const p = Math.min(Math.max((innerHeight * .85 - r.top) / (r.height + innerHeight * .35), 0), 1);
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('on', i < n));
    if (!reduce) {
      const rr = retreatImg.parentElement.getBoundingClientRect();
      if (rr.bottom > 0 && rr.top < innerHeight) retreatImg.style.transform = `translate3d(0,${(rr.top / innerHeight) * -70}px,0)`;
    }
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  const burger = $('#burger'), nav = $('#nav');
  const setMenu = o => { nav.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('a', nav).forEach(a => a.classList.toggle('is-active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* reveal */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const sib = $$(':scope > .reveal', e.target.parentElement);
    e.target.style.transitionDelay = `${Math.max(sib.indexOf(e.target), 0) * 110}ms`;
    e.target.classList.add('is-in'); io.unobserve(e.target);
  }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* breathing 4-7-8 */
  const orb = $('#orb'), phaseEl = $('#orbPhase'), countEl = $('#orbCount'), btn = $('#breatheBtn'), arc = $('#orbArc');
  const phases = [['Вдих', 4, 1], ['Затримка', 7, 1], ['Видих', 8, .6]];
  const CYCLES = 4, TOTAL = 19 * CYCLES;
  let timer = null, sec = 0;
  const stop = (done) => {
    clearInterval(timer); timer = null;
    orb.style.transitionDuration = '1.5s'; orb.style.transform = 'scale(.6)';
    phaseEl.textContent = done ? 'Готово' : 'Готові?';
    countEl.textContent = done ? 'як ви почуваєтесь?' : 'натисніть «Почати»';
    arc.style.strokeDashoffset = 603;
    btn.textContent = done ? 'Ще раз' : 'Почати 4 цикли';
  };
  const tick = () => {
    if (sec >= TOTAL) return stop(true);
    const cycle = Math.floor(sec / 19), t = sec % 19;
    let acc = 0, ph;
    for (const p of phases) { if (t < acc + p[1]) { ph = p; break; } acc += p[1]; }
    const left = ph[1] - (t - acc);
    if (t === acc) { orb.style.transitionDuration = ph[1] + 's'; orb.style.transform = `scale(${ph[2]})`; }
    phaseEl.textContent = ph[0];
    countEl.textContent = `${left} · цикл ${cycle + 1} з ${CYCLES}`;
    arc.style.strokeDashoffset = 603 - 603 * ((sec + 1) / TOTAL);
    sec++;
  };
  arc.style.transition = 'stroke-dashoffset 1s linear';
  btn.addEventListener('click', () => {
    if (timer) return stop(false);
    sec = 0; btn.textContent = 'Зупинити'; orb.style.transform = 'scale(.6)';
    tick(); timer = setInterval(tick, 1000);
  });

  /* carousel */
  const car = $('#carousel');
  const go = d => car.scrollBy({ left: d * ($('.card', car).offsetWidth + 22), behavior: reduce ? 'auto' : 'smooth' });
  $('#pPrev').addEventListener('click', () => go(-1));
  $('#pNext').addEventListener('click', () => go(1));
  car.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });

  /* schedule */
  const col = { 'Хатха': '#7d8b6a', 'Віньяса': '#c4643f', 'Інь': '#8a7bb0', 'Медитація': '#c9a24a' };
  const teachers = ['Олена', 'Тарас', 'Марія', 'Віра', 'Остап'];
  const types = Object.keys(col);
  const dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'];
  const week = dayNames.map((d, i) => {
    const slots = i < 5 ? ['07:30', '10:00', '18:30', '20:00'] : ['10:00', '12:00', '17:00'];
    return slots.map((t, k) => {
      let ty = types[(i + k * 3) % 4];
      if (t === '07:30') ty = 'Хатха';
      if (t === '20:00') ty = i === 4 ? 'Медитація' : 'Інь';
      return { t, ty, who: teachers[(i * 2 + k) % teachers.length] };
    });
  });
  const todayIdx = (new Date().getDay() + 6) % 7;
  $('#week').innerHTML = week.map((s, i) => `<div class="day${i === todayIdx ? ' today' : ''}"><h3>${dayNames[i]}${i === todayIdx ? ' · сьогодні' : ''}</h3>${s.map(c => `<div class="slot" data-t="${c.ty}" style="--c:${col[c.ty]}"><time>${c.t}</time><b>${c.ty}</b><small>${c.who}</small></div>`).join('')}</div>`).join('');
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#chips button').forEach(x => x.classList.toggle('is-on', x === b));
    $$('.slot').forEach(s => s.classList.toggle('dim', b.dataset.f !== 'all' && s.dataset.t !== b.dataset.f));
  });

  /* countdown */
  const target = new Date(2027, 4, 14, 9, 0, 0);
  const pad = n => String(n).padStart(2, '0');
  const cd = () => {
    let s = Math.max(0, Math.floor((target - new Date()) / 1000));
    const v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    $$('#countdown b').forEach(b => { b.textContent = b.dataset.u === 'd' ? v.d : pad(v[b.dataset.u]); });
  };
  cd(); setInterval(cd, 1000);

  /* join form */
  const form = $('#joinForm'), msg = $('#joinMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const okN = form.name.value.trim().length > 1, okP = form.phone.value.replace(/\D/g, '').length >= 10;
    form.name.classList.toggle('is-err', !okN); form.phone.classList.toggle('is-err', !okP);
    if (!okN || !okP) { msg.textContent = 'Залиште, будь ласка, імʼя та номер.'; return; }
    msg.textContent = `Дякуємо, ${form.name.value.trim()}! Практика: ${form.p.value}. Це демо — повідомлення не надсилається 🌿`;
    form.reset();
  });
})();
