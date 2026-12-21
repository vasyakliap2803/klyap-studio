/* ЛапаДок — interactions */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const years = n => { const a = n % 10, b = n % 100; return (a === 1 && b !== 11) ? 'рік' : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? 'роки' : 'років'; };

  /* header + menu */
  const header = $('#header');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 40), { passive: true });
  const burger = $('#burger'), nav = $('#nav');
  const setMenu = o => { nav.classList.toggle('is-open', o); burger.setAttribute('aria-expanded', o); };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => setMenu(false)));
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('a', nav).forEach(a => a.classList.toggle('is-active', a.hash === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* reveal + counters */
  const count = el => {
    const end = +el.dataset.count, t0 = performance.now();
    const step = t => { const p = Math.min((t - t0) / 1600, 1); el.textContent = Math.round(end * (1 - (1 - p) ** 3)).toLocaleString('uk-UA'); if (p < 1) requestAnimationFrame(step); };
    reduce ? el.textContent = end.toLocaleString('uk-UA') : requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const sib = $$(':scope > .reveal', e.target.parentElement);
    e.target.style.transitionDelay = `${Math.max(sib.indexOf(e.target), 0) * 80}ms`;
    e.target.classList.add('is-in');
    $$('[data-count]', e.target).forEach(count);
    io.unobserve(e.target);
  }), { threshold: .12 });
  $$('.reveal').forEach(el => io.observe(el));

  /* hero pet picker */
  const heroCopy = {
    dog: ['наш хвіст', 'Терапевти, хірурги й кардіолог для собак будь-якого розміру. Без черг, з власною лабораторією і стаціонаром.'],
    cat: ['наш муркотун', 'Cat Friendly прийом: окрема зала очікування, тиша, феромони та лікарі, які вміють домовлятися з котами.'],
    rabbit: ['наші вушка', 'Ратолог приймає кроликів, шиншил і морських свинок. Стоматологія гризунів і безпечний наркоз.'],
    bird: ['наше пірʼя', 'Орнітолог оглядає папуг і канарок: підрізання дзьоба й кігтів, аналізи, лікування дихальних інфекцій.']
  };
  const word = $('#heroWord'), lead = $('#heroLead');
  $('#petPick').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#petPick button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    word.classList.add('swap'); lead.style.opacity = 0;
    setTimeout(() => { [word.textContent, lead.textContent] = heroCopy[b.dataset.pet]; word.classList.remove('swap'); lead.style.opacity = 1; }, 250);
  });

  /* pet age calculator */
  const sp = { cat: { step: 4, senior: 11, img: 'img/tabby.jpg', alt: 'Смугастий кіт дивиться вгору' },
    small: { step: 4, senior: 10, img: 'img/frenchie.jpg', alt: 'Французький бульдог' },
    medium: { step: 5, senior: 8, img: 'img/beagle.jpg', alt: 'Бігль' },
    large: { step: 6.5, senior: 6, img: 'img/aussie.jpg', alt: 'Австралійська вівчарка' } };
  let kind = 'cat';
  const range = $('#petAge'), ageImg = $('#ageImg'), num = $('#humanAge');
  const calcAge = () => {
    const a = +range.value, s = sp[kind];
    const h = Math.round(a === 1 ? 15 : 24 + (a - 2) * s.step);
    range.style.setProperty('--p', `${(a - 1) / 17 * 100}%`);
    $('#petAgeOut').textContent = `${a} ${years(a)}`;
    num.textContent = h; num.classList.remove('pop'); void num.offsetWidth; num.classList.add('pop');
    num.parentElement.lastChild.textContent = ' ' + years(h);
    let stage, tip;
    if (a < 2) { stage = 'Підліток'; tip = 'Завершіть курс щеплень, обговоріть стерилізацію і харчування для росту.'; }
    else if (a < s.senior - 2) { stage = 'Дорослий'; tip = 'Раз на рік — профогляд і вакцинація, раз на пів року — обробка від паразитів.'; }
    else if (a < s.senior) { stage = 'Зрілий'; tip = 'Додайте щорічний аналіз крові та чистку зубів — так проблеми видно раніше.'; }
    else { stage = 'Сеньйор'; tip = 'Огляд кожні 6 місяців: кров, тиск, УЗД серця і нирок. Приходьте раніше, ніж щось болить.'; }
    $('#ageStage').textContent = stage; $('#ageTip').textContent = tip;
  };
  range.addEventListener('input', calcAge);
  $('#species').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    kind = b.dataset.sp;
    $$('#species button').forEach(x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-checked', x === b); });
    ageImg.style.opacity = 0;
    setTimeout(() => { ageImg.src = sp[kind].img; ageImg.alt = sp[kind].alt; ageImg.style.opacity = 1; }, 250);
    calcAge();
  });
  ageImg.alt = sp.cat.alt;
  calcAge();

  /* symptom checker */
  const symptoms = [['Чхає', 1], ['Свербить', 1], ['Погано їсть 1 день', 1], ['Блювання 1 раз', 1], ['Кульгає', 2], ['Пронос понад добу', 2],
    ['Сльозиться око', 2], ['Пʼє багато води', 2], ['Не їсть понад 2 дні', 3], ['Важко дихає', 3], ['Здуття живота', 3], ['Не може помочитися', 3], ['Судоми', 3], ['Зʼїв щось отруйне', 3]];
  const dot = ['', '#33c26b', '#ffc130', '#ff4141'];
  $('#symptoms').innerHTML = symptoms.map((s, i) => `<label class="sym" style="--d:${dot[s[1]]}"><input type="checkbox" value="${i}"><span>${s[0]}</span></label>`).join('');
  const verdicts = [
    ['Оберіть симптоми', 'Позначте хоча б один симптом.'],
    ['Можна записатися планово', 'Спостерігайте 1–2 дні. Якщо не минає або зʼявляться нові симптоми — запишіться на звичайний прийом.'],
    ['Варто показати лікарю сьогодні-завтра', 'Стан не критичний, але відкладати не варто. Запишіться на найближчий час або зателефонуйте за порадою.'],
    ['Їдьте в клініку зараз', 'Ці симптоми можуть бути небезпечними для життя. Беріть улюбленця й виїжджайте — ми приймаємо без запису цілодобово.']
  ];
  const v = $('#verdict');
  $('#symptoms').addEventListener('change', () => {
    const lvl = $$('#symptoms input:checked').reduce((m, i) => Math.max(m, symptoms[i.value][1]), 0);
    v.dataset.level = lvl;
    $('#vTitle').textContent = verdicts[lvl][0];
    $('#vText').textContent = verdicts[lvl][1];
    $('#vBtn').hidden = lvl < 2;
  });

  /* visit form */
  const form = $('#visitForm'), msg = $('#visitMsg');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const checks = [[form.owner, form.owner.value.trim().length > 1], [form.pet, form.pet.value.trim().length > 0], [form.phone, form.phone.value.replace(/\D/g, '').length >= 10]];
    checks.forEach(([el, ok]) => el.classList.toggle('is-err', !ok));
    if (checks.some(c => !c[1])) { msg.textContent = 'Заповніть, будь ласка, позначені поля.'; return; }
    msg.textContent = `Чекаємо на ${form.pet.value.trim()}! (Демо-сайт: заявка нікуди не надсилається.)`;
    form.reset();
  });
})();
