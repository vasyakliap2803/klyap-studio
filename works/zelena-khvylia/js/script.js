/* Зелена хвиля — interactions */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const num = n => Math.round(n).toLocaleString('uk-UA');
  const goTo = sel => $(sel).scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });

  /* header, burger */
  const header = $('#header'), burger = $('#burger'), nav = $('#nav');
  const setNav = o => { nav.classList.toggle('is-open', o); burger.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', o); };
  burger.addEventListener('click', () => setNav(!nav.classList.contains('is-open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setNav(false)));

  /* traffic light */
  const tl = $('#tl');
  let ph = 0;
  const cycle = () => { tl.className = `tl s${ph}`; const d = [1600, 700, 2200][ph]; ph = (ph + 1) % 3; if (!reduce) setTimeout(cycle, d); };
  if (reduce) tl.className = 'tl s2'; else cycle();

  /* road progress */
  const road = $('#road-track'), car = $('#roadCar'), fill = $('#roadFill'), steps = $$('.road__steps li');
  let tick = false;
  const onScroll = () => {
    header.classList.toggle('is-scrolled', scrollY > 10);
    const r = road.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, (innerHeight * .85 - r.top) / (innerHeight * .6)));
    car.style.left = `${p * 100}%`;
    fill.style.width = `${p * 100}%`;
    steps.forEach((s, i) => s.classList.toggle('on', p >= i / (steps.length - 1) - .02));
    tick = false;
  };
  addEventListener('scroll', () => { if (!tick) { requestAnimationFrame(onScroll); tick = true; } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* reveal */
  const revObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); revObs.unobserve(e.target); } }), { threshold: .12 });
  $$('.reveal').forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 90}ms`; revObs.observe(el); });

  /* categories */
  const cats = [
    { t: 'Категорія B: легкові авто', d: 'Найпопулярніший курс. Навчаємо на механіці або автоматі, на тих самих моделях, що й у сервісних центрах МВС.', img: 'polo', f: [['2,5–3 міс.', 'тривалість'], ['від 14 900 ₴', 'вартість'], ['20–40', 'практичних занять'], ['з 16 років', 'вік для навчання']] },
    { t: 'Категорія A: мотоцикли', d: 'Закритий автодром, захисна екіпіровка входить у вартість. Ідеально для сезону з квітня по жовтень.', img: 'moto', f: [['1,5 міс.', 'тривалість'], ['від 11 500 ₴', 'вартість'], ['16', 'практичних занять'], ['з 16 років', 'вік для навчання']] },
    { t: 'Категорія C: вантажні', d: 'Для професійних водіїв та роботи в логістиці. Практика на вантажівці з причепом і реальних маршрутах.', img: 'truck', f: [['3,5 міс.', 'тривалість'], ['від 24 000 ₴', 'вартість'], ['40', 'практичних занять'], ['з 18 років', 'вік для навчання']] },
    { t: 'Заняття для тих, хто має права', d: 'Відновити навички після перерви, навчитися паркуватися чи вперше виїхати на трасу. На вашому або нашому авто.', img: 'tesla', f: [['від 1 заняття', 'тривалість'], ['550 ₴', 'за 90 хвилин'], ['ваше авто', 'або наше'], ['будь-коли', 'гнучкий графік']] }
  ];
  const panel = $('#catPanel'), tabs = $('#catTabs');
  const showCat = i => {
    const c = cats[i];
    panel.innerHTML = `<div class="cp__img"><img src="img/${c.img}.jpg" alt=""></div><div class="cp__b"><h3>${c.t}</h3><p>${c.d}</p><div class="cp__facts">${c.f.map(x => `<div><b>${x[0]}</b>${x[1]}</div>`).join('')}</div><a href="#signup" class="btn btn--green">Записатися</a></div>`;
    $$('button', tabs).forEach((b, j) => { b.classList.toggle('is-on', j === i); b.setAttribute('aria-selected', j === i); });
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) showCat(+b.dataset.i); });
  showCat(0);

  /* gear toggle */
  const gear = $('.gear'), pill = $('.gear__pill');
  const placePill = () => { const on = $('.gear button.is-on'); pill.style.setProperty('--w', `${on.offsetWidth}px`); pill.style.setProperty('--x', `${on.offsetLeft - 5}px`); };
  gear.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.classList.contains('is-on')) return;
    $$('.gear button').forEach(x => x.classList.toggle('is-on', x === b));
    placePill();
    $$('.plan').forEach(p => {
      const el = $('.plan__price b', p);
      el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick');
      setTimeout(() => el.textContent = num(+p.dataset[b.dataset.g]), 160);
    });
    $('#extraLesson').textContent = b.dataset.g === 'at' ? '600 ₴' : '550 ₴';
  });
  addEventListener('resize', placePill);
  document.fonts?.ready.then(placePill); placePill();
  $$('[data-plan]').forEach(a => a.addEventListener('click', () => { $('#fPlan').value = a.dataset.plan; }));

  /* quiz */
  const Q = [
    { q: 'Яка максимальна дозволена швидкість легкового авто в населеному пункті, якщо знаки не встановлюють інше?', a: ['40 км/год', '50 км/год', '60 км/год', '70 км/год'], c: 1, e: 'З 2018 року в населених пунктах України діє обмеження 50 км/год.' },
    { q: 'Що означає миготливий зелений сигнал світлофора?', a: ['Рух дозволено, але незабаром увімкнеться сигнал, що забороняє рух', 'Світлофор несправний', 'Рух дозволено лише прямо', 'Потрібно зупинитися'], c: 0, e: 'Миготливий зелений дозволяє рух і попереджає, що час його дії закінчується.' },
    { q: 'З якого вмісту алкоголю в крові водія вважають у стані сп’яніння?', a: ['Понад 0 проміле', 'Понад 0,2 проміле', 'Понад 0,5 проміле', 'Понад 0,8 проміле'], c: 1, e: 'В Україні допустимий поріг 0,2 проміле. Але найкраще правило: випив, не сідай за кермо.' },
    { q: 'На якій відстані перед залізничним переїздом заборонено обгін?', a: ['50 м', '100 м', '150 м', 'Обгін дозволено'], c: 1, e: 'Обгін заборонено на залізничних переїздах і ближче ніж за 100 м перед ними.' },
    { q: 'Хто має бути пристебнутий ременями безпеки під час руху?', a: ['Лише водій', 'Водій і пасажир спереду', 'Водій і всі пасажири на місцях з ременями', 'Ніхто в місті'], c: 2, e: 'Пристебнутися зобов’язані водій і всі пасажири, якщо місця обладнані ременями.' }
  ];
  const qText = $('#qText'), qAns = $('#qAns'), qEx = $('#qEx'), qNext = $('#qNext'), qNum = $('#qNum'), qDots = $('#qDots'), box = $('#quizBox');
  let qi = 0, score = 0, res = [];
  const dots = () => { qDots.innerHTML = Q.map((_, i) => `<i class="${res[i] === true ? 'ok' : res[i] === false ? 'bad' : i === qi ? 'cur' : ''}"></i>`).join(''); };
  const showQ = () => {
    const x = Q[qi];
    qNum.textContent = `Питання ${qi + 1} з ${Q.length}`;
    qText.textContent = x.q; qText.style.animation = 'none'; void qText.offsetWidth; qText.style.animation = '';
    qAns.innerHTML = x.a.map((a, i) => `<button data-i="${i}">${a}</button>`).join('');
    qEx.textContent = ''; qNext.hidden = true; dots();
  };
  qAns.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const x = Q[qi], ok = +b.dataset.i === x.c;
    $$('button', qAns).forEach((btn, i) => { btn.disabled = true; if (i === x.c) btn.classList.add('ok'); });
    if (!ok) b.classList.add('bad');
    res[qi] = ok; if (ok) score++;
    qEx.textContent = (ok ? 'Правильно! ' : 'Не зовсім. ') + x.e;
    qNext.hidden = false; qNext.textContent = qi === Q.length - 1 ? 'Результат' : 'Далі';
    dots(); qNext.focus();
  });
  let perfect = false;
  qNext.addEventListener('click', () => {
    if (qi < Q.length - 1) { qi++; showQ(); return; }
    perfect = score === Q.length;
    if (perfect) $('#promoNote').hidden = false;
    const msg = perfect ? 'Ідеально! Знижка 10% вже додана до форми запису.' : score >= 3 ? 'Непогано! Курс теорії доведе знання до 20 з 20.' : 'Нічого страшного, саме для цього існує автошкола.';
    [...box.children].forEach(c => c.hidden = true);
    const r = document.createElement('div');
    r.className = 'quiz__res';
    r.innerHTML = `<b>${score}/${Q.length}</b><p>${msg}</p><div class="btns"><a href="#signup" class="btn btn--green">Записатися</a><button class="btn btn--line">Ще раз</button></div>`;
    box.append(r);
    $('button', r).addEventListener('click', () => {
      r.remove(); [...box.children].forEach(c => c.hidden = false);
      qi = 0; score = 0; res = []; showQ();
    });
  });
  showQ();

  /* instructors → form */
  $$('[data-ins]').forEach(b => b.addEventListener('click', () => {
    $$('[data-ins]').forEach(x => x.classList.remove('is-picked'));
    b.classList.add('is-picked');
    $('#fIns').value = b.dataset.ins;
    goTo('#signup');
  }));

  /* groups */
  const mon = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
  const base = new Date(); base.setDate(base.getDate() + ((8 - base.getDay()) % 7 || 7));
  const groups = [['Оболонь', 'вечірня · Пн, Ср', 18, 3], ['Позняки', 'ранкова · Вт, Чт', 18, 9], ['Святошин', 'вихідного дня · Сб', 16, 2], ['Онлайн', 'теорія у своєму темпі', 40, 22]];
  $('#groupList').innerHTML = groups.map((g, i) => {
    const d = new Date(base); d.setDate(d.getDate() + i * 7);
    const left = g[3], taken = g[2] - left, low = left <= 3;
    return `<article class="grp reveal${low ? ' low' : ''}"><p class="grp__date">${d.getDate()}<small>${mon[d.getMonth()]}</small></p><p><b>${g[0]}</b></p><p class="grp__info">Група ${g[1]}</p><div class="seats"><i data-w="${taken / g[2] * 100}"></i></div><p class="grp__left">${low ? 'Лише ' : 'Вільно '}${left} з ${g[2]} місць</p><a href="#signup" class="btn btn--line btn--sm">Забронювати місце</a></article>`;
  }).join('');
  $$('#groupList .reveal').forEach(el => revObs.observe(el));
  const seatObs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $$('.seats i', e.target).forEach(i => i.style.width = i.dataset.w + '%'); seatObs.unobserve(e.target); } }), { threshold: .3 });
  seatObs.observe($('#groupList'));

  /* form */
  const form = $('#form'), msg = $('#formMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const n = form.elements.name, p = form.elements.phone;
    const okN = !!n.value.trim(), okP = p.value.replace(/\D/g, '').length >= 10;
    n.classList.toggle('bad', !okN); p.classList.toggle('bad', !okP);
    if (!okN || !okP) { msg.className = 'form__msg err'; msg.textContent = 'Вкажіть ім’я та телефон'; return; }
    const times = $$('input[name=t]:checked', form).map(i => i.value).join(', ') || 'будь-який час';
    msg.className = 'form__msg ok';
    msg.textContent = `Дякуємо, ${n.value.trim()}! ${form.elements.cat.value}, пакет «${form.elements.plan.value}», ${times}${perfect ? ', знижка 10%' : ''}. Менеджер зателефонує протягом години (демо-форма).`;
  });
})();
