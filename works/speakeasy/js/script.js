/* Speakeasy — interactions */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (n) => Math.round(n).toLocaleString('uk-UA').replace(/,/g, ' ') + ' ₴';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const toast = $('[data-toast]');
  let tt;
  const say = (t) => { toast.textContent = t; toast.classList.add('is-shown'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-shown'), 2800); };

  /* ---------- Header / menu ---------- */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('[data-burger]');
  const setMenu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', String(o)); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- Typing bubble ---------- */
  const phrases = ["How's it going?", 'Nice to meet you!', 'Could you help me?', "Let's grab a coffee", 'I nailed the interview!'];
  const ph = $('[data-phrase]');
  if (!reduce) {
    let pi = 0, ci = phrases[0].length, del = true;
    const type = () => {
      const p = phrases[pi];
      ci += del ? -1 : 1;
      ph.textContent = p.slice(0, ci);
      let wait = del ? 35 : 70;
      if (!del && ci === p.length) { del = true; wait = 1800; }
      else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; wait = 300; }
      setTimeout(type, wait);
    };
    setTimeout(type, 2200);
  }

  /* ---------- Level quiz ---------- */
  const qs = [
    { q: 'She ___ to work every day.', a: ['go', 'goes', 'going', 'is go'], r: 1 },
    { q: 'I ___ never ___ to London.', a: ['have / been', 'did / go', 'was / be', 'am / went'], r: 0 },
    { q: 'If I ___ more time, I would learn Japanese.', a: ['have', 'will have', 'had', 'having'], r: 2 },
    { q: 'The report ___ by the time the boss arrives.', a: ['will finish', 'will have been finished', 'has finished', 'finishes'], r: 1 },
    { q: 'Hardly ___ the meeting started when the lights went out.', a: ['the', 'did', 'had', 'was'], r: 2 }
  ];
  const levels = [
    { l: 'A1', t: 'Beginner', c: 'Рекомендуємо курс «Дорослі» з групою Starter — почнете говорити вже за місяць.' },
    { l: 'A2', t: 'Elementary', c: 'Основа є! Курс «Дорослі» рівня A2 допоможе впевнено говорити в подорожах.' },
    { l: 'B1', t: 'Intermediate', c: 'Час прибрати мовний бар\'єр. Спробуйте групу B1 або IT English.' },
    { l: 'B2', t: 'Upper-Intermediate', c: 'Сильний рівень. Курс IELTS або бізнес-англійська — ваш наступний крок.' },
    { l: 'C1', t: 'Advanced', c: 'Вражає! Індивідуальні заняття з носієм відшліфують вимову та стиль.' },
    { l: 'C1', t: 'Advanced', c: 'Вражає! Індивідуальні заняття з носієм відшліфують вимову та стиль.' }
  ];
  const qBody = $('[data-q-body]'), qNum = $('[data-q-num]'), qBar = $('[data-q-bar]');
  let qi = 0, score = 0, locked = false;
  const showQ = () => {
    qNum.textContent = `Питання ${qi + 1} з ${qs.length}`;
    qBar.style.width = (qi / qs.length * 100) + '%';
    const q = qs[qi];
    qBody.innerHTML = `<h3>${q.q.replace('___', '<u>&nbsp;</u>').replace('___', '<u>&nbsp;</u>')}</h3>
      <div class="answers">${q.a.map((a, i) => `<button type="button" data-a="${i}">${a}</button>`).join('')}</div>`;
    qBody.style.animation = 'none'; void qBody.offsetWidth; qBody.style.animation = '';
    locked = false;
  };
  const showResult = () => {
    const lv = levels[score];
    qNum.textContent = 'Готово!';
    qBar.style.width = '100%';
    qBody.innerHTML = `<div class="result"><div class="result__lvl">${lv.l}</div><h3>${lv.t}</h3><p>${lv.c}</p>
      <div class="btns"><a href="#trial" class="btn btn--red" data-to-trial="${lv.l}">Пробний урок</a><button type="button" class="btn btn--line" data-restart>Пройти ще раз</button></div></div>`;
  };
  qBody.addEventListener('click', (e) => {
    const b = e.target.closest('[data-a]');
    if (b && !locked) {
      locked = true;
      const ok = +b.dataset.a === qs[qi].r;
      if (ok) score++;
      b.classList.add(ok ? 'is-right' : 'is-wrong');
      if (!ok) $(`[data-a="${qs[qi].r}"]`, qBody).classList.add('is-right');
      setTimeout(() => { qi++; qi < qs.length ? showQ() : showResult(); }, 900);
    }
    if (e.target.closest('[data-restart]')) { qi = 0; score = 0; showQ(); }
    const t = e.target.closest('[data-to-trial]');
    if (t) {
      const sel = $('[data-level]');
      const opt = [...sel.options].find((o) => o.text.startsWith(t.dataset.toTrial));
      if (opt) sel.value = opt.value;
    }
  });
  showQ();

  /* ---------- Courses ---------- */
  const courses = [
    { tab: 'Дорослі', img: 'team.jpg', who: 'Від 16 років', title: 'Загальна англійська', text: 'Розмовна англійська для життя: подорожі, робота, фільми без субтитрів. Граматика — через ситуації, а не таблиці.', meta: ['2 рази на тиждень', '90 хв', 'Група до 8 людей', 'A1–C1'], price: 2900 },
    { tab: 'Діти', img: 'kids.jpg', who: '4–15 років', title: 'English for Kids', text: 'Ігри, пісні, проєкти та Cambridge-підручники. Діти не помічають, що вчаться, а батьки отримують звіт щомісяця.', meta: ['2 рази на тиждень', '40–60 хв', 'Група до 6 дітей', 'Starters → B1'], price: 2400 },
    { tab: 'IT English', img: 'work.jpg', who: 'Для айтівців', title: 'English for IT', text: 'Дейлі, code review, small talk із клієнтом і технічна співбесіда. Кейси з реальних проєктів наших студентів.', meta: ['2 рази на тиждень', '60 хв', 'Міні-група до 5', 'B1+'], price: 3600 },
    { tab: 'IELTS', img: 'books.jpg', who: 'Інтенсив 3 місяці', title: 'Підготовка до IELTS', text: 'Стратегії для кожної частини іспиту, пробні тести щомісяця та індивідуальний фідбек на кожне есе.', meta: ['3 рази на тиждень', '90 хв', 'Група до 6', 'B2+'], price: 4800 }
  ];
  let ci2 = 0, fmt = 'offline';
  const tabsEl = $('[data-tabs]'), courseEl = $('[data-course]');
  tabsEl.innerHTML = courses.map((c, i) => `<button role="tab" aria-selected="${i === 0}" data-c="${i}">${c.tab}</button>`).join('');
  const priceOf = (c) => fmt === 'online' ? c.price * .85 : c.price;
  const showCourse = (anim) => {
    const c = courses[ci2];
    $$('[data-c]').forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.c === ci2)));
    if (anim === 'price') {
      const b = $('[data-cprice]'); b.textContent = money(priceOf(c));
      $('[data-cold]').textContent = fmt === 'online' ? money(c.price) : '';
      b.classList.remove('flash'); void b.offsetWidth; b.classList.add('flash');
      return;
    }
    courseEl.innerHTML = `
      <div class="course__img"><img src="img/${c.img}" alt="${c.title}" loading="lazy"></div>
      <div class="course__body">
        <small>${c.who}</small><h3>${c.title}</h3><p>${c.text}</p>
        <div class="course__meta">${c.meta.map((m) => `<span>${m}</span>`).join('')}</div>
        <div class="course__price"><b data-cprice>${money(priceOf(c))}</b><s data-cold>${fmt === 'online' ? money(c.price) : ''}</s><span class="muted">/ місяць</span></div>
        <a href="#trial" class="btn btn--red">Спробувати безкоштовно</a>
      </div>`;
  };
  tabsEl.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) { ci2 = +b.dataset.c; showCourse(); } });
  $$('[data-format]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-format]').forEach((x) => x.classList.toggle('is-active', x === b));
    fmt = b.dataset.format; showCourse('price');
    if (fmt === 'online') say('Онлайн — на 15% дешевше');
  }));
  showCourse();

  /* ---------- Idioms ---------- */
  const idioms = [
    ['Break the ice', 'Розрядити атмосферу', 'Tell a joke to break the ice at the meeting.'],
    ['Piece of cake', 'Простіше простого', 'The exam was a piece of cake!'],
    ['Hit the sack', 'Піти спати', "I'm exhausted, time to hit the sack."],
    ['Under the weather', 'Почуватися зле', "I'm a bit under the weather today."],
    ['Spill the beans', 'Вибовкати секрет', 'Come on, spill the beans!'],
    ['Cost an arm and a leg', 'Коштувати шалених грошей', 'That jacket cost an arm and a leg.'],
    ['Once in a blue moon', 'Дуже рідко', 'I eat fast food once in a blue moon.'],
    ['Call it a day', 'На сьогодні досить', "Let's call it a day and go home."]
  ];
  const flips = $('[data-flips]');
  flips.innerHTML = idioms.map(([en, ua, ex]) => `
    <button class="flip reveal" aria-label="${en} — перевернути картку">
      <div class="flip__in">
        <div class="flip__f"><b>${en}</b><small>Натисніть, щоб дізнатися ↻</small></div>
        <div class="flip__b"><b>${ua}</b><p>«${ex}»</p></div>
      </div>
    </button>`).join('');
  flips.addEventListener('click', (e) => { const f = e.target.closest('.flip'); if (f) f.classList.toggle('is-flipped'); });

  /* ---------- Teachers ---------- */
  const teachers = [
    { n: 'Олена Гринь', img: 't1.jpg', r: 'Методистка, CELTA', tags: ['IELTS', 'C2'], q: '«Помилки — це нормально. Мовчання — ні.»' },
    { n: 'James Carter', img: 't2.jpg', r: 'Носій мови, Манчестер', tags: ['Speaking club', 'Вимова'], q: '«Слухайте британські подкасти щодня по 10 хвилин.»' },
    { n: 'Марина Ткач', img: 't3.jpg', r: 'Бізнес та IT English', tags: ['IT', 'Співбесіди'], q: '«Small talk — це навичка, як і код.»' },
    { n: 'Андрій Сокіл', img: 't4.jpg', r: 'Дитячі групи, DELTA', tags: ['Kids', 'Cambridge'], q: '«Діти вчать мову через гру, а не через страх.»' }
  ];
  $('[data-teachers]').innerHTML = teachers.map((t) => `
    <article class="teacher reveal" tabindex="0">
      <div class="teacher__img"><img src="img/${t.img}" alt="${t.n}" loading="lazy"></div>
      <div class="teacher__quote">${t.q}</div>
      <div class="teacher__body"><h3>${t.n}</h3><p>${t.r}</p><div class="teacher__tags">${t.tags.map((x) => `<span>${x}</span>`).join('')}</div></div>
    </article>`).join('');

  /* ---------- Price calculator ---------- */
  const range = $('[data-lessons]');
  const disc = { 8: 0, 16: .05, 24: .08, 32: .1, 40: .12, 48: .15 };
  const calc = () => {
    const n = +range.value, base = +$('[data-type] .is-active').dataset.base, d = disc[n];
    const per = base * (1 - d);
    $('[data-l-out]').textContent = n;
    range.style.setProperty('--p', ((n - 8) / 40 * 100) + '%');
    $('[data-total]').textContent = money(per * n);
    $('[data-per]').textContent = money(per);
    $('[data-disc]').textContent = Math.round(d * 100) + '%';
  };
  range.addEventListener('input', calc);
  $('[data-type]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('[data-type] button').forEach((x) => x.classList.toggle('is-active', x === b)); calc();
  });
  calc();

  /* ---------- Trial form ---------- */
  $$('[data-chips]').forEach((box) => box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', box).forEach((x) => x.classList.toggle('is-active', x === b));
  }));
  $('[data-form]').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget, msg = $('[data-form-msg]');
    const badName = f.name.value.trim().length < 2;
    const badPhone = f.phone.value.replace(/\D/g, '').length < 10;
    f.name.classList.toggle('is-error', badName);
    f.phone.classList.toggle('is-error', badPhone);
    if (badName || badPhone) { msg.textContent = 'Перевірте ім\'я та телефон'; msg.style.color = 'var(--red)'; return; }
    const time = $('[data-chips="time"] .is-active').textContent.toLowerCase();
    msg.style.color = '';
    msg.textContent = `Thank you, ${f.name.value.trim()}! Зателефонуємо сьогодні й запропонуємо час (${time}).`;
    say('Заявку отримано 🎉');
    f.reset();
  });

  /* ---------- Reveal & counters ---------- */
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  const cio = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now();
    const tick = (t) => { const k = Math.min(1, (t - t0) / 1600); el.textContent = Math.round(end * (1 - (1 - k) ** 3)).toLocaleString('uk-UA'); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); cio.unobserve(el);
  }));
  $$('[data-count]').forEach((el) => cio.observe(el));
})();
