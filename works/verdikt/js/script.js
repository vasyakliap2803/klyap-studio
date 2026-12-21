/* ВЕРДИКТ — interactions */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header + active link + parallax */
  const header = $('#header'), whyBg = $('.why__bg');
  const secs = $$('main section[id]'), links = $$('#nav a');
  let tick = false;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', scrollY > 20);
    let cur = '';
    secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
    links.forEach(a => a.classList.toggle('is-active', a.hash === '#' + cur));
    if (whyBg && !reduce) {
      const r = whyBg.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) whyBg.style.transform = `translateY(${((r.top + r.height / 2 - innerHeight / 2) * -0.15).toFixed(1)}px)`;
    }
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { requestAnimationFrame(onScroll); tick = true; } }, { passive: true });
  onScroll();

  /* burger */
  const burger = $('#burger'), nav = $('#nav');
  const setNav = open => { nav.classList.toggle('is-open', open); burger.classList.toggle('is-open', open); burger.setAttribute('aria-expanded', open); };
  burger.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  links.forEach(a => a.addEventListener('click', () => setNav(false)));

  /* reveal */
  const revObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); revObs.unobserve(e.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 90}ms`; revObs.observe(el); });

  /* counters */
  const cntObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, t0 = performance.now();
    const st = t => { const p = reduce ? 1 : Math.min((t - t0) / 1800, 1); el.textContent = Math.round(to * (1 - (1 - p) ** 4)).toLocaleString('uk-UA'); if (p < 1) requestAnimationFrame(st); };
    requestAnimationFrame(st); cntObs.unobserve(el);
  }), { threshold: .6 });
  $$('[data-count]').forEach(el => cntObs.observe(el));

  /* practice tabs */
  const practices = [
    { t: 'Корпоративне право', n: 'Бізнес', img: 'contract', d: 'Структуруємо бізнес, захищаємо власників і супроводжуємо угоди від due diligence до закриття.', l: ['Реєстрація та реструктуризація компаній', 'Корпоративні договори та опціони', 'Захист від рейдерства', 'Угоди M&A'], p: 'від 25 000 ₴' },
    { t: 'Судові спори', n: 'Litigation', img: 'columns', d: 'Представляємо клієнтів у господарських, цивільних та адміністративних судах усіх інстанцій.', l: ['Стягнення заборгованості', 'Спори з держорганами', 'Касація у Верховному Суді', 'Виконання рішень'], p: 'від 15 000 ₴ / інстанція' },
    { t: 'Нерухомість і земля', n: 'Real estate', img: 'books', d: 'Перевіряємо об’єкти перед купівлею, супроводжуємо будівництво та захищаємо права інвесторів.', l: ['Юридична перевірка об’єкта', 'Спори із забудовниками', 'Оренда та викуп землі', 'Узаконення перепланувань'], p: 'від 8 000 ₴' },
    { t: 'Сімейне право', n: 'Приватним', img: 'notes', d: 'Делікатно вирішуємо найболючіші питання: розлучення, поділ майна, місце проживання дітей.', l: ['Розлучення та поділ майна', 'Аліменти, в т.ч. з-за кордону', 'Шлюбні договори', 'Спадкові спори'], p: 'від 10 000 ₴' },
    { t: 'Податки', n: 'Tax', img: 'sign', d: 'Супроводжуємо податкові перевірки та оскаржуємо донарахування в адміністративному і судовому порядку.', l: ['Супровід перевірок', 'Оскарження ППР', 'Блокування податкових накладних', 'Податкове планування'], p: 'від 12 000 ₴' },
    { t: 'Кримінальний захист', n: 'White collar', img: 'library', d: 'Захищаємо керівників і компанії в економічних кримінальних провадженнях, супровід обшуків 24/7.', l: ['Виїзд на обшук за 60 хвилин', 'Скасування арештів майна', 'Захист у суді', 'Комплаєнс і превенція'], p: 'від 20 000 ₴' }
  ];
  const tabs = $('#tabs'), panel = $('#panel');
  tabs.innerHTML = practices.map((p, i) => `<button class="tab${i ? '' : ' is-on'}" role="tab" aria-selected="${!i}" data-i="${i}">${p.t}<span>${p.n}</span></button>`).join('');
  const show = i => {
    const p = practices[i];
    panel.innerHTML = `<div class="pp__img"><img src="img/${p.img}.jpg" alt=""></div><div class="pp__body"><h3>${p.t}</h3><p>${p.d}</p><ul>${p.l.map(x => `<li>${x}</li>`).join('')}</ul><div class="pp__price"><b>${p.p}</b><a href="#assess" class="link">Обговорити справу →</a></div></div>`;
    $$('.tab', tabs).forEach((b, j) => { b.classList.toggle('is-on', j === i); b.setAttribute('aria-selected', j === i); });
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) show(+b.dataset.i); });
  tabs.addEventListener('keydown', e => {
    const i = $$('.tab', tabs).findIndex(b => b.classList.contains('is-on'));
    const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (d) { e.preventDefault(); const n = (i + d + practices.length) % practices.length; show(n); $$('.tab', tabs)[n].focus(); }
  });
  show(0);

  /* testimonials slider */
  const slides = $('#slides'), dots = $('#dots'), count = slides.children.length;
  let cur = 0, timer;
  dots.innerHTML = Array.from({ length: count }, (_, i) => `<button aria-label="Відгук ${i + 1}"${i ? '' : ' class="is-on"'}></button>`).join('');
  const go = i => { cur = (i + count) % count; slides.style.transform = `translateX(-${cur * 100}%)`; $$('button', dots).forEach((b, j) => b.classList.toggle('is-on', j === cur)); };
  const auto = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => go(cur + 1), 6000); };
  dots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { go($$('button', dots).indexOf(b)); auto(); } });
  let sx = null;
  slides.addEventListener('pointerdown', e => sx = e.clientX);
  slides.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; if (Math.abs(dx) > 40) { go(cur + (dx < 0 ? 1 : -1)); auto(); } sx = null; });
  auto();

  /* wizard */
  const wz = $('#wizard'), pages = $$('.wpage', wz), back = $('#wback'), next = $('#wnext'), bar = $('#wbar'), stepEl = $('#wstep'), err = $('#werr');
  let step = 0;
  const render = () => {
    pages.forEach((p, i) => p.classList.toggle('is-on', i === step));
    bar.style.width = `${Math.min(step + 1, 3) / 3 * 100}%`;
    stepEl.textContent = step < 3 ? `Крок ${step + 1} з 3` : 'Готово';
    back.disabled = step === 0 || step === 3;
    next.textContent = step === 2 ? 'Надіслати' : 'Далі';
    next.hidden = back.hidden = step === 3;
    err.textContent = '';
  };
  next.addEventListener('click', () => {
    if (step === 2) {
      const f = wz.elements, okName = f.name.value.trim(), okPhone = f.phone.value.replace(/\D/g, '').length >= 10;
      f.name.classList.toggle('bad', !okName); f.phone.classList.toggle('bad', !okPhone);
      if (!okName || !okPhone) { err.textContent = 'Вкажіть ім’я та коректний телефон'; return; }
      if (!f.ok.checked) { err.textContent = 'Потрібна згода на обробку даних'; return; }
      $('#wsum').textContent = `${okName}, ваш запит «${f.type.value}» (${f.urg.value.toLowerCase()}) передано профільному юристу. Очікуйте дзвінка ${f.urg.value === 'Сьогодні' ? 'протягом години' : 'протягом робочого дня'}. (демо-форма)`;
    }
    step++; render();
  });
  back.addEventListener('click', () => { step = Math.max(0, step - 1); render(); });
  render();

  /* accordion */
  $$('.acc__q').forEach(q => q.addEventListener('click', () => {
    const it = q.parentElement, open = !it.classList.contains('is-open');
    $$('.acc__item').forEach(x => { x.classList.remove('is-open'); $('.acc__q', x).setAttribute('aria-expanded', false); });
    it.classList.toggle('is-open', open); q.setAttribute('aria-expanded', open);
  }));

  /* offices */
  const offices = [
    { a: 'вул. Велика Васильківська, 72, офіс 1204', t: '+38 (044) 390-00-17', m: 'kyiv@verdykt.ua', h: 'Пн–Пт 9:00–19:00' },
    { a: 'пл. Ринок, 9, 3 поверх', t: '+38 (032) 290-00-17', m: 'lviv@verdykt.ua', h: 'Пн–Пт 9:00–18:00' },
    { a: 'вул. Дерибасівська, 21, офіс 5', t: '+38 (048) 790-00-17', m: 'odesa@verdykt.ua', h: 'Пн–Пт 9:00–18:00' }
  ];
  const office = $('#office'), offBtns = $('#offices');
  const showOff = i => {
    const o = offices[i];
    office.style.animation = 'none'; void office.offsetWidth; office.style.animation = '';
    office.innerHTML = `<p><b>Адреса</b><span>${o.a}</span></p><p><b>Телефон</b><a href="tel:${o.t.replace(/[^+\d]/g, '')}">${o.t}</a></p><p><b>Email</b><a href="mailto:${o.m}">${o.m}</a></p><p><b>Години</b><span>${o.h}</span></p>`;
    $$('.off', offBtns).forEach((b, j) => b.classList.toggle('is-on', j === i));
  };
  offBtns.addEventListener('click', e => { const b = e.target.closest('.off'); if (b) showOff(+b.dataset.i); });
  showOff(0);
})();
