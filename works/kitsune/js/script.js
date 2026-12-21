/* Kitsune — інтерактив */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const uah = (n) => Math.round(n).toLocaleString('uk-UA') + ' ₴';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const noteEl = $('[data-note]'); let nt;
  const note = (t) => { noteEl.textContent = t; noteEl.classList.add('show'); clearTimeout(nt); nt = setTimeout(() => noteEl.classList.remove('show'), 2400); };

  /* header */
  const hdr = $('[data-hdr]');
  const onScroll = () => {
    hdr.classList.toggle('is-dark', scrollY > 30);
    if (!reduce && para) {
      const r = para.parentElement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) para.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -0.15}px)`;
    }
  };
  const para = $('[data-parallax]');
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('.burger');
  const setMenu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', String(o)); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* reveal */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 100 + 'ms'; io.observe(el); });

  /* hero tilt */
  const tilt = $('[data-tilt]');
  if (!reduce && matchMedia('(hover:hover)').matches) {
    tilt.addEventListener('mousemove', (e) => {
      const r = tilt.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      tilt.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    tilt.addEventListener('mouseleave', () => { tilt.style.transform = ''; });
  }

  /* happy hours countdown: until 17:00 today or tomorrow */
  const ring = $('[data-ring]'), happy = $('[data-happy]'), happyLbl = $('[data-happy-lbl]');
  const tickHappy = () => {
    const now = new Date(), start = new Date(now), end = new Date(now);
    start.setHours(12, 0, 0, 0); end.setHours(17, 0, 0, 0);
    const on = now >= start && now < end;
    let target = on ? end : start;
    if (!on && now >= end) target.setDate(target.getDate() + 1);
    const left = Math.floor((target - now) / 1000);
    const h = Math.floor(left / 3600), m = Math.floor(left % 3600 / 60), s = left % 60;
    happyLbl.textContent = on ? 'на всі роли ще ' : 'з 12:00 до 17:00, старт через ';
    happy.textContent = [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
    ring.style.strokeDashoffset = on ? 163.4 * (1 - left / 18000) : 163.4 * (left % 3600) / 3600;
  };
  tickHappy(); setInterval(tickHappy, 1000);

  /* menu data */
  const M = {
    rolls: [
      ['phila', 'Філадельфія класична', 'Лосось, крем-чиз, огірок', '8 шт · 260 г', 349, 'img/philly.jpg', []],
      ['avoc', 'Лосось-авокадо', 'Лосось, авокадо, кунжут, соус понзу', '8 шт · 240 г', 319, 'img/avocado.jpg', []],
      ['dragon', 'Червоний дракон', 'Вугор, тигрова креветка в темпурі, ікра тобіко', '8 шт · 280 г', 429, 'img/roe.jpg', ['хіт']],
      ['aburi', 'Абурі сяке', 'Обпалений лосось, соус юдзу-майо', '8 шт · 250 г', 389, 'img/dark.jpg', ['гостре']],
      ['cali', 'Каліфорнія з крабом', 'Сніговий краб, авокадо, ікра масаго', '8 шт · 230 г', 359, 'img/chop.jpg', []],
      ['veg', 'Футомакі з овочами', 'Такуан, авокадо, огірок, тофу, кунжут', '8 шт · 220 г', 219, 'img/wood.jpg', ['веган']],
      ['spicy', 'Спайсі тунець', 'Тунець, кімчі-соус, зелена цибуля', '8 шт · 230 г', 369, 'img/torch.jpg', ['гостре']],
      ['kappa', 'Каппа макі', 'Огірок, кунжут — класика легкості', '6 шт · 120 г', 109, 'img/square.jpg', ['веган']],
    ],
    nigiri: [
      ['n-sake', 'Нігірі сяке', 'Норвезький лосось', '2 шт', 129, 'img/square.jpg', []],
      ['n-maguro', 'Нігірі магуро', 'Тунець блюфін', '2 шт', 189, 'img/variety.jpg', ['хіт']],
      ['n-unagi', 'Нігірі унагі', 'Копчений вугор, соус кабаякі', '2 шт', 169, 'img/wood.jpg', []],
      ['n-ebi', 'Нігірі ебі', 'Тигрова креветка', '2 шт', 149, 'img/variety.jpg', []],
      ['n-tamago', 'Нігірі тамаго', 'Солодкий японський омлет', '2 шт', 89, 'img/square.jpg', ['без риби']],
      ['n-inari', 'Інарі', 'Рис у смаженому тофу', '2 шт', 99, 'img/wood.jpg', ['веган']],
    ],
    sets: [
      ['s-fox', 'Сет «Кіцуне»', 'Філадельфія, дракон, абурі, 6 нігірі', '30 шт · 1 кг', 1290, 'img/platter.jpg', ['хіт']],
      ['s-boat', 'Сет «Корабель»', '8 видів ролів для великої компанії', '64 шт · 2 кг', 2390, 'img/platter.jpg', []],
      ['s-duo', 'Сет на двох', 'Лосось-авокадо, Каліфорнія, 4 нігірі', '20 шт · 620 г', 790, 'img/hero.jpg', []],
      ['s-green', 'Сет «Зелений»', 'Тільки овочеві роли та інарі', '26 шт · 700 г', 590, 'img/wood.jpg', ['веган']],
    ],
    hot: [
      ['h-tempura', 'Темпура-ролл', 'Лосось, вугор, крем-чиз у хрусткому клярі', '8 шт · 280 г', 349, 'img/torch.jpg', ['гаряче']],
      ['h-baked', 'Запечений з крабом', 'Шапочка з сирного соусу, обпалена', '8 шт · 270 г', 339, 'img/dark.jpg', ['гаряче']],
      ['h-gyoza', 'Гьоза з куркою', 'Смажені пельмені, соус понзу', '6 шт · 180 г', 179, 'img/chop.jpg', []],
      ['h-edam', 'Едамаме', 'Боби з морською сіллю', '200 г', 129, 'img/variety.jpg', ['веган']],
    ],
  };
  const ALL = Object.values(M).flat();
  const cart = new Map(); // id -> qty
  let cat = 'rolls', vegOnly = false;
  const cards = $('[data-cards]');
  const happyNow = () => { const h = new Date().getHours(); return h >= 12 && h < 17; };
  const priceOf = (it, c) => (c === 'rolls' || M.rolls.includes(it)) && happyNow() ? Math.round(it[4] * .8) : it[4];
  const ctrl = (id) => cart.get(id)
    ? `<div class="inline-q"><button data-d="-1" data-id="${id}" aria-label="Менше">−</button><span>${cart.get(id)}</span><button data-d="1" data-id="${id}" aria-label="Більше">+</button></div>`
    : `<button class="plus" data-d="1" data-id="${id}" aria-label="Додати">+</button>`;
  const renderCards = () => {
    const list = M[cat].filter((it) => !vegOnly || it[6].some((t) => t === 'веган' || t === 'без риби'));
    cards.innerHTML = list.map((it, i) => {
      const [id, n, d, meta, p, img, tags] = it; const pr = priceOf(it, cat);
      return `<article class="card" style="animation-delay:${i * 60}ms">
        <div class="card__img"><img src="${img}" alt="${n}" loading="lazy"><div class="card__tags">${tags.map((t) => `<i class="${t === 'гостре' || t === 'хіт' ? 'hot' : ''}">${t}</i>`).join('')}</div></div>
        <div class="card__body"><h3>${n}</h3><p>${d}</p><span class="card__meta">${meta}</span>
        <div class="card__foot"><span class="card__price">${pr} ₴${pr !== p ? `<s>${p}</s>` : ''}</span><span data-ctrl="${id}">${ctrl(id)}</span></div></div>
      </article>`;
    }).join('') || '<p class="muted">У цій категорії немає страв без риби.</p>';
  };
  $('[data-tabs]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('[data-tabs] button').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    cat = b.dataset.c; renderCards();
  });
  $('[data-veg]').addEventListener('change', (e) => { vegOnly = e.target.checked; renderCards(); });

  const change = (id, d) => {
    const q = (cart.get(id) || 0) + d;
    if (q <= 0) cart.delete(id); else cart.set(id, q);
    const slot = $(`[data-ctrl="${id}"]`); if (slot) slot.innerHTML = ctrl(id);
    renderCart();
    if (d > 0) { const b = $('[data-cart-open]'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); }
  };
  cards.addEventListener('click', (e) => {
    const b = e.target.closest('[data-id]'); if (!b) return;
    change(b.dataset.id, +b.dataset.d);
    if (+b.dataset.d > 0 && cart.get(b.dataset.id) === 1) note(ALL.find((x) => x[0] === b.dataset.id)[1] + ' — у кошику');
  });

  /* cart */
  const cartEl = $('[data-cart]'), shade = $('[data-shade]');
  const openCart = (o) => { cartEl.classList.toggle('is-open', o); cartEl.setAttribute('aria-hidden', String(!o)); shade.hidden = !o; if (o) $('[data-cart-close]').focus(); };
  $('[data-cart-open]').addEventListener('click', () => openCart(true));
  $('[data-cart-close]').addEventListener('click', () => openCart(false));
  shade.addEventListener('click', () => openCart(false));
  let chop = 1, disc = 0;
  const FREE = 1000;
  function renderCart() {
    const items = [...cart.entries()].map(([id, q]) => { const it = ALL.find((x) => x[0] === id); return { it, q, p: priceOf(it) }; });
    const sub = items.reduce((a, x) => a + x.p * x.q, 0);
    const n = items.reduce((a, x) => a + x.q, 0);
    const ship = n === 0 ? 0 : sub >= FREE ? 0 : 80;
    const dsc = Math.round(sub * disc);
    $('[data-cart-n]').textContent = n;
    $('[data-cart-sum]').textContent = uah(sub - dsc + ship);
    $('[data-cart-empty]').hidden = n > 0;
    $('[data-cart-list]').innerHTML = items.map(({ it, q, p }) => `<li><img src="${it[5]}" alt=""><div><b>${it[1]}</b><small>${uah(p)} · ${it[3]}</small></div>
      <div class="step"><button data-cid="${it[0]}" data-d="-1" aria-label="Менше">−</button><output>${q}</output><button data-cid="${it[0]}" data-d="1" aria-label="Більше">+</button></div></li>`).join('');
    $('[data-free-bar]').style.width = Math.min(100, sub / FREE * 100) + '%';
    $('[data-free-txt]').innerHTML = sub >= FREE ? '<b>Доставка безкоштовна!</b> Лисиця вже біжить.' : `До безкоштовної доставки ще <b>${uah(FREE - sub)}</b>`;
    $('[data-ship]').textContent = n ? (ship ? uah(ship) : 'безкоштовно') : '—';
    $('[data-disc-row]').hidden = !disc || !n; $('[data-disc]').textContent = '−' + uah(dsc);
    $('[data-total]').textContent = uah(sub - dsc + ship);
    if (n && chop < 1) chop = 1;
  }
  $('[data-cart-list]').addEventListener('click', (e) => { const b = e.target.closest('[data-cid]'); if (b) change(b.dataset.cid, +b.dataset.d); });
  $$('[data-chop]').forEach((b) => b.addEventListener('click', () => { chop = Math.max(0, Math.min(10, chop + +b.dataset.chop)); $('[data-chop-n]').textContent = chop; }));
  $('[data-promo]').addEventListener('submit', (e) => {
    e.preventDefault(); const f = e.currentTarget, v = $('input', f).value.trim().toUpperCase();
    f.classList.remove('ok', 'bad'); void f.offsetWidth;
    if (v === 'FOX10') { disc = .1; f.classList.add('ok'); note('Промокод FOX10: −10%'); } else { disc = 0; f.classList.add('bad'); note('Такого промокоду немає'); }
    renderCart();
  });

  /* modal */
  const modal = $('[data-modal]');
  const showModal = (title, text) => { $('[data-modal-title]').textContent = title; $('[data-modal-text]').textContent = text; modal.hidden = false; $('[data-modal-close]').focus(); };
  const hideModal = () => { modal.hidden = true; };
  $('[data-modal-close]').addEventListener('click', hideModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) hideModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hideModal(); openCart(false); setMenu(false); } });

  $('[data-checkout]').addEventListener('click', () => {
    if (!cart.size) { note('Додайте хоча б один ролл'); return; }
    const total = $('[data-total]').textContent;
    cart.clear(); renderCart(); renderCards(); openCart(false);
    showModal('Аріґато!', `Замовлення на ${total} прийнято, паличок: ${chop}. Це демо-сайт, тож лисиця нікуди не поїде.`);
  });

  /* omakase */
  const daysBox = $('[data-days]'), seatsBox = $('[data-seats]');
  const DOW = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const days = []; const d0 = new Date();
  for (let i = 1; days.length < 6; i++) { const d = new Date(d0); d.setDate(d0.getDate() + i); if (d.getDay() !== 1) days.push(d); }
  let day = 0, slot = '19:00'; const mine = new Set();
  daysBox.innerHTML = days.map((d, i) => `<button class="${i ? '' : 'is-on'}" data-i="${i}">${DOW[d.getDay()]}<small>${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}</small></button>`).join('');
  const PRICE = 2900;
  const renderSeats = () => {
    const seed = days[day].getDate() * 7 + (slot === '19:00' ? 3 : 11);
    seatsBox.innerHTML = Array.from({ length: 10 }, (_, i) => {
      const taken = ((seed * (i + 3)) % 10) < 4 && !mine.has(i);
      return `<button class="seat ${mine.has(i) ? 'is-mine' : ''}" data-seat="${i}" ${taken ? 'disabled aria-label="Місце ' + (i + 1) + ' зайняте"' : 'aria-pressed="' + mine.has(i) + '" aria-label="Місце ' + (i + 1) + '"'}>${i + 1}</button>`;
    }).join('');
    const n = mine.size;
    $('[data-seat-info]').textContent = n ? `${n} ${n === 1 ? 'місце' : n < 5 ? 'місця' : 'місць'} · ${DOW[days[day].getDay()]} ${days[day].getDate()}.${String(days[day].getMonth() + 1).padStart(2, '0')}, ${slot}` : 'Оберіть місця';
    $('[data-seat-sum]').textContent = uah(n * PRICE);
  };
  daysBox.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('button', daysBox).forEach((x) => x.classList.toggle('is-on', x === b)); day = +b.dataset.i; mine.clear(); renderSeats(); });
  $('[data-slots]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('[data-slots] button').forEach((x) => x.classList.toggle('is-on', x === b)); slot = b.dataset.s; mine.clear(); renderSeats(); });
  seatsBox.addEventListener('click', (e) => {
    const b = e.target.closest('[data-seat]'); if (!b || b.disabled) return; const i = +b.dataset.seat;
    if (mine.has(i)) mine.delete(i); else if (mine.size < 4) mine.add(i); else note('Не більше 4 місць на одне бронювання');
    renderSeats(); $(`[data-seat="${i}"]`).focus();
  });
  $('[data-book]').addEventListener('click', () => {
    if (!mine.size) { note('Оберіть хоча б одне місце за стійкою'); return; }
    showModal('Чекаємо за стійкою!', `Місця ${[...mine].map((i) => i + 1).sort((a, b) => a - b).join(', ')} заброньовано: ${$('[data-seat-info]').textContent.split(' · ')[1]}. До сплати ${uah(mine.size * PRICE)}. Це демо, бронь не надсилається.`);
    mine.clear(); renderSeats();
  });
  renderSeats();

  /* gallery */
  const track = $('[data-gal-track]');
  const galGo = (dir) => { const f = $('figure', track); track.scrollBy({ left: dir * (f.offsetWidth + 18), behavior: reduce ? 'auto' : 'smooth' }); };
  $$('[data-gal]').forEach((b) => b.addEventListener('click', () => galGo(+b.dataset.gal)));
  track.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); galGo(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); galGo(-1); } });

  /* delivery zones */
  const Z = [['Центр', 30, 0], ['Аркадія', 40, 0], ['Фонтан', 50, 60], ['Таїрове', 60, 80], ['Пересип', 55, 80], ['Черемушки', 45, 60]];
  $('[data-zones]').innerHTML = Z.map(([n], i) => `<button data-z="${i}" class="${i ? '' : 'is-on'}">${n}</button>`).join('');
  const showZone = (i) => {
    const [n, t, p] = Z[i];
    $('[data-zone-out]').innerHTML = `<div><b>${t} хв</b><span>середній час у районі ${n}</span></div><div><b>${p ? p + ' ₴' : '0 ₴'}</b><span>${p ? 'доставка до 1 000 ₴' : 'доставка завжди безкоштовна'}</span></div><div><b>${t + 15} хв</b><span>або ролл у подарунок</span></div>`;
  };
  $('[data-zones]').addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; $$('[data-zones] button').forEach((x) => x.classList.toggle('is-on', x === b)); showZone(+b.dataset.z); });
  showZone(0);

  renderCards(); renderCart();
})();
