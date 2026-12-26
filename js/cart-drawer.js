/* Cart drawer (Figma 68:5007 "Cart B – Drawer overlay 1440") plus the line-item pieces the cart page reuses.
   Loaded on every page after cart.js. Injects its own stylesheet. Exposes window.CartDrawer and window.CartUI. */
(function () {
  if (!document.querySelector('link[href$="css/cart-drawer.css"]')) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'css/cart-drawer.css'; document.head.appendChild(l);
  }

  const FREE_SHIP = 1500;
  const IMG = 'assets/img/cart/';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const CHECKOUT_MSG = 'Prototype ends here. In the real store this opens Shopify checkout.';
  const LOCK = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';

  const CartUI = {
    FREE_SHIP, IMG, esc, CHECKOUT_MSG,
    stepper: (i) => `<div class="ci-qty" role="group" aria-label="Quantity for ${esc(i.title)}">
      <button type="button" data-qty="-1" data-id="${esc(i.id)}" aria-label="Decrease quantity">−</button>
      <span aria-live="polite">${i.qty}</span>
      <button type="button" data-qty="1" data-id="${esc(i.id)}" aria-label="Increase quantity">+</button></div>`,
    remove: (i) => `<button type="button" class="ci-remove" data-remove="${esc(i.id)}">Remove</button>`,
    /** Price cell: line total, struck compare-at total when discounted. */
    price: (i) => `${inr(i.price * i.qty)}${i.compareAt > i.price ? `<s>${inr(i.compareAt * i.qty)}</s>` : ''}`,
    /** "What's inside (N)" list for kits/bundles. open = expanded by default. */
    parts(i, open) {
      if (!i.parts || !i.parts.length) return '';
      return `<details class="ci-parts"${open ? ' open' : ''}><summary>What's inside (${i.parts.length})</summary><ul>
        ${i.parts.map((p) => `<li><span>${esc(p.title)}</span><span class="ci-parts__v">${p.locked ? `${LOCK} Included` : p.price ? inr(p.price) : 'Free'}</span></li>`).join('')}
      </ul></details>`;
    },
    thumb: (i, cls = '') => i.url ? `<a class="ci__thumb ${cls}" href="${esc(i.url)}"><img src="${esc(i.img)}" alt=""></a>` : `<span class="ci__thumb ${cls}"><img src="${esc(i.img)}" alt=""></span>`,
    /** Re-render box with fn() and put keyboard focus back on the same stepper/Remove control (or on fallback). */
    refocus(box, fn, fallback) {
      const a = document.activeElement, d = a && box.contains(a) ? a.dataset : {};
      const sel = d.qty ? `[data-qty="${d.qty}"][data-id="${CSS.escape(d.id)}"]` : d.remove ? `[data-remove="${CSS.escape(d.remove)}"]` : null;
      fn();
      if (!sel) return;
      const all = [...box.querySelectorAll(sel)];
      const el = all.find((m) => m.getClientRects().length) || all[0] || (typeof fallback === 'function' ? fallback() : fallback);
      if (el) el.focus();
    },
    /** Compact line (drawer and mobile cart page). */
    line: (i, open) => `<div class="ci">
      ${CartUI.thumb(i)}
      <div class="ci__text">
        <div class="ci__top"><p class="ci__title">${esc(i.title)}</p><p class="ci__price">${CartUI.price(i)}</p></div>
        ${i.variant ? `<p class="ci__var">${esc(i.variant)}</p>` : ''}
        <div class="ci__qtyrow">${CartUI.stepper(i)}${CartUI.remove(i)}</div>
        ${CartUI.parts(i, open)}
      </div></div>`,
    ship(sub) {
      const left = FREE_SHIP - sub;
      return `<div class="ci-ship">
        <p>${left > 0 ? `Add ${inr(left)} more for free shipping` : 'You’ve unlocked free shipping'}</p>
        <div class="ci-ship__bar"><span style="width:${Math.min(100, (sub / FREE_SHIP) * 100)}%"></span></div></div>`;
    },
    empty: () => `<div class="ci-empty">
      <p class="t-h3">Your cart is empty</p>
      <p class="t-small c-muted">Pick a ready-made bundle or a tutorial kit to get started.</p>
      <a class="btn btn--primary btn--block" href="bundles.html">Shop bundles</a>
      <a class="btn btn--outline btn--block" href="tutorials.html">Browse tutorials &amp; patterns</a></div>`,
  };
  window.CartUI = CartUI;

  // One delegated handler for steppers, Remove and Checkout everywhere (drawer + cart page).
  document.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qty]'), r = e.target.closest('[data-remove]'), c = e.target.closest('[data-checkout]');
    if (q) { const it = Cart.items().find((i) => i.id === q.dataset.id); if (it) Cart.setQty(it.id, it.qty + Number(q.dataset.qty)); }
    if (r) Cart.remove(r.dataset.remove);
    if (c) { e.preventDefault(); toast(CHECKOUT_MSG); }
  });

  let root, lastFocus;
  const render = () => { if (root) CartUI.refocus(root, paint, () => root.querySelector('.cd__close')); };
  const paint = () => {
    const items = Cart.items(), sub = Cart.subtotal(), save = Cart.savings();
    root.querySelector('.cd__title').textContent = `Your cart · ${Cart.count()}`;
    root.querySelector('.cd__body').innerHTML = items.length
      ? `${CartUI.ship(sub)}${items.map((i) => CartUI.line(i, false)).join('')}<p class="t-small c-sage">You’ll earn ${inr(sub * 0.1)} credit on this order as a Zari member.</p>`
      : CartUI.empty();
    root.querySelector('.cd__foot').hidden = !items.length;
    root.querySelector('.cd__sub').textContent = inr(sub);
    root.querySelector('.cd__save').hidden = !(save > 0);
    root.querySelector('.cd__save span:last-child').textContent = '−' + inr(save);
  };

  const build = () => {
    root = document.createElement('div');
    root.className = 'cd';
    root.innerHTML = `<div class="cd__scrim" data-cd-close></div>
      <aside class="cd__panel" role="dialog" aria-modal="true" aria-labelledby="cd-title">
        <div class="cd__head"><p class="cd__title" id="cd-title">Your cart</p><button type="button" class="cd__close" data-cd-close aria-label="Close cart">✕</button></div>
        <div class="cd__body"></div>
        <div class="cd__foot">
          <div class="cd__row"><span>Subtotal</span><span class="cd__sub t-price"></span></div>
          <div class="cd__row cd__save c-sage t-small"><span>You save</span><span></span></div>
          <p class="t-small c-muted">Taxes included. Shipping and store credit applied at checkout.</p>
          <button type="button" class="btn btn--primary btn--block" data-checkout>Check out</button>
          <a class="btn btn--outline btn--block" href="cart.html">View cart</a>
        </div>
      </aside>`;
    document.body.appendChild(root);
    root.addEventListener('click', (e) => { if (e.target.closest('[data-cd-close]')) CartDrawer.close(); });
    // On document so Esc still works if focus fell out of the panel.
    document.addEventListener('keydown', (e) => {
      if (!root.classList.contains('is-open')) return;
      if (e.key === 'Escape') CartDrawer.close();
      if (e.key !== 'Tab') return; // loose focus trap: wrap at the panel edges
      const f = root.querySelectorAll('.cd__panel button, .cd__panel a[href], .cd__panel summary');
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    Cart.onChange(render);
  };

  window.CartDrawer = {
    open() {
      if (/cart\.html$/.test(location.pathname)) return window.scrollTo({ top: 0, behavior: 'smooth' }); // already on the cart page
      if (!root) build();
      render();
      lastFocus = document.activeElement;
      root.offsetWidth; // flush styles so the slide-in transition runs on first open
      root.classList.add('is-open');
      document.documentElement.style.overflow = 'hidden';
      root.querySelector('.cd__close').focus();
    },
    close() {
      if (!root || !root.classList.contains('is-open')) return;
      root.classList.remove('is-open');
      document.documentElement.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    },
  };
})();
