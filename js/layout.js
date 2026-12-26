/* Renders the shared header, footer and mobile menu into
   <div data-header></div> and <div data-footer></div>.
   Mark the current nav item with <body data-nav="bundles|tutorials">. */
(function () {
  const I = 'assets/icons/';
  const nav = [
    ['Yarn', '#', true], ['Bag making', '#', true], ['Bundles', 'bundles.html', true, 'bundles'],
    ['Tutorials & Patterns', 'tutorials.html', false, 'tutorials'], ['Crochet tools', '#'], ['Brands', '#', true], ['New in', '#'],
  ];
  const active = document.body.dataset.nav;
  const notReady = 'data-soon';

  const header = `
  <div class="announce t-label only-desk">Earn store credit on every order with the Threads &amp; More Club &nbsp; · &nbsp; Cash on delivery on eligible PIN codes</div>
  <div class="announce t-label only-mob">Cash on delivery on eligible PIN codes</div>
  <header class="hdr">
    <div class="hdr__bar">
      <a class="hdr__logo" href="index.html" aria-label="Threads &amp; More home"><img src="${I}logo.svg" alt="Threads &amp; More by LMS"></a>
      <nav class="hdr__nav t-nav" aria-label="Main">
        ${nav.map(([t, h, chev, key]) => `<a href="${h}" ${h === '#' ? notReady : ''} class="${key && key === active ? 'is-active' : ''}">${t}${chev ? `<img src="${I}chevron-down.svg" alt="">` : ''}</a>`).join('')}
      </nav>
      <div class="hdr__actions">
        <a class="hdr__club t-label" href="#" ${notReady}>Join the Club</a>
        <a href="#" ${notReady} aria-label="Search"><img class="hdr__icon" src="${I}search.svg" alt=""></a>
        <a href="#" ${notReady} aria-label="Account"><img class="hdr__icon" src="${I}account.svg" alt=""></a>
        <a href="#" ${notReady} aria-label="Wishlist"><img class="hdr__icon" src="${I}heart.svg" alt=""></a>
        <button class="hdr__cart" data-open-cart aria-label="Cart"><img src="${I}bag.svg" alt=""><span class="hdr__count" data-cart-count data-count="0">0</span></button>
      </div>
    </div>
    <div class="hdr__m">
      <div class="hdr__m-side">
        <button data-open-menu aria-label="Menu"><img class="hdr__icon" src="${I}menu.svg" alt=""></button>
        <a href="#" ${notReady} aria-label="Search"><img class="hdr__icon" src="${I}search.svg" alt=""></a>
      </div>
      <a class="hdr__logo" href="index.html" aria-label="Threads &amp; More home"><img src="${I}logo-mobile.svg" alt="Threads &amp; More by LMS"></a>
      <div class="hdr__m-side hdr__m-side--end">
        <a href="#" ${notReady} aria-label="Account"><img class="hdr__icon" src="${I}account.svg" alt=""></a>
        <button class="hdr__cart" data-open-cart aria-label="Cart"><img src="${I}bag-mobile.svg" alt=""><span class="hdr__count" data-cart-count data-count="0">0</span></button>
      </div>
    </div>
  </header>
  <div class="mmenu" data-menu>
    <div class="mmenu__scrim" data-close-menu></div>
    <nav class="mmenu__panel" aria-label="Menu">
      <button class="mmenu__close" data-close-menu aria-label="Close menu">×</button>
      <a href="index.html">Start here</a>
      <a href="bundles.html">Bundles</a>
      <a href="tutorials.html">Tutorials &amp; Patterns</a>
      <a href="cart.html">Cart</a>
      ${nav.filter(([, h]) => h === '#').map(([t]) => `<a href="#" ${notReady}>${t}</a>`).join('')}
    </nav>
  </div>`;

  const col = (title, links) => `<div class="ftr__col"><p class="t-label">${title}</p>${links.map(([t, h]) => `<a class="t-small" href="${h}" ${h === '#' ? notReady : ''}>${t}</a>`).join('')}</div>`;
  const footer = `
  <footer class="ftr"><div class="ftr__in">
    <div class="ftr__cols">
      <div class="ftr__brand">
        <img src="${I}logo-light.svg" alt="Threads &amp; More by LMS">
        <p class="t-small">Yarn, threads and bag-making supplies, delivered across India.</p>
        <div class="ftr__contact t-small">
          <a class="u-underline" href="mailto:hello@threadsandmore.in">Email: hello@threadsandmore.in</a>
          <a class="u-underline" href="#" ${notReady}>WhatsApp: chat with us</a>
        </div>
        <div class="ftr__social"><a href="#" ${notReady} aria-label="Instagram"><img src="${I}instagram-light.svg" alt=""></a><a href="#" ${notReady} aria-label="WhatsApp"><img src="${I}whatsapp-light.svg" alt=""></a></div>
      </div>
      ${col('Shop', [['Yarn', '#'], ['Bag making', '#'], ['Bundles', 'bundles.html'], ['Tutorials &amp; Patterns', 'tutorials.html'], ['Crochet tools', '#'], ['New in', '#'], ['Brands', '#']])}
      ${col('Help', [['Track your order', '#'], ['Shipping', '#'], ['Returns &amp; refunds', '#'], ['FAQs', '#'], ['Contact us', '#']])}
      ${col('The Club', [['How membership works', '#'], ['Store credit', '#'], ['My account', '#']])}
      <div class="ftr__news">
        <p class="t-label">New shades, first</p>
        <p class="t-small ftr__muted">Get restock and new-arrival alerts by email.</p>
        <form class="ftr__form" onsubmit="event.preventDefault(); toast('Thanks! (prototype: nothing was sent)')"><input type="email" placeholder="Email address" aria-label="Email address"><button class="btn btn--ondark">Join</button></form>
      </div>
    </div>
    <div class="ftr__base t-small"><p>© 2026 Lukmanji Musaji Sutarwala</p><p>Privacy · Terms · Shipping · Returns · Cancellation · Membership terms</p><p>UPI · Cards · Netbanking · Cash on delivery</p></div>
  </div></footer>`;

  document.querySelectorAll('[data-header]').forEach((el) => { el.outerHTML = header; });
  document.querySelectorAll('[data-footer]').forEach((el) => { el.outerHTML = footer; });

  // Toast helper for "not part of this test" links and confirmations.
  const t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t);
  let timer;
  window.toast = (msg) => { t.textContent = msg; t.classList.add('is-on'); clearTimeout(timer); timer = setTimeout(() => t.classList.remove('is-on'), 2600); };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-soon], [data-open-cart], [data-open-menu], [data-close-menu]');
    if (!el) return;
    if (el.hasAttribute('data-soon')) { e.preventDefault(); toast('This page is not part of this test. Try Bundles or Tutorials & Patterns.'); }
    if (el.hasAttribute('data-open-cart')) { e.preventDefault(); window.Cart && Cart.open(); }
    if (el.hasAttribute('data-open-menu')) document.querySelector('[data-menu]').classList.add('is-open');
    if (el.hasAttribute('data-close-menu')) document.querySelector('[data-menu]').classList.remove('is-open');
  });

  const paintCount = () => document.querySelectorAll('[data-cart-count]').forEach((b) => { const n = window.Cart ? Cart.count() : 0; b.textContent = n; b.dataset.count = n; });
  paintCount();
  window.Cart && Cart.onChange(paintCount);
})();
