/* Хмільний Борсук — інтерактив */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const uah = (n) => Math.round(n).toLocaleString('uk-UA') + ' ₴';

  const toastEl = $('[data-toast]'); let tt;
  const toast = (m) => { toastEl.textContent = m; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), 2400); };

  /* age gate */
  const gate = $('[data-gate]');
  let passed = false;
  try { passed = sessionStorage.getItem('borsuk18') === '1'; } catch (e) { /* storage blocked */ }
  const openSite = () => {
    gate.classList.add('is-gone'); document.body.classList.remove('locked');
    setTimeout(() => $('.glass--hero').classList.add('is-full'), 400);
  };
  if (passed) { gate.style.transition = 'none'; openSite(); } else $('[data-gate-yes]').focus();
  $('[data-gate-yes]').addEventListener('click', () => { try { sessionStorage.setItem('borsuk18', '1'); } catch (e) { /* ignore */ } openSite(); });
  $('[data-gate-no]').addEventListener('click', () => { $('[data-gate-msg]').hidden = false; });

  /* header: solid + hide on scroll down */
  const hd = $('[data-hd]'); let lastY = 0;
  const proc = $('[data-process]'), line = $('[data-line]'), steps = $$('.steps li');
  const onScroll = () => {
    const y = scrollY;
    hd.classList.toggle('is-solid', y > 40);
    hd.classList.toggle('is-hidden', y > 400 && y > lastY && !document.body.classList.contains('menu-open'));
    lastY = y;
    const r = proc.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * .75 - r.top) / (r.height * .6)));
    line.style.width = p * 100 + '%';
    steps.forEach((s, i) => s.classList.toggle('on', p >= i / steps.length + .02));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('.burger');
  const setMenu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', String(o)); };
  burger.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
  $$('.nav a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* reveal */
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: .15 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + 'ms'; io.observe(el); });

  /* beers */
  const B = [
    ['lager', 'Борсук Лагер', 'Чеський пілс', 4.8, 28, '#f3c13a', 75, 'Прозорий, хрусткий, з трав\'янистим хмелем Saaz. Пиво на кожен день.'],
    ['lager', 'Підзамче', 'Віденський лагер', 5.2, 22, '#d9892b', 80, 'Карамельний солод, горіхи й скоринка хліба. М\'який і бурштиновий.'],
    ['ipa', 'Нора', 'West Coast IPA', 6.5, 65, '#e8a72c', 95, 'Сосна, грейпфрут і сувора гіркота — для тих, хто любить «хмільно».'],
    ['ipa', 'Туманна Нора', 'NEIPA', 6.8, 30, '#f2c46a', 105, 'Каламутне як ранок у горах: манго, маракуя, соковитість без гіркоти.'],
    ['ipa', 'Подвійна Смуга', 'Double IPA', 8.2, 75, '#d8952a', 120, 'Подвійна порція Citra і Mosaic. Тропіки, смола і тепло алкоголю.'],
    ['dark', 'Нічний Борсук', 'Імперський стаут', 10.5, 60, '#1f120c', 140, 'Кава, гірка шоколадка, чорнослив. Витримка 3 місяці в бочках з-під бурбону.'],
    ['dark', 'Кротовина', 'Балтійський портер', 7.5, 35, '#3a1f12', 105, 'Оксамитовий, з нотами какао, вишні та лакриці.'],
    ['sour', 'Кисла Мармиза', 'Гозе з малиною', 4.5, 8, '#d94a5a', 110, 'Кисло-солоне, з малиною та коріандром. Як компот, але дорослий.'],
    ['sour', 'Обліпиха', 'Fruited sour', 5.0, 10, '#f08a24', 110, 'Карпатська обліпиха, ваніль, вершкова кислинка.'],
  ];
  const IBU_MAX = 80, ABV_MAX = 12;
  const box = $('[data-beers]');
  box.innerHTML = B.map(([t, n, st, abv, ibu, c, p, d], i) => `
    <article class="beer" data-t="${t}" style="--c:${c};animation-delay:${(i % 3) * 80}ms">
      <div class="glass" style="--c:${c}"><i class="glass__beer"></i><i class="glass__foam"></i><b></b><b></b><b></b></div>
      <span class="beer__style">${st}</span>
      <h3>${n}</h3>
      <div class="meters">
        <div class="meter"><span>ABV</span><i style="--v:${abv / ABV_MAX * 100}%"></i><b>${abv}%</b></div>
        <div class="meter"><span>IBU</span><i style="--v:${Math.min(ibu, IBU_MAX) / IBU_MAX * 100}%"></i><b>${ibu}</b></div>
      </div>
      <p>${d}</p>
      <div class="beer__foot"><span class="beer__price">${p} ₴ <small>/ 0,5 л</small></span>
      <button class="addf" data-addf="${i}" aria-label="Додати ${n} у дегустаційний сет">+ у сет</button></div>
    </article>`).join('');
  const bio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); bio.unobserve(e.target); } }), { threshold: .3 });
  $$('.beer', box).forEach((b) => bio.observe(b));
  $('[data-flt]').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('[data-flt] button').forEach((x) => x.classList.toggle('is-on', x === b));
    $$('.beer', box).forEach((c) => {
      const show = b.dataset.f === 'all' || c.dataset.t === b.dataset.f;
      c.classList.toggle('is-hidden', !show);
      if (show) { c.style.animation = 'none'; void c.offsetWidth; c.style.animation = ''; c.classList.add('is-in'); }
    });
  });

  /* flight */
  const flight = [null, null, null, null];
  const FLIGHT_PRICE = 260;
  const tray = $('[data-tray]');
  $('[data-mini]').innerHTML = B.map(([, n, , , , c], i) => `<button data-mi="${i}" style="--c:${c}"><i></i>${n}</button>`).join('');
  const renderFlight = () => {
    tray.innerHTML = flight.map((i, k) => {
      const b = i === null ? null : B[i];
      return `<div class="slot ${b ? 'is-full' : ''}"><div class="glass" style="--c:${b ? b[5] : 'transparent'}"><i class="glass__beer"></i><i class="glass__foam"></i></div>
        <span>${b ? b[1] : 'порожньо'}</span>${b ? `<button data-rm="${k}" aria-label="Прибрати ${b[1]}">прибрати</button>` : '<button disabled style="visibility:hidden">—</button>'}</div>`;
    }).join('');
    const n = flight.filter((x) => x !== null).length;
    $('[data-flight-info]').textContent = n === 4 ? 'Сет зібрано — 4 × 150 мл' : `Обрано ${n} з 4`;
    $('[data-flight-price]').textContent = n ? uah(n === 4 ? FLIGHT_PRICE : n * 70) : '0 ₴';
    $$('[data-addf]').forEach((btn) => { const on = flight.includes(+btn.dataset.addf); btn.classList.toggle('in', on); btn.textContent = on ? '✓ у сеті' : '+ у сет'; });
  };
  const addFlight = (i) => {
    if (flight.includes(i)) { flight[flight.indexOf(i)] = null; renderFlight(); toast(`${B[i][1]} прибрано з сету`); return; }
    const free = flight.indexOf(null);
    if (free < 0) { toast('Дошка повна — приберіть один келих'); return; }
    flight[free] = i;
    // render empty glass first, then fill for animation
    renderFlight();
    const slot = tray.children[free]; slot.classList.remove('is-full'); requestAnimationFrame(() => requestAnimationFrame(() => slot.classList.add('is-full')));
    toast(`${B[i][1]} — у сеті (${flight.filter((x) => x !== null).length}/4)`);
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-addf]'); if (b) addFlight(+b.dataset.addf); });
  $('[data-mini]').addEventListener('click', (e) => { const b = e.target.closest('[data-mi]'); if (b) addFlight(+b.dataset.mi); });
  tray.addEventListener('click', (e) => { const b = e.target.closest('[data-rm]'); if (b) { flight[+b.dataset.rm] = null; renderFlight(); } });
  $('[data-flight-clear]').addEventListener('click', () => { flight.fill(null); renderFlight(); });
  renderFlight();

  /* modal */
  const modal = $('[data-modal]');
  const showModal = (t, p) => { $('[data-mt]').textContent = t; $('[data-mp]').textContent = p; modal.hidden = false; $('[data-mclose]').focus(); };
  const hide = () => { modal.hidden = true; };
  $('[data-mclose]').addEventListener('click', hide);
  modal.addEventListener('click', (e) => { if (e.target === modal) hide(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { hide(); setMenu(false); } });
  $('[data-flight-go]').addEventListener('click', () => {
    const picked = flight.filter((x) => x !== null);
    if (picked.length < 4) { toast(`Додайте ще ${4 - picked.length} — сет з чотирьох келихів`); return; }
    showModal('Будьмо!', `Ваш сет: ${picked.map((i) => B[i][1]).join(', ')}. Покажіть цей екран бармену — і дошка буде на столі за 3 хвилини. Це демо-сайт.`);
  });

  /* taps board */
  const TAPS = [[0, 82], [2, 46], [3, 18], [5, 64], [7, 31], [1, 90], [4, 9], [8, 55]];
  const tapsEl = $('[data-taps]');
  const renderTaps = () => {
    tapsEl.innerHTML = TAPS.map(([i, lvl], k) => {
      const b = B[i];
      return `<li style="--c:${b[5]}"><span>${String(k + 1).padStart(2, '0')}</span><span>${b[1]} · ${b[2]}</span><em>${Math.round(b[6] * .66)}/${b[6]} ₴</em>
        <small>${b[3]}% · <span class="keg"><i style="width:${lvl}%;--c:${lvl < 20 ? '#e0533d' : b[5] === '#1f120c' ? '#8a5a3c' : b[5]}"></i></span>${lvl < 20 ? 'закінчується!' : 'кег ' + lvl + '%'}</small></li>`;
    }).join('');
  };
  renderTaps();
  let mins = 0;
  setInterval(() => {
    TAPS.forEach((t) => { t[1] = Math.max(3, t[1] - Math.random() * 2.2); t[1] = Math.round(t[1]); });
    mins++; renderTaps(); $('[data-updated]').textContent = `оновлено ${mins} хв тому`;
  }, 6000);
  const openEl = $('[data-open]');
  const d = new Date(), h = d.getHours() + d.getMinutes() / 60, wk = d.getDay();
  const weekend = wk === 5 || wk === 6 || wk === 0;
  const isOpen = weekend ? (h >= 13 || h < 2) : (h >= 16);
  openEl.textContent = isOpen ? 'Зараз відчинено' : `Відчинимо о ${weekend ? '13:00' : '16:00'}`;
  openEl.style.setProperty('--c', isOpen ? '#2f8a3c' : '#c0392b');

  /* tour booking */
  const tf = $('[data-tour]'), slotsEl = $('[data-tslots]');
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (x) => `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`;
  const tm = new Date(); tm.setDate(tm.getDate() + 1);
  tf.date.min = iso(tm); tf.date.value = iso(tm);
  const TS = ['12:00', '14:00', '16:00', '18:00'];
  let ts = '', pp = 2; const PER = 450;
  const renderSlots = () => {
    const seed = tf.date.value.split('-').reduce((a, b) => a + +b, 0);
    slotsEl.innerHTML = TS.map((t, i) => { const full = (seed + i) % 5 === 0; return `<button type="button" ${full ? 'disabled' : ''} class="${t === ts && !full ? 'is-on' : ''}">${t}</button>`; }).join('');
    if (!$('.is-on', slotsEl)) ts = '';
  };
  tf.date.addEventListener('change', renderSlots); renderSlots();
  slotsEl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; ts = b.textContent; $$('button', slotsEl).forEach((x) => x.classList.toggle('is-on', x === b)); });
  const updSum = () => { $('[data-pp]').textContent = pp; $('[data-tour-sum]').textContent = uah(pp * PER); };
  $$('[data-p]').forEach((b) => b.addEventListener('click', () => { pp = Math.max(1, Math.min(12, pp + +b.dataset.p)); updSum(); }));
  updSum();
  tf.addEventListener('submit', (e) => {
    e.preventDefault();
    const nm = tf.name.value.trim(), ph = tf.phone.value.replace(/\D/g, '');
    tf.name.classList.toggle('bad', !nm); tf.phone.classList.toggle('bad', ph.length < 9);
    const ok = nm && ph.length >= 9 && ts;
    $('[data-err]').hidden = !!ok; if (!ok) return;
    const day = new Date(tf.date.value + 'T12:00').toLocaleDateString('uk-UA', { weekday: 'long', day: 'numeric', month: 'long' });
    showModal('Чекаємо!', `${nm}, екскурсія на ${pp} ${pp === 1 ? 'особу' : pp < 5 ? 'особи' : 'осіб'}: ${day}, ${ts}. До сплати ${uah(pp * PER)} на місці. Це демо, бронь не надсилається.`);
    tf.reset(); tf.date.value = iso(tm); ts = ''; pp = 2; renderSlots(); updSum();
  });

  /* events: next few dates */
  const EV = [
    [4, 'Квіз «Хміль і мозок»', 'Команди до 6 осіб, переможцям — кег лагеру.', 'Записатися'],
    [5, 'Live: блюз на танках', 'Гурт «Сірий Кабан» грає просто серед ферментерів.', 'Вхід вільний'],
    [6, 'Реліз: Нічний Борсук 2026', 'Перший кег бочкового стауту і сирна дегустація.', 'Квиток 350 ₴'],
    [3, 'Майстер-клас «Звари сам»', 'Варимо 20 літрів разом з пивоваром. Через місяць — ваше пиво в пляшках.', 'Квиток 1 200 ₴'],
  ];
  const MON = ['січ', 'лют', 'бер', 'кві', 'тра', 'чер', 'лип', 'сер', 'вер', 'жов', 'лис', 'гру'];
  const DW = ['нд', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
  const evDates = []; const base = new Date();
  EV.forEach(([dow], k) => { const x = new Date(base); x.setDate(x.getDate() + 1 + k * 3); while (x.getDay() !== dow) x.setDate(x.getDate() + 1); evDates.push(x); });
  const order = EV.map((e, k) => [e, evDates[k]]).sort((a, b) => a[1] - b[1]);
  $('[data-events]').innerHTML = order.map(([[, t, p, cta], x]) => `
    <li class="reveal"><div class="ev__d">${x.getDate()}<small>${MON[x.getMonth()]} · ${DW[x.getDay()]} · 19:00</small></div>
    <div><h3>${t}</h3><p>${p}</p></div><button class="ev__go" data-ev="${t}">${cta}</button></li>`).join('');
  $$('[data-events] .reveal').forEach((el) => io.observe(el));
  $('[data-events]').addEventListener('click', (e) => { const b = e.target.closest('[data-ev]'); if (b) toast(`«${b.dataset.ev}» — додано до ваших подій (демо)`); });
})();
