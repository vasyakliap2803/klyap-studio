/* Голка 13 — interactions */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const fmt = (n) => Math.round(n / 50) * 50 > 0 ? (Math.round(n / 50) * 50).toLocaleString('uk-UA').replace(/,/g, ' ') : '0';

  /* ---------- Data ---------- */
  const works = [
    { img: 'w1.jpg', title: 'Ірезумі-рукав', style: 'black', label: 'Блекворк', artist: 'Марко' },
    { img: 'w2.jpg', title: 'Гілка й рядок', style: 'fine', label: 'Fine line', artist: 'Соломія' },
    { img: 'w3.jpg', title: 'Півонії та змія', style: 'flora', label: 'Ботаніка', artist: 'Соломія' },
    { img: 'w4.jpg', title: 'Троянда графіка', style: 'real', label: 'Реалізм', artist: 'Андрій' },
    { img: 'w5.jpg', title: 'Повний рукав', style: 'black', label: 'Блекворк', artist: 'Марко' },
    { img: 'w6.jpg', title: 'Мандала на спині', style: 'black', label: 'Орнамент', artist: 'Тарас' },
    { img: 'w7.jpg', title: 'Полінезія', style: 'black', label: 'Блекворк', artist: 'Тарас' },
    { img: 'process.jpg', title: 'Сеанс у процесі', style: 'real', label: 'Реалізм', artist: 'Андрій' }
  ];
  const artists = [
    { id: 'marko', name: 'Марко Гуцал', img: 'a1.jpg', role: 'Арт-директор, 12 років досвіду', tags: ['Блекворк', 'Ірезумі'], from: 2500 },
    { id: 'solomia', name: 'Соломія Ліс', img: 'a2.jpg', role: 'Тонка лінія та мікро-тату', tags: ['Fine line', 'Ботаніка'], from: 1500 },
    { id: 'andrii', name: 'Андрій Рева', img: 'a3.jpg', role: 'Ч/б реалізм, портрети', tags: ['Реалізм', 'Портрет'], from: 3000 },
    { id: 'taras', name: 'Тарас Кіт', img: 'a4.jpg', role: 'Орнаменти та кавер-апи', tags: ['Орнамент', 'Кавер-ап'], from: 2000 }
  ];
  const care = [
    [['01', 'Зніміть плівку через 3–5 днів, якщо це «друга шкіра», або через 2 години — якщо звичайна.'], ['02', 'Мийте тату теплою водою з рідким милом без ароматизаторів 2 рази на день.'], ['03', 'Промокайте паперовим рушником, не тріть.'], ['04', 'Жодного алкоголю та спортзалу перші 48 годин.']],
    [['01', 'Наносьте тонкий шар загоювального крему 2–3 рази на день.'], ['02', 'Шкіра лущиться — це нормально. Не здирайте кірочки.'], ['03', 'Без басейну, моря, сауни та солярію два тижні.'], ['04', 'Одяг — вільний, з натуральних тканин.']],
    [['01', 'SPF 50 на тату влітку — назавжди. Сонце — головний ворог чорнила.'], ['02', 'Безкоштовна корекція протягом 2 місяців після сеансу.'], ['03', 'Зволожуйте шкіру — лінії лишаються чіткими довше.'], ['04', 'Надішліть нам фото загоєної роботи — ми додамо її в портфоліо з вашого дозволу.']]
  ];

  /* ---------- Header / menu ---------- */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('[data-burger]');
  const setMenu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', String(o)); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Custom cursor ---------- */
  const cur = $('.cursor');
  if (matchMedia('(hover: hover)').matches) {
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener('mousemove', (e) => { x = e.clientX; y = e.clientY; });
    const loop = () => { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = `translate(${cx}px, ${cy}px)`; requestAnimationFrame(loop); };
    loop();
    document.addEventListener('mouseover', (e) => cur.classList.toggle('is-hover', !!e.target.closest('a, button, .work, label')));
  }

  /* ---------- Gallery ---------- */
  const gal = $('[data-gallery]');
  gal.innerHTML = works.map((w, i) => `
    <button class="work reveal" data-style="${w.style}" data-i="${i}" aria-label="Відкрити: ${w.title}">
      <img src="img/${w.img}" alt="${w.title}, стиль ${w.label}" loading="lazy">
      <figcaption><b>${w.title}</b><span>${w.label} · ${w.artist}</span></figcaption>
    </button>`).join('');
  let visible = works.map((_, i) => i);
  $$('.filters button').forEach((b) => b.addEventListener('click', () => {
    $$('.filters button').forEach((x) => x.classList.toggle('is-active', x === b));
    const f = b.dataset.filter;
    visible = [];
    $$('.work').forEach((w) => {
      const show = f === 'all' || w.dataset.style === f;
      w.classList.toggle('is-hidden', !show);
      if (show) { visible.push(+w.dataset.i); w.classList.remove('is-pop'); void w.offsetWidth; w.classList.add('is-pop'); }
    });
  }));

  /* ---------- Lightbox ---------- */
  const lb = $('[data-lightbox]');
  const lbImg = $('[data-lb-img]');
  const lbCap = $('[data-lb-cap]');
  let cur_i = 0, lastFocus;
  const show = (i) => {
    cur_i = i; const w = works[i];
    lbImg.src = 'img/' + w.img; lbImg.alt = w.title;
    lbCap.textContent = `${w.title} — ${w.label}, майстер ${w.artist}`;
  };
  const openLb = (i) => { lastFocus = document.activeElement; show(i); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); $('[data-lb-close]').focus(); };
  const closeLb = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.classList.remove('lock'); lastFocus && lastFocus.focus(); };
  const step = (d) => { const k = visible.indexOf(cur_i); show(visible[(k + d + visible.length) % visible.length]); };
  gal.addEventListener('click', (e) => { const w = e.target.closest('.work'); if (w) openLb(+w.dataset.i); });
  $('[data-lb-close]').addEventListener('click', closeLb);
  $('[data-lb-prev]').addEventListener('click', () => step(-1));
  $('[data-lb-next]').addEventListener('click', () => step(1));
  lb.addEventListener('click', (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeLb(); setMenu(false); }
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  /* ---------- Artists ---------- */
  $('[data-artists]').innerHTML = artists.map((a, i) => `
    <article class="artist reveal">
      <div class="artist__img"><img src="img/${a.img}" alt="${a.name}" loading="lazy"></div>
      <span class="artist__num">0${i + 1}</span>
      <h3>${a.name}</h3>
      <p>${a.role} · від ${fmt(a.from)} ₴</p>
      <div class="artist__tags">${a.tags.map((t) => `<span>${t}</span>`).join('')}</div>
      <button data-book-artist="${a.id}">Записатися →</button>
    </article>`).join('');
  $('[data-pick-artist]').innerHTML = artists.map((a, i) => `
    <label><input type="radio" name="artist" value="${a.id}" ${i === 0 ? 'checked' : ''}><span><img src="img/${a.img}" alt=""><span><b>${a.name.split(' ')[0]}</b><small>${a.tags[0]}</small></span></span></label>`).join('');
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-book-artist]');
    if (!b) return;
    $(`[name=artist][value=${b.dataset.bookArtist}]`).checked = true;
    goStep(0);
    $('#book').scrollIntoView({ behavior: 'smooth' });
  });

  /* ---------- Calculator ---------- */
  const size = $('[data-size]');
  const priceEl = $('[data-price]');
  const segs = (box) => box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', box).forEach((x) => x.classList.toggle('is-active', x === b)); calc();
  });
  const calc = () => {
    const s = +size.value;
    $('[data-size-out]').textContent = s + ' см';
    size.style.setProperty('--p', ((s - size.min) / (size.max - size.min) * 100) + '%');
    const k = +$('[data-place] .is-active').dataset.k * +$('[data-color] .is-active').dataset.k * ($('[data-cover]').checked ? 1.4 : 1);
    const base = Math.max(1500, (600 + s * s * 9 + s * 120) * k);
    priceEl.textContent = `${fmt(base)} – ${fmt(base * 1.3)} ₴`;
    priceEl.classList.remove('flash'); void priceEl.offsetWidth; priceEl.classList.add('flash');
    const hrs = Math.max(1, Math.round(base / 1200));
    const sessions = Math.ceil(hrs / 5);
    $('[data-hours]').textContent = `≈ ${hrs} год роботи · ${sessions} ${sessions === 1 ? 'сеанс' : sessions < 5 ? 'сеанси' : 'сеансів'}`;
  };
  size.addEventListener('input', calc);
  segs($('[data-place]')); segs($('[data-color]'));
  $('[data-cover]').addEventListener('change', calc);
  calc();

  /* ---------- Care tabs ---------- */
  const panel = $('[data-panel]');
  const setTab = (i) => {
    $$('[data-tab]').forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.tab === i)));
    panel.innerHTML = '<ul>' + care[i].map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join('') + '</ul>';
  };
  $$('[data-tab]').forEach((b) => b.addEventListener('click', () => setTab(+b.dataset.tab)));
  setTab(0);

  /* ---------- Booking ---------- */
  const form = $('[data-book]');
  const steps = $$('[data-step]', form);
  const prev = $('[data-prev]'), next = $('[data-next]'), err = $('[data-err]');
  let st = 0;
  const goStep = (i) => {
    st = i;
    steps.forEach((s) => s.classList.toggle('is-active', +s.dataset.step === i));
    $('[data-progress]').style.width = ((i + 1) / 3 * 100) + '%';
    prev.hidden = i === 0;
    $('.booking__nav').hidden = i === 3;
    next.textContent = i === 2 ? 'Надіслати' : 'Далі';
    err.textContent = '';
  };
  const valid = () => {
    let ok = true;
    $$('[required]', steps[st]).forEach((f) => {
      const bad = f.type === 'checkbox' ? !f.checked : !f.value.trim();
      f.classList.toggle('is-error', bad && f.type !== 'checkbox');
      if (bad) ok = false;
    });
    if (!ok) err.textContent = st === 2 && !form.age.checked && form.name.value && form.contact.value ? 'Запис лише для повнолітніх' : 'Заповніть обов\'язкові поля';
    return ok;
  };
  next.addEventListener('click', () => {
    if (!valid()) return;
    if (st < 2) { goStep(st + 1); return; }
    const a = artists.find((x) => x.id === form.artist.value);
    $('[data-done-text]').textContent = `${form.name.value.trim()}, ідею передано майстру: ${a.name}. Напишемо на ${form.contact.value.trim()} протягом години.`;
    goStep(3);
  });
  prev.addEventListener('click', () => goStep(Math.max(0, st - 1)));
  goStep(0);

  /* ---------- Reveal & counters ---------- */
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });
  const cio = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now();
    const tick = (t) => { const k = Math.min(1, (t - t0) / 1800); el.textContent = Math.round(end * (1 - (1 - k) ** 4)).toLocaleString('uk-UA'); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); cio.unobserve(el);
  }));
  $$('[data-count]').forEach((el) => cio.observe(el));
})();
