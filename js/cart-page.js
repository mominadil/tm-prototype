/* Cart page (Figma 58:3610 desktop, 58:3939 mobile, 58:4199 sticky bar). Renders live from Cart. */
(function () {
  const U = window.CartUI, esc = U.esc, I = U.IMG;
  const root = document.querySelector('[data-cart-root]');
  const sticky = document.querySelector('[data-sticky]');

  // Desktop row: product | quantity | total (58:3628)
  const deskLine = (i) => `<div class="cart-line">
    <div class="cart-line__row">
      <div class="cart-line__prod">
        ${U.thumb(i, 'cart-line__thumb')}
        <div class="cart-line__text">
          <p class="t-price">${esc(i.title)}</p>
          ${i.variant ? `<p class="t-small c-muted">${esc(i.variant)}</p>` : ''}
          <p class="t-small c-muted cart-line__each">${inr(i.price)} each${i.compareAt > i.price ? ` <s>${inr(i.compareAt)}</s>` : ''}</p>
        </div>
      </div>
      <div class="cart-line__qty">${U.stepper(i)}${U.remove(i)}</div>
      <p class="cart-line__total t-price">${U.price(i)}</p>
    </div>
    ${U.parts(i, true)}
  </div>`;

  const render = () => {
    const items = Cart.items(), sub = Cart.subtotal(), save = Cart.savings(), n = Cart.count();
    const label = `${n} item${n === 1 ? '' : 's'}`;
    document.querySelector('[data-count-label]').textContent = items.length ? label : '';
    document.querySelector('[data-recs]').hidden = !items.length;
    sticky.hidden = !items.length;
    document.body.classList.toggle('has-sticky', items.length > 0);
    document.querySelector('[data-sticky-total]').textContent = inr(sub);

    if (!items.length) { root.innerHTML = `<div class="cart__empty">${U.empty()}</div>`; return; }

    // Keep the typed order note across re-renders.
    const note = root.querySelector('textarea') ? root.querySelector('textarea').value : '';
    const left = U.FREE_SHIP - sub;
    root.innerHTML = `<div class="cart__body">
      <div class="cart__items">
        <div class="ci-ship cart-ship only-desk">
          <div class="cart-ship__row"><img src="${I}truck.svg" width="24" height="24" alt="">
            <p class="t-nav">${left > 0 ? `Add ${inr(left)} more for free shipping` : 'You’ve unlocked free shipping'}</p>
            <p class="t-small c-muted">${inr(sub)} / ${inr(U.FREE_SHIP)}</p></div>
          <div class="ci-ship__bar"><span style="width:${Math.min(100, (sub / U.FREE_SHIP) * 100)}%"></span></div>
        </div>
        <div class="only-mob">${U.ship(sub)}</div>
        <div class="cart-thead t-label c-muted only-desk"><span>Product</span><span>Quantity</span><span>Total</span></div>
        ${items.map((i) => `<div class="only-desk">${deskLine(i)}</div><div class="only-mob">${U.line(i, false)}</div>`).join('')}
        <label class="cart-note only-desk"><span class="t-nav">Order note</span>
          <textarea class="cart-note__box" data-note placeholder="Anything we should know? E.g. gift message or packing request">${esc(note)}</textarea></label>
      </div>

      <aside class="cart__side">
        <div class="cart-card cart-sum">
          <h2 class="t-h3 only-desk">Order summary</h2>
          <div class="cart-sum__row cart-sum__row--sub"><span>Subtotal (${label})</span><span class="t-price">${inr(sub)}</span></div>
          ${save > 0 ? `<div class="cart-sum__row cart-sum__row--save"><span>You save</span><span>−${inr(save)}</span></div>` : ''}
          <div class="cart-sum__row cart-sum__row--muted"><span>Shipping</span><span><span class="only-desk">Calculated at checkout</span><span class="only-mob">At checkout</span></span></div>
          <div class="cart-credit"><img src="${I}gift.svg" width="24" height="24" alt="">
            <div class="cart-credit__text">
              <p class="t-price only-desk">₹240.00 store credit available</p>
              <p class="t-small c-muted only-desk">Apply it at checkout in one tap.</p>
              <p class="t-small only-mob">₹240.00 store credit available at checkout</p>
            </div></div>
          <p class="t-small c-sage">You’ll earn ${inr(sub * 0.1)} credit on this order as a Zari member.</p>
          <div class="cart-iconrow only-mob"><img src="${I}cash.svg" width="24" height="24" alt=""><p class="t-small">Pay online and save ₹30. COD on eligible PIN codes.</p></div>
          <div class="cart-sum__total only-desk"><span>Estimated total</span><span>${inr(sub)}</span></div>
          <p class="t-small c-muted only-desk">Inclusive of all taxes.</p>
          <button type="button" class="btn btn--primary btn--block only-desk" data-checkout>Check out</button>
          <p class="t-small c-muted only-desk">UPI · Cards · Netbanking · Cash on delivery</p>
        </div>
        <div class="cart-card cart-iconrow cart-prepaid only-desk"><img src="${I}cash.svg" width="24" height="24" alt=""><p class="t-small">Pay online and save ₹30. COD is available on eligible PIN codes.</p></div>
        <form class="cart-card cart-pin" data-pin>
          <div class="cart-pin__head"><img src="${I}pin.svg" width="24" height="24" alt=""><p class="t-nav">Delivery estimate</p></div>
          <div class="cart-pin__row"><input class="cart-pin__in" inputmode="numeric" maxlength="6" value="400003" aria-label="PIN code"><button class="btn btn--outline">Check</button></div>
          <p class="t-small">Delivery by Fri, 5 Dec. <span class="only-desk">Cash on delivery</span><span class="only-mob">COD</span> available.</p>
        </form>
        <details class="cart-note-m only-mob"><summary><span class="t-nav">Add an order note</span><span aria-hidden="true">+</span></summary>
          <textarea class="cart-note__box" placeholder="Anything we should know? E.g. gift message or packing request" aria-label="Order note">${esc(note)}</textarea></details>
        <div class="cart-club">
          <p class="t-price only-desk">Not a member yet?</p>
          <p class="t-small">Join Resham for ₹299 and get ₹${(sub * 0.05).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} back on this order.</p>
          <button type="button" class="btn btn--ondark btn--block" data-club>Add Resham plan · ₹299</button>
        </div>
      </aside>
    </div>`;
  };

  root.addEventListener('submit', (e) => { if (e.target.matches('[data-pin]')) { e.preventDefault(); toast('Prototype: the delivery estimate is a sample.'); } });
  // Mirror the note between the desktop and mobile textareas so a re-render keeps what was typed.
  root.addEventListener('input', (e) => { if (e.target.matches('textarea')) root.querySelectorAll('textarea').forEach((t) => { if (t !== e.target) t.value = e.target.value; }); });
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-club]')) toast('Prototype: membership is not part of this test.');
    if (e.target.closest('[data-soon-add]')) toast('Prototype: quick add is not part of this test.');
  });

  render();
  Cart.onChange(() => U.refocus(root, render, () => root.querySelector('[data-qty]') || document.querySelector('.cart__h1')));
})();
