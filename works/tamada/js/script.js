/* Тамада — інтерактив */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const uah = (n) => Math.round(n).toLocaleString('uk-UA') + ' ₴';

  /* Header + burger */
  const header = $('[data-header]');
  const onScroll = () => header.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('.burger');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', String(open));
  };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMenu(false); closeModal(); } });

  /* Active nav on scroll */
  const navObs = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) $$('.nav a').forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => navObs.observe(s));

  /* Reveal */
  const revObs = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); revObs.unobserve(en.target); }
  }), { threshold: 0.12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; revObs.observe(el); });

  /* Counters */
  const countObs = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, t0 = performance.now();
    const tick = (t) => { const p = Math.min((t - t0) / 1600, 1); el.textContent = Math.round(end * (1 - (1 - p) ** 3)); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); countObs.unobserve(el);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => countObs.observe(el));

  /* Rotating word */
  const rot = $('[data-rotator]');
  const words = ['рідних', 'друзів', 'кумів', 'сусідів', 'гостей з Тбілісі'];
  let wi = 0;
  setInterval(() => {
    rot.classList.add('is-out');
    setTimeout(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('is-out'); }, 400);
  }, 2600);

  /* Menu */
  const MENU = [
    { id: 'khach', name: 'Хачапурі', photo: 'img/khach.jpg', cap: 'Аджарулі з печі', items: [
      ['Аджарулі', 'Човник з сулугуні, імеретинським сиром, жовтком і вершковим маслом', '380 г', 245, 'хіт'],
      ['Імерулі', 'Класичний круглий хачапурі з імеретинським сиром', '420 г', 215],
      ['Мегрулі', 'Подвійна порція сиру зверху і всередині', '480 г', 265],
      ['Пеновані', 'Листкове тісто, сулугуні, хрустка скоринка', '260 г', 175],
      ['Хачапурі по-гурійськи', 'З вареним яйцем і сиром, формою півмісяця', '320 г', 195, 'новинка'] ] },
    { id: 'khink', name: 'Хінкалі', photo: 'img/khinkali.jpg', cap: 'Хінкалі ручної ліпки', items: [
      ['Хінкалі з яловичиною і свининою', 'Класичні калакурі, соковиті, з чебрецем і кінзою — за 1 шт.', '1 шт / 75 г', 32, 'хіт'],
      ['Хінкалі з бараниною', 'Тушинський рецепт, гострий перець і зіра — за 1 шт.', '1 шт / 75 г', 38],
      ['Хінкалі з сиром', 'Сулугуні та імеретинський сир з м’ятою — за 1 шт.', '1 шт / 70 г', 30],
      ['Хінкалі з грибами', 'Печериці, цибуля, вершкове масло — за 1 шт.', '1 шт / 70 г', 28],
      ['Смажені хінкалі', 'Ваші хінкалі, обсмажені до золотистої скоринки — 5 шт.', '5 шт', 185] ] },
    { id: 'grill', name: 'Мангал', photo: 'img/mtsvadi.jpg', cap: 'Мцваді на виноградній лозі', items: [
      ['Мцваді зі свинини', 'Шийна частина, маринад з гранату, на виноградній лозі', '300 г', 325, 'хіт'],
      ['Каре ягняти', 'З соусом ткемалі та печеними овочами', '320 г', 585],
      ['Люля-кебаб з телятини', 'Ручна рубка, лаваш, цибуля з сумахом', '280 г', 295],
      ['Курча табака', 'Під пресом, з часниковим соусом',  '450 г', 365],
      ['Овочі на вугіллі', 'Баклажан, перець, томати, аджика', '350 г', 185] ] },
    { id: 'cold', name: 'Закуски', photo: 'img/hero.jpg', cap: 'Грузинська супра', items: [
      ['Пхалі асорті', 'Шпинат, буряк, квасоля з горіхами та гранатом', '240 г', 215],
      ['Баджанi', 'Рулетики з баклажанів з горіховою пастою', '200 г', 195, 'веган'],
      ['Аджапсандалі', 'Овочеве рагу з кінзою та часником', '280 г', 175],
      ['Сирна тарілка', 'Сулугуні, гуда, імеретинський, копчений сулугуні', '250 г', 285],
      ['Мацоні з зеленню', 'Домашній кисломолочний продукт', '200 г', 85] ] },
    { id: 'sweet', name: 'Десерти', photo: 'img/fruit.jpg', cap: 'Чурчхела та фрукти', items: [
      ['Чурчхела', 'Волоський горіх у виноградному соку, 1 шт', '80 г', 95],
      ['Пеламуші', 'Виноградний кисіль з горіхами', '180 г', 125],
      ['Гозінакі', 'Горіхи в гірському меду', '120 г', 115, 'хіт'],
      ['Медовик «Нателла»', 'За рецептом бабусі шефа', '160 г', 145] ] }
  ];
  const tabs = $('[data-tabs]'), list = $('[data-menu-list]'), photo = $('[data-menu-photo]'), cap = $('[data-menu-caption]');
  tabs.innerHTML = MENU.map((c, i) => `<button role="tab" id="tab-${c.id}" aria-selected="${i === 0}" data-i="${i}">${c.name}</button>`).join('');
  const renderMenu = (i) => {
    const c = MENU[i];
    $$('button', tabs).forEach((b) => b.setAttribute('aria-selected', String(+b.dataset.i === i)));
    list.innerHTML = c.items.map(([n, d, w, p, tag], k) => `
      <li style="animation-delay:${k * 70}ms">
        <h3>${n}${tag ? `<span class="tag">${tag}</span>` : ''}</h3>
        <span class="price">${p} ₴</span>
        <p>${d} <small>· ${w}</small></p>
      </li>`).join('');
    photo.classList.add('is-swap');
    setTimeout(() => { photo.src = c.photo; photo.alt = c.cap; cap.textContent = c.cap; photo.classList.remove('is-swap'); }, 300);
  };
  tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) renderMenu(+b.dataset.i); });
  tabs.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const cur = $$('button', tabs).findIndex((b) => b.getAttribute('aria-selected') === 'true');
    const n = (cur + (e.key === 'ArrowRight' ? 1 : -1) + MENU.length) % MENU.length;
    renderMenu(n); $$('button', tabs)[n].focus();
  });
  renderMenu(0);

  /* Feast calculator */
  const guests = $('[data-guests]'), gOut = $('[data-guests-out]'), feastList = $('[data-feast-list]');
  let k = 1;
  const FEAST = [
    ['Хачапурі аджарулі', 0.5, 245, 'шт'],
    ['Хінкалі', 5, 32, 'шт'],
    ['Мцваді (порцій)', 0.6, 325, 'порц'],
    ['Пхалі та закуски', 0.4, 215, 'порц'],
    ['Вино Сапераві', 0.33, 690, 'пл'],
  ];
  const prev = {};
  const calcFeast = () => {
    const g = +guests.value; gOut.textContent = g;
    guests.style.setProperty('--p', ((g - 2) / 18) * 100 + '%');
    let total = 0;
    feastList.innerHTML = FEAST.map(([n, per, price, u]) => {
      const q = Math.max(1, Math.ceil(g * per * k)); total += q * price;
      const changed = prev[n] !== undefined && prev[n] !== q; prev[n] = q;
      return `<li><span>${n}</span><b class="${changed ? 'bump' : ''}">${q} ${u}</b></li>`;
    }).join('');
    $('[data-feast-total]').textContent = uah(total);
    $('[data-feast-per]').textContent = uah(total / g) + ' з людини';
    $('[data-feast-book]').textContent = `Забронювати на ${g} гостей`;
    $('[data-feast-book]').dataset.g = g;
  };
  guests.addEventListener('input', calcFeast);
  $('[data-mode]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('[data-mode] button').forEach((x) => { x.classList.toggle('is-active', x === b); x.setAttribute('aria-checked', String(x === b)); });
    k = +b.dataset.k; calcFeast();
  });
  $('[data-feast-book]').addEventListener('click', () => setPeople(+$('[data-feast-book]').dataset.g));
  calcFeast();

  /* Wine */
  const WINES = [
    ['red', 'Сапераві', 'Кахеті · 2021 · сухе', '#5b0f1e', 690, 'Насичене, з нотами чорниці та чорносливу.', 'До мцваді та каре ягняти'],
    ['red', 'Кіндзмараулі', 'Кахеті · 2022 · напівсолодке', '#7a1426', 740, 'Оксамитове, з вишнею і спеціями. Улюблене вино Сталіна — але ми не через це.', 'До сирної тарілки та десертів'],
    ['red', 'Мукузані', 'Кахеті · 2019 · сухе', '#4a0c18', 890, 'Витримане в дубі, шоколад, тютюн, смородина.', 'До люля-кебабу і курчати табака'],
    ['white', 'Цинандалі', 'Кахеті · 2022 · сухе', '#e8d58f', 620, 'Свіже, з персиком, айвою і білими квітами.', 'До пхалі та хінкалі з сиром'],
    ['white', 'Ркацителі', 'Імереті · 2023 · сухе', '#efe2a6', 560, 'Легке, мінеральне, з цитрусовою кислотністю.', 'До аджарулі — ідеальна пара'],
    ['amber', 'Ркацителі квеврі', 'Кахеті · 2020 · бурштинове', '#d48a2e', 980, 'Пів року на мезгі в глиняному квеврі: курага, мед, чай.', 'До баранячих хінкалі та гострої аджики'],
    ['amber', 'Кісі квеврі', 'Кахеті · 2021 · бурштинове', '#c47a24', 1150, 'Рідкісний сорт: апельсинова шкірка, волоський горіх.', 'До гозінакі та твердих сирів'],
    ['strong', 'Чача виноградна', 'Імереті · 50%', '#f1efe6', 95, 'Подвійна перегонка, м’яка, з ароматом винограду. Ціна за 50 мл.', 'Як фінал застілля — до хінкалі'],
  ];
  const wbox = $('[data-wines]');
  wbox.innerHTML = WINES.map(([t, n, sub, c, p, note, pair]) => `
    <button class="wcard reveal" data-t="${t}" aria-label="${n}: деталі">
      <div class="wcard__in">
        <div class="wcard__f">
          <span class="wcard__dot" style="background:${c}"></span>
          <h3>${n}</h3><small>${sub}</small>
          <div class="wcard__price"><span>${t === 'strong' ? '50 мл' : 'пляшка'}</span><b>${p} ₴</b></div>
        </div>
        <div class="wcard__b"><h4>${n}</h4><p>${note}</p><span>Пара: ${pair}</span></div>
      </div>
    </button>`).join('');
  $$('.wcard').forEach((el, i) => { el.style.transitionDelay = (i % 4) * 80 + 'ms'; revObs.observe(el); });
  wbox.addEventListener('click', (e) => { const c = e.target.closest('.wcard'); if (c) c.classList.toggle('is-flipped'); });
  $('[data-wine-filter]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('[data-wine-filter] button').forEach((x) => x.classList.toggle('is-active', x === b));
    $$('.wcard').forEach((c) => { c.classList.remove('is-flipped'); c.classList.toggle('is-hidden', b.dataset.f !== 'all' && c.dataset.t !== b.dataset.f); });
  });

  /* Toasts */
  const TOASTS = [
    ['За тих, хто сьогодні з нами за цим столом, і за тих, хто в наших серцях.', 'Перший тост — за зустріч'],
    ['Хай у вашому домі завжди буде стільки гостей, скільки зірок над Казбеком.', 'Тост за дім'],
    ['Вино — як дружба: чим старше, тим цінніше. Вип’ємо за старих друзів!', 'Тост за друзів'],
    ['За батьків, які навчили нас накривати стіл ширше, ніж дозволяє кишеня.', 'Тост за батьків'],
    ['Щоб ми збиралися не лише на свята, а й тоді, коли просто скучили.', 'Останній тост — алаверди'],
  ];
  const track = $('[data-toast-track]');
  track.innerHTML = TOASTS.map(([q, c], i) => `<div class="toast${i ? '' : ' is-active'}"><blockquote>${q}</blockquote><cite>— ${c}</cite></div>`).join('');
  let ti = 0, tTimer;
  const showToast = (n) => {
    ti = (n + TOASTS.length) % TOASTS.length;
    $$('.toast', track).forEach((t, i) => t.classList.toggle('is-active', i === ti));
    $('[data-toast-count]').textContent = `${ti + 1} / ${TOASTS.length}`;
    clearInterval(tTimer); tTimer = setInterval(() => showToast(ti + 1), 6500);
  };
  $('[data-toast-prev]').addEventListener('click', () => showToast(ti - 1));
  $('[data-toast-next]').addEventListener('click', () => showToast(ti + 1));
  showToast(0);

  /* Reservation */
  const form = $('[data-reserve]'), dateIn = $('[data-date]'), people = $('[data-people]'), timesBox = $('[data-times]');
  const d = new Date(); const pad = (n) => String(n).padStart(2, '0');
  const iso = (x) => `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`;
  dateIn.min = iso(d); dateIn.value = iso(d);
  const TIMES = ['12:00', '13:30', '15:00', '17:00', '18:30', '19:00', '20:00', '21:30'];
  let time = '';
  const renderTimes = () => {
    const seed = dateIn.value.split('-').reduce((a, b) => a + +b, 0);
    const today = dateIn.value === iso(new Date());
    timesBox.innerHTML = TIMES.map((t, i) => {
      const busy = (seed + i) % 4 === 0 || (today && +t.slice(0, 2) <= new Date().getHours());
      return `<button type="button" ${busy ? 'disabled aria-label="' + t + ' зайнято"' : ''} class="${t === time && !busy ? 'is-active' : ''}">${t}</button>`;
    }).join('');
    if (!$('.is-active', timesBox)) time = '';
  };
  dateIn.addEventListener('change', renderTimes);
  timesBox.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    time = b.textContent; $$('button', timesBox).forEach((x) => x.classList.toggle('is-active', x === b));
  });
  renderTimes();
  let ppl = 2;
  function setPeople(n) { ppl = Math.min(30, Math.max(1, n)); people.textContent = ppl; }
  $$('[data-step]').forEach((b) => b.addEventListener('click', () => setPeople(ppl + +b.dataset.step)));

  const modal = $('[data-modal]');
  function closeModal() { modal.hidden = true; }
  $('[data-modal-close]').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim(), phone = form.phone.value.trim();
    form.name.classList.toggle('is-bad', !name);
    form.phone.classList.toggle('is-bad', phone.replace(/\D/g, '').length < 9);
    const ok = name && phone.replace(/\D/g, '').length >= 9 && time && dateIn.value;
    $('[data-error]').hidden = !!ok;
    if (!ok) return;
    const hall = form.hall.value;
    const nice = new Date(dateIn.value + 'T12:00').toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' });
    $('[data-modal-text]').textContent = `${name}, ми чекаємо вас ${nice} о ${time}. Стіл на ${ppl} ${ppl === 1 ? 'гостя' : 'гостей'}, зала «${hall}». Це демо-сайт, тож бронь не надсилається.`;
    modal.hidden = false; $('[data-modal-close]').focus();
    form.reset(); dateIn.value = iso(new Date()); time = ''; renderTimes(); setPeople(2);
  });
})();
