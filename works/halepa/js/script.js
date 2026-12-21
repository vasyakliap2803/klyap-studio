/* ХАЛЕПА — interactions */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const money = (n) => n.toLocaleString('uk-UA').replace(/,/g, ' ') + ' ₴';
  const FREE = 2000;

  const cats = { tee: 'Футболки', hood: 'Світшоти', outer: 'Верхній одяг', acc: 'Аксесуари' };
  const products = [
    { id: 'tee-print', name: 'Футболка «Кіт-оберіг»', cat: 'tee', price: 1290, img: 'tee-print.jpg', badge: 'Хіт', pop: 9, isNew: 0, out: ['XS'], desc: 'Шовкографія у два кольори, щільний хлопок 280 г/м², оверсайз.' },
    { id: 'tee-black', name: 'Футболка «705»', cat: 'tee', price: 1190, img: 'tee-black.jpg', pop: 8, isNew: 1, out: [], desc: 'Чорна база з вишитим нашивним лого на грудях. Не вигорає після 50 прань.' },
    { id: 'tee-grey', name: 'Футболка Basic сіра', cat: 'tee', price: 890, img: 'tee-grey.jpg', pop: 6, isNew: 0, out: ['XL'], desc: 'Меланжева база, яка пасує до всього. Пряма посадка, подвійний шов.' },
    { id: 'long', name: 'Лонгслів «Помаранч»', cat: 'tee', price: 1490, img: 'long.jpg', badge: 'New', pop: 5, isNew: 1, out: [], desc: 'Яскравий лонгслів з манжетами 2×2. Пофарбовано вручну, кожен відтінок трохи інший.' },
    { id: 'sweat', name: 'Світшот «Білий шум»', cat: 'hood', price: 2190, img: 'sweat.jpg', pop: 7, isNew: 0, out: ['S'], desc: 'Футер з начосом 360 г/м², опущене плече, вишивка на спині.' },
    { id: 'denim', name: 'Джинсовка «Шерпа»', cat: 'outer', price: 3890, img: 'denim.jpg', badge: 'Лімітка', pop: 10, isNew: 1, out: ['XS', 'S'], desc: 'Важкий денім 14 oz з утепленням шерпа. Тираж — 150 штук.' },
    { id: 'jacket', name: 'Денім-жакет Light', cat: 'outer', price: 3290, img: 'jacket.jpg', pop: 4, isNew: 0, out: [], desc: 'Світлий денім з хутряним коміром, що відстібається. На весну та осінь.' },
    { id: 'leather', name: 'Косуха «Нуар»', cat: 'outer', price: 5990, img: 'leather.jpg', pop: 3, isNew: 0, out: ['XL'], desc: 'Еко-шкіра, металева фурнітура YKK, підкладка з принтом колекції.' },
    { id: 'hood', name: 'Худі «Тиша»', cat: 'hood', price: 2490, img: 'hood.jpg', badge: 'New', pop: 9, isNew: 1, out: [], desc: 'Худі з подвійним капюшоном і кишенею-кенгуру. Футер 380 г/м², сірий меланж.' },
    { id: 'grey-hood', name: 'Худі Oversize графіт', cat: 'hood', price: 2290, img: 'l6.jpg', pop: 5, isNew: 0, out: ['XS'], desc: 'Максимальний оверсайз, глибокий капюшон, вишивка «ХАЛЕПА» на спині.' },
    { id: 'set', name: 'Набір «Вихідний»', cat: 'acc', price: 3190, img: 'set.jpg', badge: '−15%', pop: 4, isNew: 0, out: [], desc: 'Чорна футболка 705, прямі джинси та білі кеди — образ, зібраний за вас.' },
    { id: 'cap', name: 'Кепка Blank', cat: 'acc', price: 690, img: 'cap.jpg', pop: 2, isNew: 1, out: [], one: true, desc: 'Шестиклинка з плоским козирком і регулюванням. Один розмір.' }
  ];
  const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

  /* ---------- Toast ---------- */
  const toast = $('[data-toast]');
  let tt;
  const say = (t) => { toast.textContent = t; toast.classList.add('is-shown'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('is-shown'), 2400); };

  /* ---------- Menu ---------- */
  const burger = $('[data-burger]');
  const setMenu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', String(o)); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Catalog ---------- */
  const grid = $('[data-grid]');
  const st = { cat: 'all', sort: 'pop', q: '' };
  const sizeBtns = (p) => p.one ? '<button data-size="One" data-id="' + p.id + '">Додати · One size</button>'
    : SIZES.map((s) => `<button data-size="${s}" data-id="${p.id}" ${p.out.includes(s) ? 'disabled aria-label="' + s + ' — немає"' : ''}>${s}</button>`).join('');
  const render = () => {
    let list = products.filter((p) => (st.cat === 'all' || p.cat === st.cat) && p.name.toLowerCase().includes(st.q));
    const sorters = { pop: (a, b) => b.pop - a.pop, new: (a, b) => b.isNew - a.isNew || b.pop - a.pop, asc: (a, b) => a.price - b.price, desc: (a, b) => b.price - a.price };
    list = list.sort(sorters[st.sort]);
    grid.innerHTML = list.map((p, i) => `
      <article class="card" style="animation-delay:${i * 50}ms">
        <div class="card__img" data-quick="${p.id}" role="button" tabindex="0" aria-label="Швидкий перегляд: ${p.name}">
          <img src="img/${p.img}" alt="${p.name}" loading="lazy">
          ${p.badge ? `<span class="card__badge">${p.badge}</span>` : ''}
          <div class="card__sizes">${sizeBtns(p)}</div>
        </div>
        <div class="card__info"><div><h3>${p.name}</h3><p>${cats[p.cat]}</p></div><b>${money(p.price)}</b></div>
      </article>`).join('');
    $('[data-found]').textContent = list.length;
    $('[data-empty]').hidden = list.length > 0;
  };
  $('[data-cats]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('[data-cats] button').forEach((x) => x.classList.toggle('is-active', x === b));
    st.cat = b.dataset.cat; render();
  });
  $('[data-sort]').addEventListener('change', (e) => { st.sort = e.target.value; render(); });
  $('[data-search]').addEventListener('input', (e) => {
    st.q = e.target.value.trim().toLowerCase(); render();
    if (st.q && scrollY < $('#shop').offsetTop - 200) $('#shop').scrollIntoView({ behavior: 'smooth' });
  });
  grid.addEventListener('click', (e) => {
    const s = e.target.closest('[data-size]');
    if (s) { add(s.dataset.id, s.dataset.size); return; }
    const q = e.target.closest('[data-quick]');
    if (q) openQuick(q.dataset.quick);
  });
  grid.addEventListener('keydown', (e) => {
    const q = e.target.closest('[data-quick]');
    if (q && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openQuick(q.dataset.quick); }
  });
  render();

  /* ---------- Modals ---------- */
  const modal = $('[data-modal]'), sizeModal = $('[data-size-modal]');
  let mProd = null, mSize = null, lastFocus = null;
  const open = (m) => { lastFocus = document.activeElement; m.classList.add('is-open'); m.setAttribute('aria-hidden', 'false'); document.body.classList.add('lock'); $('button', m).focus(); };
  const close = (m) => { if (!m.classList.contains('is-open')) return; m.classList.remove('is-open'); m.setAttribute('aria-hidden', 'true'); if (!$('.modal.is-open') && !document.body.classList.contains('cart-open')) document.body.classList.remove('lock'); lastFocus && lastFocus.focus(); };
  const openQuick = (id) => {
    const p = products.find((x) => x.id === id);
    mProd = p; mSize = p.one ? 'One' : null;
    $('[data-m-img]').src = 'img/' + p.img; $('[data-m-img]').alt = p.name;
    $('[data-m-cat]').textContent = cats[p.cat];
    $('[data-m-name]').textContent = p.name;
    $('[data-m-price]').textContent = money(p.price);
    $('[data-m-desc]').textContent = p.desc;
    $('[data-m-err]').textContent = '';
    $('[data-m-sizes]').innerHTML = p.one ? '<button class="is-active" data-ms="One">One size</button>'
      : SIZES.map((s) => `<button data-ms="${s}" ${p.out.includes(s) ? 'disabled' : ''}>${s}</button>`).join('');
    open(modal);
  };
  $('[data-m-sizes]').addEventListener('click', (e) => {
    const b = e.target.closest('[data-ms]'); if (!b) return;
    mSize = b.dataset.ms;
    $$('[data-ms]').forEach((x) => x.classList.toggle('is-active', x === b));
    $('[data-m-err]').textContent = '';
  });
  $('[data-m-add]').addEventListener('click', () => {
    if (!mSize) { $('[data-m-err]').textContent = 'Оберіть розмір'; return; }
    add(mProd.id, mSize); close(modal);
  });
  $('[data-modal-close]').addEventListener('click', () => close(modal));
  $$('[data-size-open]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); open(sizeModal); }));
  $('[data-size-close]').addEventListener('click', () => close(sizeModal));
  [modal, sizeModal].forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) close(m); }));
  $$('[data-spot]').forEach((s) => s.addEventListener('click', () => openQuick(s.dataset.spot)));

  /* ---------- Cart ---------- */
  const cart = new Map();
  const list = $('[data-cart-list]');
  const cartBtn = $('[data-cart-open]');
  function add(id, size) {
    const key = id + '|' + size;
    const p = products.find((x) => x.id === id);
    const it = cart.get(key);
    if (it) it.qty++; else cart.set(key, { p, size, qty: 1 });
    renderCart();
    cartBtn.classList.remove('bump'); void cartBtn.offsetWidth; cartBtn.classList.add('bump');
    say(`${p.name} (${size}) — у кошику`);
  }
  const renderCart = () => {
    let total = 0, count = 0;
    list.innerHTML = cart.size ? [...cart].map(([k, it]) => {
      total += it.p.price * it.qty; count += it.qty;
      return `<li><img src="img/${it.p.img}" alt=""><div><b>${it.p.name}</b><small>Розмір ${it.size} · ${money(it.p.price)}</small></div>
        <div class="qty"><button data-dec="${k}" aria-label="Менше">−</button><output>${it.qty}</output><button data-inc="${k}" aria-label="Більше">+</button></div></li>`;
    }).join('') : '<li class="cart__empty">Тут поки пусто. Халепа.</li>';
    $('[data-count]').textContent = count;
    $('[data-total]').textContent = money(total);
    const left = FREE - total;
    $('[data-ship-text]').textContent = total === 0 ? `Безкоштовна доставка від ${money(FREE)}` : left > 0 ? `Ще ${money(left)} до безкоштовної доставки` : 'Доставка безкоштовна ✓';
    $('[data-ship-bar]').style.width = Math.min(100, total / FREE * 100) + '%';
  };
  list.addEventListener('click', (e) => {
    const k = e.target.dataset.inc || e.target.dataset.dec; if (!k || !cart.has(k)) return;
    const it = cart.get(k);
    it.qty += e.target.dataset.inc ? 1 : -1;
    if (it.qty < 1) cart.delete(k);
    renderCart();
  });
  const setCart = (o) => { document.body.classList.toggle('cart-open', o); document.body.classList.toggle('lock', o); $('[data-cart]').setAttribute('aria-hidden', String(!o)); };
  cartBtn.addEventListener('click', () => setCart(true));
  $('[data-cart-close]').addEventListener('click', () => setCart(false));
  $('[data-overlay]').addEventListener('click', () => setCart(false));
  $('[data-checkout]').addEventListener('click', () => {
    if (!cart.size) { say('Кошик порожній'); return; }
    cart.clear(); renderCart(); setCart(false);
    say('Замовлення прийнято! Деталі надішлемо в SMS');
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(modal); close(sizeModal); setCart(false); setMenu(false); } });
  renderCart();

  /* ---------- Countdown ---------- */
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 9, 18, 0, 0);
  const tEl = Object.fromEntries($$('[data-t]').map((el) => [el.dataset.t, el]));
  const pad = (n) => String(n).padStart(2, '0');
  const tick = () => {
    let s = Math.max(0, Math.floor((target - new Date()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    tEl.d.textContent = pad(d); tEl.h.textContent = pad(h); tEl.m.textContent = pad(Math.floor(s / 60)); tEl.s.textContent = pad(s % 60);
  };
  tick(); setInterval(tick, 1000);
  $('[data-early]').addEventListener('submit', (e) => {
    e.preventDefault();
    const i = $('input', e.currentTarget);
    if (!/^\S+@\S+\.\S+$/.test(i.value)) { $('[data-early-msg]').textContent = 'Перевірте e-mail'; return; }
    $('[data-early-msg]').textContent = 'Готово! Посилання на дроп прийде за годину до старту.';
    e.currentTarget.reset();
  });

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver((es) => es.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
})();
