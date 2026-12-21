/* Крихта — інтерактив */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const uah = (n) => n.toLocaleString('uk-UA') + ' ₴';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* toast */
  const toastEl = $('[data-toast]'); let tt;
  const toast = (msg) => { toastEl.textContent = msg; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 2600); };

  /* header / burger */
  const header = $('[data-header]');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });
  const burger = $('.burger');
  const setMenu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', String(o)); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* reveal */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });

  /* counters in steps */
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; const el = e.target, end = +el.dataset.n, t0 = performance.now();
    const f = (t) => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(end * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f); cio.unobserve(el);
  }), { threshold: .6 });
  $$('[data-n]').forEach((el) => cio.observe(el));

  /* oven timer: batches every 40 min from 5:30 */
  const ovenEl = $('[data-oven]');
  const tickOven = () => {
    const now = new Date(); const mins = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
    const start = 330, step = 40;
    let next = mins < start ? start : start + Math.ceil((mins - start) / step) * step;
    if (next > 20 * 60) next = start + 24 * 60;
    const left = Math.max(0, Math.round((next - mins) * 60));
    const h = Math.floor(left / 3600), m = Math.floor((left % 3600) / 60), s = left % 60;
    ovenEl.textContent = (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };
  tickOven(); setInterval(tickOven, 1000);

  /* products */
  const P = [
    { id: 'crois', t: 'pastry', n: 'Круасан класичний', d: '27 шарів, масло 82%, хрустить на всю вулицю', p: 65, img: 'img/crois.jpg', b: 'хіт' },
    { id: 'almond', t: 'pastry', n: 'Мигдальний круасан', d: 'Подвійне випікання, франжипан, пелюстки мигдалю', p: 89, img: 'img/twocrois.jpg' },
    { id: 'choco', t: 'pastry', n: 'Пен о шоколя', d: 'Дві палички бельгійського шоколаду 54%', p: 79, img: 'img/case.jpg' },
    { id: 'cookie', t: 'pastry', n: 'Печиво з шоколадом', d: 'Тягуче всередині, з морською сіллю', p: 45, img: 'img/cookies.jpg' },
    { id: 'sour', t: 'bread', n: 'Хліб на заквасці', d: 'Пшенично-житній, 18 годин ферментації, 750 г', p: 115, img: 'img/bread.jpg', b: 'закваска' },
    { id: 'straw', t: 'cake', n: 'Тістечко «Полуниця»', d: 'Мус з полуниці, ванільний бісквіт, свіжі ягоди', p: 125, img: 'img/straw.jpg', b: 'новинка' },
    { id: 'cherry', t: 'cake', n: 'Вишневий чизкейк', d: 'Нью-йорк з крем-чизом і вишневим конфі', p: 135, img: 'img/cherry.jpg' },
    { id: 'cup', t: 'cake', n: 'Капкейк з чорницею', d: 'Лимонний крем, чорниця з Карпат', p: 85, img: 'img/cupcake.jpg' },
    { id: 'tart', t: 'cake', n: 'Тарт з ягодами', d: 'Пісочна основа, заварний крем, сезонні ягоди', p: 115, img: 'img/tarts.jpg' },
    { id: 'breakfast', t: 'set', n: 'Сет «Сніданок»', d: 'Круасан на вибір + капучино 250 мл', p: 135, img: 'img/coffee.jpg', b: '−15%' },
    { id: 'box', t: 'set', n: 'Бокс «6 круасанів»', d: 'Мікс: класичні, мигдальні, шоколадні', p: 420, img: 'img/hero.jpg' },
    { id: 'choccake', t: 'cake', n: 'Шоколадний торт, шматок', d: 'Три шоколади і карамель з солоним маслом', p: 145, img: 'img/choc.jpg' },
  ];
  const grid = $('[data-grid]');
  grid.innerHTML = P.map((x, i) => `
    <article class="card" data-t="${x.t}" style="animation-delay:${i * 50}ms">
      <div class="card__img"><img src="${x.img}" alt="${x.n}" loading="lazy">${x.b ? `<span class="card__badge">${x.b}</span>` : ''}</div>
      <h3>${x.n}</h3><p>${x.d}</p>
      <div class="card__foot"><span class="card__price">${x.p} <small>₴</small></span>
      <button class="add" data-add="${x.id}" aria-label="Додати ${x.n} у кошик">+</button></div>
    </article>`).join('');
  $('[data-filters]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('[data-filters] button').forEach((x) => x.classList.toggle('is-on', x === b));
    $$('.card', grid).forEach((c, i) => {
      const show = b.dataset.f === 'all' || c.dataset.t === b.dataset.f;
      c.classList.toggle('is-hidden', !show);
      if (show) { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; c.style.animationDelay = (i % 4) * 60 + 'ms'; }
    });
  });

  /* cart */
  const cart = new Map(); // id -> {n,p,img,q}
  let ship = 0;
  const cartBtn = $('[data-cart-open]'), drawer = $('[data-drawer]'), overlay = $('[data-overlay]');
  const openCart = (o) => {
    drawer.classList.toggle('is-open', o); drawer.setAttribute('aria-hidden', String(!o)); overlay.hidden = !o;
    if (o) $('[data-cart-close]').focus();
  };
  cartBtn.addEventListener('click', () => openCart(true));
  $('[data-cart-close]').addEventListener('click', () => openCart(false));
  overlay.addEventListener('click', () => openCart(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { openCart(false); setMenu(false); } });

  const renderCart = () => {
    const items = [...cart.entries()];
    const count = items.reduce((a, [, v]) => a + v.q, 0);
    const sum = items.reduce((a, [, v]) => a + v.q * v.p, 0);
    $('[data-cart-count]').textContent = count;
    $('[data-cart-empty]').hidden = count > 0;
    $('[data-cart-list]').innerHTML = items.map(([id, v]) => `
      <li><img src="${v.img}" alt=""><div><b>${v.n}</b><small>${uah(v.p)}</small></div>
      <div class="qty"><button data-q="${id}" data-d="-1" aria-label="Менше">−</button><span>${v.q}</span><button data-q="${id}" data-d="1" aria-label="Більше">+</button></div></li>`).join('');
    $('[data-cart-total]').textContent = uah(sum + (count ? ship : 0));
  };
  const addToCart = (id, item, from) => {
    const cur = cart.get(id); if (cur) cur.q++; else cart.set(id, { ...item, q: 1 });
    renderCart();
    if (from && !reduce) {
      const r = from.getBoundingClientRect(), c = cartBtn.getBoundingClientRect();
      const f = document.createElement('img'); f.src = item.img; f.className = 'fly'; f.alt = '';
      f.style.left = r.left + r.width / 2 - 28 + 'px'; f.style.top = r.top + r.height / 2 - 28 + 'px';
      document.body.appendChild(f);
      requestAnimationFrame(() => { f.style.transform = `translate(${c.left - r.left - r.width / 2 + 52}px,${c.top - r.top - r.height / 2 + 24}px) scale(.3)`; f.style.opacity = '.4'; });
      setTimeout(() => { f.remove(); cartBtn.classList.remove('bump'); void cartBtn.offsetWidth; cartBtn.classList.add('bump'); }, 700);
    }
  };
  grid.addEventListener('click', (e) => {
    const b = e.target.closest('[data-add]'); if (!b) return;
    const x = P.find((p) => p.id === b.dataset.add);
    addToCart(x.id, { n: x.n, p: x.p, img: x.img }, b);
    b.classList.add('done'); b.textContent = '✓'; setTimeout(() => { b.classList.remove('done'); b.textContent = '+'; }, 1000);
    toast(`${x.n} — у кошику`);
  });
  $('[data-cart-list]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    const it = cart.get(b.dataset.q); it.q += +b.dataset.d; if (it.q <= 0) cart.delete(b.dataset.q); renderCart();
  });
  $('[data-ship]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('[data-ship] button').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', String(x === b)); });
    ship = +b.dataset.v; renderCart();
  });
  $('[data-checkout]').addEventListener('click', () => {
    if (!cart.size) { toast('Кошик порожній — додайте щось смачне'); return; }
    cart.clear(); renderCart(); openCart(false);
    toast('Дякуємо за замовлення! Це демо, тож воно не надсилається');
  });
  renderCart();

  /* cake builder */
  const OPT = {
    base: [['vanilla', 'Ванільний', 0, '#f3e3b5'], ['choco', 'Шоколадний', 60, '#5b3a26'], ['red', 'Червоний оксамит', 90, '#a3242f'], ['honey', 'Медовий', 40, '#d99a3c']],
    fill: [['berry', 'Ягідне конфі', 0], ['caramel', 'Солона карамель', 50], ['cherry', 'Вишня', 30], ['cream', 'Крем-чиз', 40]],
    size: [['1', '1 кг', 0], ['1.5', '1,5 кг', 0], ['2', '2 кг', 0], ['3', '3 кг', 0]],
    decor: [['naked', 'Мінімалізм', 0], ['fruit', 'Свіжі ягоди', 180], ['drip', 'Шоколадний дріп', 150], ['flowers', 'Їстівні квіти', 240]],
  };
  const DEF = { base: 'choco', fill: 'berry', size: '1.5', decor: 'fruit' };
  Object.entries(OPT).forEach(([g, arr]) => {
    $(`[data-group="${g}"]`).innerHTML = arr.map(([v, label, add, sw]) => `
      <label><input type="radio" name="${g}" value="${v}" ${DEF[g] === v ? 'checked' : ''}>
      <span>${sw ? `<i class="swatch" style="background:${sw}"></i>` : ''}${label}${add ? ` <em>+${add} ₴</em>` : ''}</span></label>`).join('');
  });
  const form = $('[data-cake-form]'), cImg = $('[data-cake-img]');
  const PER_KG = 780;
  const pick = () => ({ base: form.base.value, fill: form.fill.value, size: form.size.value, decor: form.decor.value });
  let lastImg = '';
  const imgFor = (s) => s.decor === 'fruit' ? 'img/fruitcake.jpg' : s.fill === 'cherry' ? 'img/cherry.jpg' : s.base === 'choco' || s.decor === 'drip' ? 'img/choc.jpg' : 'img/straw.jpg';
  const cakePrice = (s) => {
    const get = (g) => OPT[g].find((o) => o[0] === s[g]);
    return Math.round(PER_KG * +s.size + (get('base')[2] + get('fill')[2]) * +s.size + get('decor')[2]);
  };
  const updCake = () => {
    const s = pick(); const get = (g) => OPT[g].find((o) => o[0] === s[g])[1];
    $('[data-cake-name]').textContent = `${get('base')}, ${get('size')}`;
    $('[data-cake-price]').textContent = uah(cakePrice(s));
    $('[data-portions]').textContent = `≈ ${Math.round(+s.size * 8)} порцій`;
    const src = imgFor(s);
    if (src !== lastImg) { lastImg = src; cImg.classList.add('swap'); setTimeout(() => { cImg.src = src; cImg.classList.remove('swap'); }, 320); }
  };
  form.addEventListener('change', updCake); updCake();
  const dIn = $('[data-cake-date]'); const md = new Date(); md.setDate(md.getDate() + 2);
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  dIn.min = iso(md); dIn.value = iso(md);
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const s = pick(); const get = (g) => OPT[g].find((o) => o[0] === s[g])[1];
    const txt = $('[data-cake-text]').value.trim();
    addToCart('cake-' + Date.now(), { n: `Торт «${get('base')}» ${get('size')}${txt ? ' · ' + txt : ''}`, p: cakePrice(s), img: imgFor(s) }, form.querySelector('[type=submit]'));
    toast('Торт додано у кошик. Чекаємо ' + new Date(dIn.value + 'T12:00').toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' }));
  });

  /* places with open-now status */
  const PL = [
    ['Крихта на Ринку', 'пл. Ринок, 18 · біля фонтану Нептуна', 7, 21],
    ['Крихта на Франка', 'вул. Івана Франка, 42 · є тераса', 7, 20],
    ['Крихта-пекарня', 'вул. Городоцька, 120 · тут печемо для всіх', 6, 22],
  ];
  const h = new Date().getHours() + new Date().getMinutes() / 60;
  $('[data-places]').innerHTML = PL.map(([n, a, o, c]) => {
    const open = h >= o && h < c;
    return `<li class="reveal"><h3>${n}</h3><span class="status ${open ? 'open' : 'closed'}">${open ? 'Відкрито до ' + c + ':00' : 'Зачинено · з ' + o + ':00'}</span><p>${a}</p></li>`;
  }).join('');
  $$('[data-places] .reveal').forEach((el) => io.observe(el));

  /* subscribe */
  $('[data-sub]').addEventListener('submit', (e) => { e.preventDefault(); e.target.reset(); toast('Дякуємо! Перша крихта новин уже в дорозі (демо)'); });
})();
