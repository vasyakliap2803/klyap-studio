/* Pink Pepper — interactions */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const uah = n => Math.round(n).toLocaleString('uk-UA') + ' ₴';

  /* header + menu */
  const header = $('#header');
  const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 30);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = $('#burger'), nav = $('#nav');
  const setMenu = o => { nav.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('a', nav).forEach(a => a.classList.toggle('is-active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* reveal */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const sib = $$(':scope > .reveal', e.target.parentElement);
    e.target.style.transitionDelay = `${Math.max(sib.indexOf(e.target), 0) * 100}ms`;
    e.target.classList.add('is-in'); io.unobserve(e.target);
  }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* price tabs */
  const prices = [
    { img: 'img/mani.jpg', alt: 'Майстриня робить манікюр під лампою', items: [
      ['Манікюр без покриття', 'апаратний або комбінований · 45 хв', 450], ['Манікюр + гель-лак', 'з вирівнюванням · 1 год 40 хв', 850],
      ['Нарощування', 'гель, довжина до 2 · 2 год 30 хв', 1300], ['Френч або градієнт', 'до будь-якого покриття', 200],
      ['Дизайн', 'стемпінг, втирка, малюнок · за ніготь', 40], ['Чоловічий манікюр', 'з матовим захистом · 50 хв', 500]] },
    { img: 'img/lilac.jpg', alt: 'Лавандовий манікюр', items: [
      ['Педикюр класичний', 'стопи + пальці · 1 год', 700], ['Педикюр + гель-лак', '1 год 30 хв', 950],
      ['SPA-педикюр', 'пілінг, маска, парафін · 1 год 40 хв', 1200], ['Обробка тріщин', 'з лікувальною пастою', 300]] },
    { img: 'img/brushes.jpg', alt: 'Пензлі для макіяжу', items: [
      ['Архітектура брів', 'корекція + фарбування · 50 хв', 500], ['Ламінування брів', 'з доглядом і корекцією', 750],
      ['Ламінування вій', 'ботокс у подарунок · 1 год', 800], ['Фарбування вій', '20 хв', 250], ['Макіяж', 'денний або вечірній · 1 год', 1100]] },
    { img: 'img/facial.jpg', alt: 'Догляд за обличчям з маскою', items: [
      ['Чистка обличчя', 'комбінована · 1 год 20 хв', 1200], ['Пілінг', 'мигдальний або PRX-T33', 950],
      ['Доглядова процедура', 'зволоження + масаж · 1 год', 1000], ['Карбоновий пілінг', '40 хв', 1400]] }
  ];
  const list = $('#priceList'), pImg = $('#priceImg');
  const showTab = i => {
    const t = prices[i];
    list.innerHTML = t.items.map((it, k) => `<li style="animation-delay:${k * 50}ms"><div><h3>${it[0]}</h3><small>${it[1]}</small></div><i></i><b>${uah(it[2])}</b></li>`).join('');
    pImg.style.opacity = 0;
    setTimeout(() => { pImg.src = t.img; pImg.alt = t.alt; pImg.style.opacity = 1; }, 250);
  };
  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#tabs button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', x === b); });
    showTab(+b.dataset.tab);
  });
  showTab(0);

  /* nail try-on */
  const shades = [['Пудровий нюд', '#e8b4a8'], ['Молочний', '#f4ece4'], ['Лаванда', '#b8a4d4'], ['Шавлія', '#9fb79a'],
    ['Pepper red', '#d1283d'], ['Вишня', '#7a1630'], ['Мокко', '#7b5446'], ['Чорний оксамит', '#1d1418']];
  let shade = 0, shape = 'almond';
  const fingers = [[60, 130, 230], [140, 70, 290], [220, 85, 275], [300, 150, 210]]; // x, top, height
  const nailPath = (x, y, w, h, s) => {
    const m = x + w / 2;
    if (s === 'almond') return `M${x} ${y + h}V${y + 24}C${x} ${y + 6} ${m - 8} ${y - 12} ${m} ${y - 14}C${m + 8} ${y - 12} ${x + w} ${y + 6} ${x + w} ${y + 24}V${y + h}Q${m} ${y + h + 8} ${x} ${y + h}Z`;
    if (s === 'oval') return `M${x} ${y + h}V${y + 18}C${x} ${y - 4} ${x + w} ${y - 4} ${x + w} ${y + 18}V${y + h}Q${m} ${y + h + 8} ${x} ${y + h}Z`;
    return `M${x} ${y + h}V${y + 4}Q${x} ${y - 2} ${x + 6} ${y - 2}H${x + w - 6}Q${x + w} ${y - 2} ${x + w} ${y + 4}V${y + h}Q${m} ${y + h + 8} ${x} ${y + h}Z`;
  };
  const drawHand = () => {
    const c = shades[shade][1], fr = $('#french').checked;
    $('#fingers').innerHTML = fingers.map(([x, t, h], i) => {
      const nx = x + 9, ny = t + 14, nw = 42, nh = 60, p = nailPath(nx, ny, nw, nh, shape);
      return `<rect x="${x}" y="${t}" width="60" height="${h + 40}" rx="30" fill="url(#skin)"/>
        <clipPath id="tip${i}"><rect x="${nx - 2}" y="${ny - 20}" width="${nw + 4}" height="30"/></clipPath>
        <path class="nail" d="${p}" fill="${fr ? '#f6e9e2' : c}"/>
        ${fr ? `<path d="${p}" fill="#fff" clip-path="url(#tip${i})"/>` : ''}
        <path d="${p}" fill="url(#gloss)" opacity=".7"/>`;
    }).join('') + '<rect x="40" y="300" width="340" height="80" rx="40" fill="url(#skin)"/>';
    $('#shadeName').textContent = fr ? `Френч на ${shades[shade][0].toLowerCase()}` : shades[shade][0];
    $('#bookPick').textContent = `Колір: ${shades[shade][0]}${fr ? ' + френч' : ''} · ${$(`#shapes [data-shape=${shape}]`).textContent}`;
  };
  $('#swatches').innerHTML = shades.map((s, i) => `<button role="radio" aria-checked="${i === 0}" aria-label="${s[0]}" title="${s[0]}" style="--c:${s[1]}" class="${i === 0 ? 'is-on' : ''}" data-i="${i}"></button>`).join('');
  $('#swatches').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    shade = +b.dataset.i;
    $$('#swatches button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    drawHand();
  });
  $('#shapes').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    shape = b.dataset.shape;
    $$('#shapes button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    drawHand();
  });
  $('#french').addEventListener('change', drawHand);
  drawHand();

  /* visit builder */
  const opts = [['Манікюр + гель-лак', 100, 850], ['Педикюр + гель-лак', 90, 950], ['Френч', 20, 200], ['Дизайн 2 нігтів', 15, 80],
    ['Архітектура брів', 50, 500], ['Ламінування вій', 60, 800], ['SPA-догляд для рук', 20, 250], ['Парафінотерапія', 15, 200]];
  $('#combo').innerHTML = opts.map((o, i) => `<label class="opt"><input type="checkbox" value="${i}"><i></i><span><b>${o[0]}</b><small>${o[1]} хв</small></span><em>${uah(o[2])}</em></label>`).join('');
  const hm = m => (m >= 60 ? `${Math.floor(m / 60)} год ` : '') + (m % 60 ? `${m % 60} хв` : '');
  const bill = () => {
    const sel = $$('#combo input:checked').map(i => opts[i.value]);
    $('#billList').innerHTML = sel.length ? sel.map(o => `<li><span>${o[0]}</span><span>${uah(o[2])}</span></li>`).join('') : '<li class="empty">Нічого не обрано</li>';
    const sum = sel.reduce((a, o) => a + o[2], 0), min = sel.reduce((a, o) => a + o[1], 0);
    const disc = sel.length >= 2 ? sum * 0.1 : 0;
    $('#billTime').textContent = min ? hm(min) : '0 хв';
    $('#billDiscRow').hidden = !disc; $('#billDisc').textContent = '−' + uah(disc);
    $('#billTotal').textContent = uah(sum - disc);
  };
  $('#combo').addEventListener('change', bill);
  $$('#combo input').slice(0, 1).forEach(i => { i.checked = true; }); bill();

  /* lightbox */
  const lb = $('#lightbox'), lbImg = $('#lbImg');
  let lastFocus;
  $$('.work').forEach(w => w.addEventListener('click', () => {
    lastFocus = w; lbImg.src = w.dataset.full; lbImg.alt = $('img', w).alt; lb.hidden = false; $('#lbClose').focus();
  }));
  const closeLb = () => { lb.hidden = true; lastFocus && lastFocus.focus(); };
  $('#lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* reviews slider */
  const track = $('#revTrack');
  const slide = d => { const card = $('.review', track); track.scrollBy({ left: d * (card.offsetWidth + 20), behavior: reduce ? 'auto' : 'smooth' }); };
  $('#prev').addEventListener('click', () => slide(-1));
  $('#next').addEventListener('click', () => slide(1));
  track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') slide(1); if (e.key === 'ArrowLeft') slide(-1); });

  /* booking */
  const wd = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const today = new Date();
  const days = Array.from({ length: 7 }, (_, i) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + i));
  let dIdx = 0, slot = null;
  $('#dates').innerHTML = days.map((d, i) => `<button type="button" role="radio" data-i="${i}" class="${i ? '' : 'is-on'}" aria-checked="${!i}">${i ? wd[d.getDay()] : 'Сьогодні'}<b>${d.getDate()}</b></button>`).join('');
  const times = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00', '19:30'];
  const renderSlots = () => {
    slot = null;
    $('#slots').innerHTML = times.map((t, i) => {
      const busy = (i * 7 + dIdx * 3) % 5 === 0 || (dIdx === 0 && +t.slice(0, 2) <= today.getHours());
      return `<button type="button" role="radio" aria-checked="false" ${busy ? 'disabled' : ''}>${t}</button>`;
    }).join('');
  };
  $('#dates').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    dIdx = +b.dataset.i;
    $$('#dates button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    renderSlots();
  });
  $('#slots').addEventListener('click', e => {
    const b = e.target.closest('button:not(:disabled)'); if (!b) return;
    slot = b.textContent;
    $$('#slots button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
  });
  renderSlots();
  const form = $('#bookForm'), msg = $('#bookMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const okN = form.name.value.trim().length > 1, okP = form.phone.value.replace(/\D/g, '').length >= 10;
    form.name.classList.toggle('is-err', !okN); form.phone.classList.toggle('is-err', !okP);
    if (!slot) { msg.textContent = 'Оберіть, будь ласка, вільний час.'; return; }
    if (!okN || !okP) { msg.textContent = 'Перевірте імʼя та номер телефону.'; return; }
    const d = days[dIdx];
    msg.textContent = `Чекаємо вас ${d.toLocaleDateString('uk-UA', { day: 'numeric', month: 'long' })} о ${slot}! (Демо-сайт: запис не надсилається.)`;
    form.reset(); renderSlots();
  });
})();
