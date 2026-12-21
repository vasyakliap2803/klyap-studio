/* Квадратура — catalog, mortgage, UI */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const num = n => Math.round(n).toLocaleString('uk-UA');

  /* header + burger */
  const header = $('#header'), burger = $('#burger'), nav = $('#nav');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 10), { passive: true });
  const setNav = o => { nav.classList.toggle('is-open', o); burger.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', o); };
  burger.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setNav(false)));

  /* reveal + counters */
  const revObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); revObs.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; revObs.observe(el); });
  const cntObs = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, to = +el.dataset.count, t0 = performance.now();
    const st = t => { const p = reduce ? 1 : Math.min((t - t0) / 1500, 1); el.textContent = num(to * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(st); };
    requestAnimationFrame(st); cntObs.unobserve(el);
  }), { threshold: .5 });
  $$('[data-count]').forEach(el => cntObs.observe(el));

  /* data */
  const L = [
    { id: 1, deal: 'buy', type: 'house', rooms: 5, area: 320, price: 690000, img: 'h1', name: 'Будинок з панорамним склінням', addr: 'Конча-Заспа, вул. Лісова', d: 'Конча-Заспа', floor: '2 поверхи', isNew: true },
    { id: 2, deal: 'buy', type: 'flat', rooms: 2, area: 68, price: 118000, img: 'a2', name: 'Двокімнатна з дизайнерським ремонтом', addr: 'Поділ, вул. Набережно-Хрещатицька', d: 'Поділ', floor: '7/16' },
    { id: 3, deal: 'buy', type: 'house', rooms: 4, area: 210, price: 345000, img: 'h2', name: 'Котедж у стилі мінімалізм', addr: 'Ірпінь, вул. Садова', d: 'Ірпінь', floor: '2 поверхи', isNew: true },
    { id: 4, deal: 'buy', type: 'flat', rooms: 1, area: 42, price: 56000, img: 'a1', name: 'Затишна однокімнатна з балконом', addr: 'Оболонь, просп. Володимира Івасюка', d: 'Оболонь', floor: '4/9' },
    { id: 5, deal: 'buy', type: 'house', rooms: 6, area: 450, price: 1150000, img: 'h3', name: 'Вілла з басейном і садом', addr: 'Конча-Заспа, Столичне шосе', d: 'Конча-Заспа', floor: '3 поверхи' },
    { id: 6, deal: 'buy', type: 'flat', rooms: 3, area: 96, price: 189000, img: 'a3', name: 'Трикімнатна у клубному будинку', addr: 'Печерськ, вул. Інститутська', d: 'Печерськ', floor: '5/8', isNew: true },
    { id: 7, deal: 'buy', type: 'house', rooms: 4, area: 180, price: 260000, img: 'h5', name: 'Будинок з терасою біля лісу', addr: 'Буча, вул. Яблунська', d: 'Буча', floor: '2 поверхи' },
    { id: 8, deal: 'buy', type: 'flat', rooms: 2, area: 74, price: 142000, img: 'a6', name: 'Кухня-вітальня і дві спальні', addr: 'Печерськ, бульв. Лесі Українки', d: 'Печерськ', floor: '11/24' },
    { id: 9, deal: 'rent', type: 'flat', rooms: 1, area: 45, price: 22000, img: 'a4', name: 'Студія з вікнами в підлогу', addr: 'Поділ, вул. Ярославська', d: 'Поділ', floor: '3/6', isNew: true },
    { id: 10, deal: 'rent', type: 'flat', rooms: 2, area: 70, price: 35000, img: 'a5', name: 'Світла двокімнатна біля метро', addr: 'Оболонь, вул. Оболонська Набережна', d: 'Оболонь', floor: '9/25' },
    { id: 11, deal: 'rent', type: 'house', rooms: 4, area: 240, price: 120000, img: 'h6', name: 'Будинок з басейном у котеджному містечку', addr: 'Конча-Заспа, КМ «Лісове»', d: 'Конча-Заспа', floor: '2 поверхи' },
    { id: 12, deal: 'rent', type: 'house', rooms: 3, area: 150, price: 55000, img: 'h4', name: 'Будинок з власним двором', addr: 'Ірпінь, вул. Університетська', d: 'Ірпінь', floor: '2 поверхи' },
    { id: 13, deal: 'rent', type: 'flat', rooms: 3, area: 110, price: 65000, img: 'a3', name: 'Простора трикімнатна з видом на Дніпро', addr: 'Печерськ, вул. Звіринецька', d: 'Печерськ', floor: '18/27' },
    { id: 14, deal: 'buy', type: 'house', rooms: 5, area: 260, price: 410000, img: 'h8', name: 'Класичний будинок з верандою', addr: 'Буча, вул. Вокзальна', d: 'Буча', floor: '2 поверхи' },
    { id: 15, deal: 'rent', type: 'house', rooms: 5, area: 300, price: 95000, img: 'h9', name: 'Сучасний будинок з ландшафтним садом', addr: 'Буча, вул. Лісова', d: 'Буча', floor: '2 поверхи', isNew: true }
  ];
  const lim = { buy: [40000, 1200000], rent: [15000, 130000] };

  let favs = [];
  try { favs = JSON.parse(localStorage.getItem('kv-favs') || '[]'); } catch (e) { favs = []; }
  const saveFav = () => { try { localStorage.setItem('kv-favs', JSON.stringify(favs)); } catch (e) {} };

  const st = { deal: 'buy', type: 'all', rooms: 0, max: 100, sort: 'new', fav: false, district: 'all' };
  const price = (p, deal) => deal === 'buy' ? `${num(p)} $` : `${num(p)} ₴<small>/міс</small>`;
  const heartSvg = '<svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.5-9.2C1 8.3 3.2 4.5 7 4.5c2.1 0 3.6 1.1 5 2.9 1.4-1.8 2.9-2.9 5-2.9 3.8 0 6 3.8 4.5 7.3C19.5 16.4 12 21 12 21z"/></svg>';
  const grid = $('#grid'), found = $('#found'), empty = $('#empty'), pr = $('#fPrice'), prOut = $('#priceOut');
  const rooms = n => n === 1 ? 'кімната' : n < 5 ? 'кімнати' : 'кімнат';
  const plural = n => { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? 'об’єкт' : a >= 2 && a <= 4 && (b < 12 || b > 14) ? 'об’єкти' : 'об’єктів'; };

  const maxPrice = () => { const [a, b] = lim[st.deal]; return a + (b - a) * st.max / 100; };
  const render = () => {
    const mp = maxPrice();
    pr.style.setProperty('--p', st.max + '%');
    prOut.innerHTML = st.max === 100 ? 'будь-яка ціна' : price(mp, st.deal);
    let list = L.filter(x => x.deal === st.deal && (st.type === 'all' || x.type === st.type) &&
      (!st.rooms || (st.rooms === 4 ? x.rooms >= 4 : x.rooms === st.rooms)) && (st.max === 100 || x.price <= mp) &&
      (!st.fav || favs.includes(x.id)) && (st.district === 'all' || x.d === st.district));
    const s = { new: (a, b) => (b.isNew || 0) - (a.isNew || 0) || b.id - a.id, asc: (a, b) => a.price - b.price, desc: (a, b) => b.price - a.price, area: (a, b) => b.area - a.area }[st.sort];
    list = list.sort(s);
    found.textContent = `Знайдено ${list.length} ${plural(list.length)}` + (st.district !== 'all' ? ` · ${st.district}` : '');
    empty.hidden = list.length > 0;
    grid.innerHTML = list.map((x, i) => `
      <article class="item" data-id="${x.id}" tabindex="0" style="animation-delay:${i * 50}ms">
        <div class="item__img"><img src="img/${x.img}.jpg" alt="${x.name}" loading="lazy">
          <div class="item__tags">${x.isNew ? '<span class="new">Новий</span>' : ''}<span>${x.type === 'house' ? 'Будинок' : 'Квартира'}</span></div>
          <button class="heart${favs.includes(x.id) ? ' is-on' : ''}" data-fav="${x.id}" aria-label="До вибраного" aria-pressed="${favs.includes(x.id)}">${heartSvg}</button>
        </div>
        <div class="item__body">
          <p class="item__price">${price(x.price, x.deal)}</p>
          <p class="item__name">${x.name}</p>
          <p class="item__addr">${x.addr}</p>
          <div class="item__specs"><span><b>${x.rooms}</b> ${rooms(x.rooms)}</span><span><b>${x.area}</b> м²</span><span>${x.floor}</span></div>
        </div>
      </article>`).join('');
    updFav();
  };
  const updFav = () => {
    const fl = $('#favLink');
    $('#favCount').textContent = favs.length;
    fl.classList.toggle('has', favs.length > 0);
  };

  const segBind = (id, key, cast = v => v) => $(id).addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', e.currentTarget).forEach(x => x.classList.toggle('is-on', x === b));
    st[key] = cast(b.dataset.v); render();
  });
  segBind('#fDeal', 'deal'); segBind('#fType', 'type'); segBind('#fRooms', 'rooms', Number);
  pr.addEventListener('input', () => { st.max = +pr.value; render(); });
  $('#fSort').addEventListener('change', e => { st.sort = e.target.value; render(); });
  $('#fFav').addEventListener('click', e => { st.fav = !st.fav; e.currentTarget.setAttribute('aria-pressed', st.fav); render(); });
  const setSeg = (id, v) => $$(`${id} button`).forEach(b => b.classList.toggle('is-on', b.dataset.v === String(v)));

  grid.addEventListener('click', e => {
    const h = e.target.closest('.heart');
    if (h) {
      e.stopPropagation();
      const id = +h.dataset.fav, on = !favs.includes(id);
      favs = on ? [...favs, id] : favs.filter(x => x !== id);
      h.classList.toggle('is-on', on); h.setAttribute('aria-pressed', on);
      saveFav(); updFav();
      const fl = $('#favLink'); fl.classList.remove('bump'); void fl.offsetWidth; fl.classList.add('bump');
      if (st.fav && !on) render();
      return;
    }
    const it = e.target.closest('.item'); if (it) openModal(+it.dataset.id);
  });
  grid.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('item')) openModal(+e.target.dataset.id); });
  $('#favLink').addEventListener('click', () => { st.fav = true; $('#fFav').setAttribute('aria-pressed', true); render(); });

  /* hero search → catalog */
  let heroDeal = 'buy';
  $('.search__tabs').addEventListener('click', e => {
    const b = e.target.closest('.stab'); if (!b) return;
    $$('.stab').forEach(x => x.classList.toggle('is-on', x === b)); heroDeal = b.dataset.deal;
  });
  $('#search').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target.elements;
    Object.assign(st, { deal: heroDeal, type: f.type.value, rooms: +f.rooms.value, district: f.district.value, max: 100, fav: false });
    setSeg('#fDeal', st.deal); setSeg('#fType', st.type); setSeg('#fRooms', st.rooms); pr.value = 100;
    $('#fFav').setAttribute('aria-pressed', false);
    render();
    $('#catalog').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });
  $$('.dist').forEach(a => a.addEventListener('click', () => { st.district = a.dataset.d; render(); }));
  found.addEventListener('click', () => { if (st.district !== 'all') { st.district = 'all'; render(); } });

  /* modal */
  const modal = $('#modal'), mBody = $('#mBody');
  let lastFocus = null;
  const openModal = id => {
    const x = L.find(l => l.id === id); if (!x) return;
    lastFocus = document.activeElement;
    const ppm = x.deal === 'buy' ? `${num(x.price / x.area)} $/м²` : `${num(x.price / x.area)} ₴/м²`;
    mBody.innerHTML = `<div class="md"><img src="img/${x.img}.jpg" alt="${x.name}"><div class="md__b">
      <p class="md__price">${price(x.price, x.deal)}</p><h3 id="mTitle">${x.name}</h3><p class="muted">${x.addr}</p>
      <div class="md__specs"><div><b>${x.rooms}</b>${rooms(x.rooms)}</div><div><b>${x.area} м²</b>площа</div><div><b>${ppm.split(' ')[0]}</b>${ppm.split(' ')[1]}</div></div>
      <p>Юридично перевірений об’єкт. Документи готові до угоди, можливий перегляд у будь-який день, зокрема онлайн.</p>
      <form id="viewForm" novalidate><input name="phone" type="tel" placeholder="Ваш телефон" aria-label="Телефон"><button class="btn btn--blue">Записатися на перегляд</button><p class="msg" aria-live="polite"></p></form>
    </div></div>`;
    modal.hidden = false; document.body.classList.add('lock');
    $('#mClose').focus();
    $('#viewForm').addEventListener('submit', ev => {
      ev.preventDefault();
      const f = ev.target, m = $('.msg', f), ok = f.phone.value.replace(/\D/g, '').length >= 10;
      f.phone.classList.toggle('bad', !ok);
      m.className = 'msg ' + (ok ? 'ok' : 'err');
      m.textContent = ok ? 'Готово! Агент зателефонує протягом 15 хвилин (демо).' : 'Вкажіть коректний номер';
    });
  };
  const closeModal = () => { modal.hidden = true; document.body.classList.remove('lock'); if (lastFocus) lastFocus.focus(); };
  $('#mClose').addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); });

  render();

  /* mortgage */
  const mp = $('#mPrice'), md = $('#mDown'), mt = $('#mTerm');
  let rate = 7, shown = 0;
  const yrs = n => n % 10 === 1 && n !== 11 ? 'рік' : n % 10 >= 2 && n % 10 <= 4 && (n < 12 || n > 14) ? 'роки' : 'років';
  const animPay = v => {
    const from = shown, t0 = performance.now(), el = $('#mPay');
    const s = t => { const p = reduce ? 1 : Math.min((t - t0) / 400, 1); el.textContent = num(from + (v - from) * p); if (p < 1) requestAnimationFrame(s); else shown = v; };
    requestAnimationFrame(s);
  };
  const mort = () => {
    const P = +mp.value, dp = +md.value, n = +mt.value * 12, r = rate / 100 / 12;
    const down = P * dp / 100, body = P - down;
    const pay = body * r / (1 - (1 + r) ** -n);
    const interest = pay * n - body;
    [mp, md, mt].forEach(i => i.style.setProperty('--p', `${(i.value - i.min) / (i.max - i.min) * 100}%`));
    $('#oPrice').textContent = `${num(P)} ₴`;
    $('#oDown').textContent = `${dp}% · ${num(down)} ₴`;
    $('#oTerm').textContent = `${mt.value} ${yrs(+mt.value)}`;
    const tot = body + interest + down;
    $('#barBody').style.width = `${body / tot * 100}%`;
    $('#barInt').style.width = `${interest / tot * 100}%`;
    $('#lBody').textContent = `${num(body)} ₴`; $('#lInt').textContent = `${num(interest)} ₴`; $('#lDown').textContent = `${num(down)} ₴`;
    animPay(pay);
  };
  [mp, md, mt].forEach(i => i.addEventListener('input', mort));
  $('#mRate').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#mRate button').forEach(x => x.classList.toggle('is-on', x === b)); rate = +b.dataset.v; mort();
  });
  mort();

  /* districts scroller */
  const dt = $('#dTrack');
  const dScroll = d => dt.scrollBy({ left: d * (dt.firstElementChild.offsetWidth + 20), behavior: reduce ? 'auto' : 'smooth' });
  $('#dPrev').addEventListener('click', () => dScroll(-1));
  $('#dNext').addEventListener('click', () => dScroll(1));

  /* sell form */
  $('#sRooms').addEventListener('click', e => { const b = e.target.closest('button'); if (b) $$('#sRooms button').forEach(x => x.classList.toggle('is-on', x === b)); });
  const sf = $('#sellForm'), sm = $('#sellMsg');
  sf.addEventListener('submit', e => {
    e.preventDefault();
    const f = sf.elements, bad = [];
    if (!f.addr.value.trim()) bad.push(f.addr);
    if (!(+f.area.value >= 10)) bad.push(f.area);
    if (!f.name.value.trim()) bad.push(f.name);
    if (f.phone.value.replace(/\D/g, '').length < 10) bad.push(f.phone);
    $$('input', sf).forEach(i => i.classList.toggle('bad', bad.includes(i)));
    if (bad.length) { sm.className = 'msg err'; sm.textContent = 'Заповніть виділені поля'; bad[0].focus(); return; }
    const est = +f.area.value * 1450;
    sm.className = 'msg ok';
    sm.textContent = `Дякуємо, ${f.name.value.trim()}! Попередня оцінка: від ${num(est * .9)} до ${num(est * 1.1)} $. Агент уточнить за 30 хвилин (демо).`;
    sf.reset();
  });
})();
