{
  document.documentElement.classList.add('js');

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- products (from the Figma layout) ---------- */
  const PRODUCTS = [
    { name: 'Veggies', img: 'veggies' },
    { name: 'Fruits', img: 'fruits' },
    { name: 'Poultry', img: 'poultry' },
    { name: 'Beef', img: 'beef' },
    { name: 'Dairy Products', img: 'dairy' },
    { name: 'Sea Food', img: 'seafood' }
  ];

  const cardsEl = $('#cards');
  cardsEl.innerHTML = PRODUCTS.map((p, i) => `
    <article class="card reveal" style="--d:${(i % 3) * 0.12}s" data-name="${p.name.toLowerCase()}">
      <div class="card__img"><img src="img/${p.img}.jpg" alt="${p.name}" loading="lazy" width="336" height="266"></div>
      <h3 class="card__title">${p.name}</h3>
      <span class="card__added">Added!</span>
      <button class="card__cart" type="button" aria-label="Add ${p.name} to cart">
        <img src="img/cart-green.svg" alt="" width="30" height="30">
      </button>
    </article>`).join('');

  /* ---------- header: scrolled state + hide on scroll down ---------- */
  const header = $('#header');
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    const goingDown = y > lastY && y > 500;
    if (!document.body.classList.contains('menu-open') && !search.classList.contains('is-open')) {
      header.classList.toggle('is-hidden', goingDown);
    }
    lastY = y;
  };

  /* ---------- hero parallax ---------- */
  const heroBg = $('#heroBg');
  const parallax = () => {
    const y = window.scrollY;
    if (y < 1000) heroBg.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
  };

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScroll();
      if (!reduceMotion) parallax();
      ticking = false;
    });
  }, { passive: true });

  /* ---------- active nav link by section ---------- */
  const links = $$('.nav__link');
  const sections = ['top', 'about', 'products', 'contact'].map(id => document.getElementById(id));
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + e.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => s && navObserver.observe(s));

  /* ---------- mobile menu ---------- */
  const burger = $('#burger');
  const nav = $('#nav');
  const setMenu = open => {
    burger.setAttribute('aria-expanded', open);
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  links.forEach(l => l.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { setMenu(false); closeSearch(); }
  });

  /* ---------- search: filters product cards ---------- */
  const search = $('#search');
  const searchInput = $('#searchInput');
  const emptyMsg = $('#emptyMsg');
  const closeSearch = () => search.classList.remove('is-open');
  $('#searchBtn').addEventListener('click', () => {
    const open = !search.classList.contains('is-open');
    search.classList.toggle('is-open', open);
    header.classList.remove('is-hidden');
    if (open) setTimeout(() => searchInput.focus(), 200);
  });
  const filter = () => {
    const q = searchInput.value.trim().toLowerCase();
    let shown = 0;
    $$('.card', cardsEl).forEach(c => {
      const hit = !q || c.dataset.name.includes(q);
      c.classList.toggle('is-hidden', !hit);
      if (hit) shown++;
    });
    emptyMsg.hidden = shown > 0;
  };
  searchInput.addEventListener('input', filter);
  search.addEventListener('submit', e => {
    e.preventDefault();
    filter();
    $('#products').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ---------- cart ---------- */
  const cartBtn = $('#cartBtn');
  const cartCount = $('#cartCount');
  const toast = $('#toast');
  let count = 0;
  let toastTimer;
  const showToast = html => {
    toast.innerHTML = html;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 2200);
  };
  const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  cardsEl.addEventListener('click', e => {
    const btn = e.target.closest('.card__cart');
    if (!btn) return;
    const card = btn.closest('.card');
    count++;
    cartCount.textContent = count;
    cartBtn.classList.add('has-items');
    restart(btn, 'added');
    restart(cartBtn, 'bump');
    card.classList.add('is-added');
    setTimeout(() => card.classList.remove('is-added'), 1400);
    header.classList.remove('is-hidden');
    const name = card.querySelector('.card__title').textContent;
    showToast(`<b>${name}</b> added to cart · ${count} item${count > 1 ? 's' : ''}`);
  });
  cartBtn.addEventListener('click', () => {
    showToast(count ? `You have <b>${count}</b> item${count > 1 ? 's' : ''} in your cart` : 'Your cart is empty — pick something fresh!');
  });

  /* ---------- card tilt (desktop pointers only) ---------- */
  if (!reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    $$('.card', cardsEl).forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) translateY(-10px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- scroll reveal ---------- */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-visible');
      revealObserver.unobserve(e.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach(el => revealObserver.observe(el));

  onScroll();
}
