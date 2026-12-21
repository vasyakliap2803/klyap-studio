/* IRONHIVE — interactions */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = n => Math.round(n).toLocaleString('uk-UA');

  /* header, progress, parallax, to-top */
  const header = $('#header'), bar = $('.progress span'), toTop = $('#toTop'), heroBg = $('.hero__bg');
  let ticking = false;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    header.classList.toggle('is-scrolled', y > 40);
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    toTop.classList.toggle('is-shown', y > 800);
    if (!reduce && y < innerHeight) heroBg.style.transform = `translate3d(0,${y * 0.3}px,0)`;
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  /* burger */
  const burger = $('#burger'), nav = $('#nav');
  const setMenu = open => { nav.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); document.body.style.overflow = open ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* active nav link */
  const links = $$('a', nav);
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle('is-active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id], footer[id]').forEach(s => spy.observe(s));

  /* reveal + counters */
  const count = el => {
    const end = +el.dataset.count, t0 = performance.now(), dur = 1600;
    const step = t => { const p = Math.min((t - t0) / dur, 1); el.textContent = fmt(end * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(step); };
    reduce ? el.textContent = fmt(end) : requestAnimationFrame(step);
  };
  const revealer = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, sibs = $$('.reveal', el.parentElement);
    el.style.transitionDelay = `${Math.max(sibs.indexOf(el), 0) * 90}ms`;
    el.classList.add('is-in');
    $$('[data-count]', el).forEach(count);
    revealer.unobserve(el);
  }), { threshold: .15 });
  $$('.reveal').forEach(el => revealer.observe(el));

  /* schedule */
  const days = [['Пн', 'Понеділок'], ['Вт', 'Вівторок'], ['Ср', 'Середа'], ['Чт', 'Четвер'], ['Пт', 'Пʼятниця'], ['Сб', 'Субота'], ['Нд', 'Неділя']];
  const pool = [
    ['Табата', 'Середній', 'Дарина М.'], ['Силова база', 'Новачок', 'Артем К.'], ['Кросфіт WOD', 'Профі', 'Дарина М.'],
    ['Бокс для всіх', 'Новачок', 'Олег Р.'], ['Сайкл', 'Середній', 'Ірина П.'], ['Стретчинг', 'Новачок', 'Ірина П.'],
    ['Функціональний', 'Середній', 'Максим Л.'], ['Спаринги', 'Профі', 'Олег Р.'], ['Пілатес', 'Новачок', 'Анна С.'], ['Hyrox-підготовка', 'Профі', 'Максим Л.']
  ];
  const times = ['07:00', '08:30', '12:00', '18:00', '19:30', '21:00'];
  const plan = days.map((_, d) => times.map((t, i) => { const c = pool[(d * 3 + i * 7) % pool.length]; return { t, n: c[0], l: c[1], w: c[2], s: (d * 5 + i * 3) % 9 + 2 }; }));
  let day = (new Date().getDay() + 6) % 7, level = 'all';
  const booked = new Set();
  const daysEl = $('#days'), list = $('#classes');
  daysEl.innerHTML = days.map((d, i) => `<button role="tab" data-d="${i}" aria-selected="${i === day}" class="${i === day ? 'is-on' : ''}">${d[0]}<small>${d[1]}</small></button>`).join('');
  const render = () => {
    const rows = plan[day].filter(c => level === 'all' || c.l === level);
    list.innerHTML = rows.length ? rows.map((c, i) => {
      const id = `${day}-${c.t}`, b = booked.has(id);
      return `<li style="animation-delay:${i * 60}ms"><time>${c.t}</time><h3>${c.n}</h3><span class="lvl" data-l="${c.l}">${c.l}</span><span class="who">${c.w}</span><span class="spots">${b ? c.s - 1 : c.s} місць</span><button data-id="${id}" class="${b ? 'is-booked' : ''}">${b ? 'Ви записані ✓' : 'Записатись'}</button></li>`;
    }).join('') : '<li class="empty">Цього дня немає занять такого рівня.</li>';
  };
  daysEl.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    day = +b.dataset.d;
    $$('button', daysEl).forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
    render();
  });
  $('#levelFilter').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    level = b.dataset.level;
    $$('.chip').forEach(x => x.classList.toggle('is-on', x === b));
    render();
  });
  list.addEventListener('click', e => {
    const b = e.target.closest('button[data-id]'); if (!b) return;
    booked.has(b.dataset.id) ? booked.delete(b.dataset.id) : booked.add(b.dataset.id);
    render();
  });
  render();

  /* calorie calculator */
  const ids = ['age', 'height', 'weight'];
  const fill = r => r.style.setProperty('--p', `${(r.value - r.min) / (r.max - r.min) * 100}%`);
  const calc = () => {
    const [a, h, w] = ids.map(i => +$('#' + i).value);
    ids.forEach(i => { $('#' + i + 'Out').textContent = $('#' + i).value; fill($('#' + i)); });
    const male = $('input[name=sex]:checked').value === 'm';
    const bmr = 10 * w + 6.25 * h - 5 * a + (male ? 5 : -161);
    const tdee = bmr * +$('#activity').value;
    const bmi = w / (h / 100) ** 2;
    $('#kcal').textContent = fmt(tdee);
    $('#kcalCut').textContent = fmt(tdee * 0.82);
    $('#bmi').textContent = bmi.toFixed(1);
    const [txt, col] = bmi < 18.5 ? ['недостатня вага', '#4ea8ff'] : bmi < 25 ? ['норма', '#3ddc84'] : bmi < 30 ? ['надлишкова вага', '#ffb020'] : ['ожиріння', '#ff4119'];
    $('#bmiTxt').textContent = txt; $('#bmi').style.color = col;
    $('#gaugeDot').style.left = `${Math.min(Math.max((bmi - 14) / (40 - 14), 0), 1) * 100}%`;
  };
  $('#calcForm').addEventListener('input', calc);
  calc();

  /* billing toggle */
  $('#billing').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#billing button').forEach(x => x.classList.toggle('is-on', x === b));
    $$('.plan__price b').forEach(el => {
      el.style.opacity = 0;
      setTimeout(() => { el.textContent = fmt(el.dataset[b.dataset.period]); el.style.opacity = 1; }, 180);
    });
  });

  /* trial form */
  const form = $('#trialForm'), msg = $('#trialMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name, phone = form.phone;
    const okName = name.value.trim().length > 1, okPhone = phone.value.replace(/\D/g, '').length >= 10;
    name.classList.toggle('is-err', !okName); phone.classList.toggle('is-err', !okPhone);
    if (!okName || !okPhone) { msg.textContent = 'Перевір імʼя та номер телефону.'; return; }
    msg.textContent = `Дякуємо, ${name.value.trim()}! Це демо-сайт, тож дзвінка не буде, але форма працює ✓`;
    form.reset();
  });
  form.phone.addEventListener('input', e => {
    let d = e.target.value.replace(/\D/g, '');
    if (!d.startsWith('380')) d = '380' + d.replace(/^3?8?0?/, '');
    d = d.slice(0, 12);
    const p = [d.slice(0, 3), d.slice(3, 5), d.slice(5, 8), d.slice(8, 10), d.slice(10, 12)].filter(Boolean);
    e.target.value = '+' + p.join(' ');
  });
})();
