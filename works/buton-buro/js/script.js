/* Бутон Бюро — interactions */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const fmt = (n) => n.toLocaleString('uk-UA').replace(/,/g, ' ') + ' ₴';

  /* ---------- Data ---------- */
  const products = [
    { id: 'peony', name: 'Півонієвий ранок', desc: 'Півонії, троянди, евкаліпт', price: 2450, img: 'b-peony.jpg', cat: 'love', tag: 'Хіт' },
    { id: 'wild', name: 'Польова листівка', desc: 'Антиринум, тюльпани, будяк', price: 1680, img: 'b-wild.jpg', cat: 'just' },
    { id: 'peach', name: 'Персиковий сад', desc: 'Кущові троянди, гвоздики', price: 1950, img: 'b-peach.jpg', cat: 'bday', tag: 'Новинка' },
    { id: 'craft', name: 'Сонячний привіт', desc: 'Соняшник, мімоза, оливка', price: 1290, old: 1490, img: 'b-craft.jpg', cat: 'bday' },
    { id: 'tulip', name: 'Тюльпанова хмара', desc: '25 тюльпанів «Columbus»', price: 1450, img: 'b-tulip.jpg', cat: 'just' },
    { id: 'pink', name: 'Рожева пудра', desc: 'Піоновидні троянди Ostin', price: 2890, img: 'b-pink.jpg', cat: 'wedding', tag: 'Преміум' },
    { id: 'lily', name: 'Лілія Stargazer', desc: 'Моно-букет з 5 гілок', price: 1350, img: 'b-lily.jpg', cat: 'love' },
    { id: 'heart', name: 'Серце в долонях', desc: 'Композиція з айстр і троянд', price: 2200, img: 'b-heart.jpg', cat: 'wedding' }
  ];
  const extras = {
    ficus: { name: 'Фікус ліровидний', price: 1890, img: 'plant1.jpg' },
    eucalyptus: { name: 'Евкаліпт срібний', price: 1150, img: 'plant2.jpg' },
    bonsai: { name: 'Бонсай «Гінсенг»', price: 990, img: 'plant3.jpg' }
  };
  const flowers = [
    { id: 'rose', name: 'Троянда', price: 95, img: 'roses.jpg' },
    { id: 'dahlia', name: 'Жоржина', price: 140, img: 'dahlia.jpg' },
    { id: 'hydr', name: 'Гортензія', price: 260, img: 'hydrangea.jpg' },
    { id: 'sun', name: 'Соняшник', price: 110, img: 'sunflower.jpg' },
    { id: 'tulip', name: 'Тюльпан', price: 55, img: 'b-tulip.jpg' }
  ];
  const plans = {
    1: [
      { n: 'Міні', d: '7–9 стебел, сезонний мікс', p: 890 },
      { n: 'Класика', d: '15 стебел + зелень, ваза в подарунок', p: 1390, best: true },
      { n: 'Розкіш', d: '25+ стебел, преміальні сорти', p: 2190 }
    ],
    2: [
      { n: 'Міні', d: '7–9 стебел, сезонний мікс', p: 990 },
      { n: 'Класика', d: '15 стебел + зелень, ваза в подарунок', p: 1490, best: true },
      { n: 'Розкіш', d: '25+ стебел, преміальні сорти', p: 2390 }
    ]
  };

  /* ---------- Toast ---------- */
  const toast = $('[data-toast]');
  let tt;
  const say = (t) => { toast.textContent = t; toast.classList.add('is-shown'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-shown'), 2600); };

  /* ---------- Header & menu ---------- */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 10);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('[data-burger]');
  const setMenu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', String(o)); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Products ---------- */
  const grid = $('[data-products]');
  grid.innerHTML = products.map((p) => `
    <article class="product" data-cat="${p.cat}">
      <div class="product__img">
        <img src="img/${p.img}" alt="Букет «${p.name}»" loading="lazy">
        ${p.tag ? `<span class="product__tag">${p.tag}</span>` : ''}
        <button class="product__fav" aria-label="В обране" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
        <button class="product__add" data-add="${p.id}">Додати в кошик</button>
      </div>
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="product__price">${fmt(p.price)}${p.old ? `<s>${fmt(p.old)}</s>` : ''}</div>
    </article>`).join('');

  $$('.chip').forEach((c) => c.addEventListener('click', () => {
    $$('.chip').forEach((x) => x.classList.toggle('is-active', x === c));
    const f = c.dataset.filter;
    $$('.product').forEach((p) => {
      const show = f === 'all' || p.dataset.cat === f;
      p.classList.toggle('is-hidden', !show);
      if (show) { p.classList.remove('is-pop'); void p.offsetWidth; p.classList.add('is-pop'); }
    });
  }));

  grid.addEventListener('click', (e) => {
    const fav = e.target.closest('.product__fav');
    if (fav) {
      const on = fav.classList.toggle('is-on');
      fav.setAttribute('aria-pressed', String(on));
      say(on ? 'Додано в обране ♥' : 'Прибрано з обраного');
    }
  });

  /* ---------- Cart ---------- */
  const cart = new Map();
  const list = $('[data-cart-list]');
  const countEl = $('[data-cart-count]');
  const totalEl = $('[data-cart-total]');
  const cartBtn = $('[data-cart-open]');
  const findItem = (id) => products.find((p) => p.id === id) || extras[id];

  const renderCart = () => {
    let total = 0, count = 0;
    const rows = [...cart.entries()].map(([id, it]) => {
      total += it.price * it.qty; count += it.qty;
      return `<li>
        <img src="img/${it.img}" alt="">
        <div><b>${it.name}</b><small>${it.note || fmt(it.price)}</small><button class="rm" data-rm="${id}">Видалити</button></div>
        <div class="stepper"><button data-dec="${id}" aria-label="Менше">−</button><output>${it.qty}</output><button data-inc="${id}" aria-label="Більше">+</button></div>
      </li>`;
    });
    list.innerHTML = rows.length ? rows.join('') : '<li class="cart__empty">Кошик поки порожній ✿</li>';
    countEl.textContent = count;
    totalEl.textContent = fmt(total);
  };
  const addToCart = (id, item) => {
    const ex = cart.get(id);
    if (ex) ex.qty++; else cart.set(id, { ...item, qty: 1 });
    renderCart();
    cartBtn.classList.remove('bump'); void cartBtn.offsetWidth; cartBtn.classList.add('bump');
    say(`«${item.name}» у кошику`);
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-add]');
    if (a) { const it = findItem(a.dataset.add); if (it) addToCart(a.dataset.add, it); }
  });
  list.addEventListener('click', (e) => {
    const t = e.target;
    const id = t.dataset.inc || t.dataset.dec || t.dataset.rm;
    if (!id || !cart.has(id)) return;
    const it = cart.get(id);
    if (t.dataset.inc) it.qty++;
    if (t.dataset.dec) it.qty--;
    if (t.dataset.rm || it.qty < 1) cart.delete(id);
    renderCart();
  });
  const setCart = (o) => {
    document.body.classList.toggle('cart-open', o);
    document.body.classList.toggle('lock', o);
    $('[data-cart]').setAttribute('aria-hidden', String(!o));
  };
  cartBtn.addEventListener('click', () => setCart(true));
  $('[data-cart-close]').addEventListener('click', () => setCart(false));
  $('[data-overlay]').addEventListener('click', () => setCart(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setCart(false); setMenu(false); } });
  $('[data-checkout]').addEventListener('click', () => {
    if (!cart.size) { say('Спершу додайте букет'); return; }
    setCart(false);
    location.hash = 'delivery';
    say('Оберіть час доставки нижче');
  });
  renderCart();

  /* ---------- Builder ---------- */
  const qty = Object.fromEntries(flowers.map((f) => [f.id, 0]));
  $('[data-flowers]').innerHTML = flowers.map((f) => `
    <li><img src="img/${f.img}" alt=""><div><b>${f.name}</b><small>${f.price} ₴ / шт</small></div>
    <div class="stepper"><button type="button" data-f="${f.id}" data-d="-1" aria-label="Менше: ${f.name}">−</button><output data-q="${f.id}">0</output><button type="button" data-f="${f.id}" data-d="1" aria-label="Більше: ${f.name}">+</button></div></li>`).join('');
  const stems = $('[data-stems]');
  const totalB = $('[data-build-total]');
  const wrapLabel = $('[data-wrap-label]');
  const calc = () => {
    const wrap = $('[name=wrap]:checked');
    let sum = +wrap.value;
    const chips = [];
    flowers.forEach((f) => {
      sum += qty[f.id] * f.price;
      $(`[data-q="${f.id}"]`).textContent = qty[f.id];
      if (qty[f.id]) chips.push(`<span class="stem"><img src="img/${f.img}" alt="">${f.name} × ${qty[f.id]}</span>`);
    });
    stems.innerHTML = chips.length ? chips.join('') : '<p class="preview__empty">Додайте першу квітку ✿</p>';
    wrapLabel.textContent = wrap.dataset.name;
    totalB.textContent = fmt(sum);
    return sum;
  };
  $('[data-flowers]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]');
    if (!b) return;
    qty[b.dataset.f] = Math.max(0, Math.min(51, qty[b.dataset.f] + +b.dataset.d));
    calc();
  });
  $('[data-wraps]').addEventListener('change', calc);
  $('[data-build-add]').addEventListener('click', () => {
    const stemsCount = Object.values(qty).reduce((a, b) => a + b, 0);
    if (stemsCount < 3) { say('Додайте щонайменше 3 квітки'); return; }
    const price = calc();
    const id = 'custom-' + Date.now();
    const top = flowers.find((f) => qty[f.id]);
    addToCart(id, { name: 'Ваш букет', price, img: top.img, note: `${stemsCount} квіток · ${fmt(price)}` });
    flowers.forEach((f) => { qty[f.id] = 0; });
    $('[data-note]').value = '';
    calc();
  });
  calc();

  /* ---------- Subscription ---------- */
  const plansEl = $('[data-plans]');
  const renderPlans = (f) => {
    plansEl.innerHTML = plans[f].map((p) => `
      <div class="plan${p.best ? ' is-best' : ''}"><h3>${p.n}</h3><p>${p.d}</p><b>${fmt(p.p)} <small>/ букет</small></b><button data-plan="${p.n}">Підписатися</button></div>`).join('');
  };
  $$('[data-freq]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-freq]').forEach((x) => x.classList.toggle('is-active', x === b));
    renderPlans(b.dataset.freq);
  }));
  plansEl.addEventListener('click', (e) => { const b = e.target.closest('[data-plan]'); if (b) say(`Підписка «${b.dataset.plan}» — менеджер зв'яжеться з вами`); });
  renderPlans(1);

  /* ---------- Delivery days ---------- */
  const daysEl = $('[data-days]');
  const wd = ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  const now = new Date();
  daysEl.innerHTML = Array.from({ length: 5 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + i);
    const lbl = i === 0 ? 'сьогодні' : i === 1 ? 'завтра' : wd[d.getDay()];
    return `<button type="button" class="${i === 0 ? 'is-active' : ''}" data-day="${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}"><small>${lbl}</small><b>${d.getDate()}</b></button>`;
  }).join('');
  const pick = (box) => box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', box).forEach((x) => x.classList.toggle('is-active', x === b));
  });
  pick(daysEl); pick($('[data-slots]'));

  $('[data-dform]').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    let ok = true;
    $$('input', f).forEach((i) => {
      const bad = !i.value.trim() || (i.type === 'tel' && i.value.replace(/\D/g, '').length < 10);
      i.classList.toggle('is-error', bad);
      if (bad) ok = false;
    });
    if (!ok) { $('[data-dmsg]').textContent = 'Перевірте виділені поля'; return; }
    const day = $('.days .is-active').dataset.day;
    const slot = $('.slots .is-active').textContent;
    $('[data-dmsg]').textContent = `Дякуємо, ${f.name.value.trim()}! Доставка ${day} о ${slot}. Ми зателефонуємо для підтвердження.`;
    f.reset();
  });

  $('[data-news]').addEventListener('submit', (e) => { e.preventDefault(); e.currentTarget.reset(); say('Ви підписані — чекайте на знижку 10%'); });

  /* ---------- Reveal & counters ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add('is-in');
      io.unobserve(en.target);
    });
  }, { threshold: .15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; io.observe(el); });

  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 1600);
        el.textContent = Math.round(end * (1 - (1 - k) ** 3)).toLocaleString('uk-UA');
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countIO.unobserve(el);
    });
  });
  $$('[data-count]').forEach((el) => countIO.observe(el));
})();
