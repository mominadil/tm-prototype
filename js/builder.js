/* Build-your-own crochet bag kit.
   Nothing is selected on load. Picking a part marks its step done and moves to the first unfinished step.
   Yarn counts as done once a yarn type AND a colour are picked. The 15% kit discount unlocks at 5 of 5. */
(function () {
  const IMG = 'assets/img/builder/';
  const DISCOUNT = 0.15;
  const STEPS = [
    { key: 'yarn', title: 'Yarn', add: 'Add yarn', prompt: 'Choose a yarn type and a colour', options: [
      { id: 'summer-lite', name: 'Shilpa Summer Lite, 75 g', short: 'Summer Lite', sub: '₹150 / ball', right: 'Recommended', price: 150, img: 'yarn-summer-lite.jpg' },
      { id: 'cotton-dreamz', name: 'Vardhman Cotton Dreamz, 100 g', short: 'Cotton Dreamz', sub: '₹130 / ball', right: '', price: 130, img: 'yarn-cotton-dreamz.jpg' },
      { id: 'super-soft', name: 'Shilpa Super Soft, 100 g', short: 'Super Soft', sub: '₹210 / ball', right: '', price: 210, img: 'yarn-super-soft.jpg' },
    ] },
    { key: 'handles', title: 'Handles', add: 'Add handles', prompt: 'Choose your handles', suggest: 'leather-brown', nudge: 'Add brown leather handles', options: [
      { id: 'leather-brown', name: 'Leather handle', sub: 'Brown', short: 'Leather, brown', label: 'Leather handle, brown', price: 180, img: 'handle-leather-brown.png' },
      { id: 'leather-black', name: 'Leather handle', sub: 'Black', short: 'Leather, black', label: 'Leather handle, black', price: 180, img: 'handle-leather-black.png' },
      { id: 'braided-gold', name: 'Metallic braided handle', sub: 'Gold', short: 'Braided, gold', label: 'Metallic braided handle, gold', price: 220, img: 'handle-braided-gold.png' },
    ] },
    { key: 'mat', title: 'Bag mat (base)', chip: 'Bag mat', add: 'Add a bag mat', prompt: 'Choose a base size', suggest: 'medium', nudge: 'Add a medium bag mat', options: [
      { id: 'small', name: 'Small', sub: '18 × 9 cm', short: 'Small 18×9', label: 'Bag mat, small', line: 'Small, 18 × 9 cm', price: 60, img: 'bag-mat.png' },
      { id: 'medium', name: 'Medium', sub: '18 × 11 cm', short: 'Medium 18×11', label: 'Bag mat, medium', line: 'Medium, 18 × 11 cm', price: 70, img: 'bag-mat.png' },
      { id: 'large', name: 'Large', sub: '22 × 13 cm', short: 'Large 22×13', label: 'Bag mat, large', line: 'Large, 22 × 13 cm', price: 80, img: 'bag-mat.png' },
      { id: 'xl', name: 'Extra large', sub: '25 × 14 cm', short: 'Extra large 25×14', label: 'Bag mat, extra large', line: 'Extra large, 25 × 14 cm', price: 90, img: 'bag-mat.png' },
    ] },
    { key: 'rings', title: 'Rings', add: 'Add rings', prompt: 'Choose your rings', suggest: 'wr2', nudge: 'Add WR2 wooden rings', options: [
      { id: 'wr1', name: 'Wooden rings WR1', sub: 'Pack of 2', short: 'WR1, pack of 2', label: 'Wooden rings WR1 (2)', line: 'Wooden rings WR1, pack of 2', price: 50, img: 'rings-wr1.png' },
      { id: 'wr2', name: 'Wooden rings WR2', sub: 'Pack of 2', short: 'WR2, pack of 2', label: 'Wooden rings WR2 (2)', line: 'Wooden rings WR2, pack of 2', price: 60, img: 'rings-wr2.png' },
    ] },
    { key: 'hook', title: 'Hook', add: 'Add a hook', prompt: 'Choose a hook', suggest: '4', nudge: 'Add a 4 mm hook', options: [
      { id: '3.5', name: 'Crochet hook 3.5 mm', sub: 'Ergonomic grip', short: '3.5 mm', label: 'Crochet hook, 3.5 mm', price: 70, img: 'hook.jpg' },
      { id: '4', name: 'Crochet hook 4 mm', sub: 'Best for this yarn', short: '4 mm · best fit', label: 'Crochet hook, 4 mm', price: 80, img: 'hook.jpg' },
      { id: '5', name: 'Crochet hook 5 mm', sub: 'Ergonomic grip', short: '5 mm', label: 'Crochet hook, 5 mm', price: 80, img: 'hook.jpg' },
    ] },
  ];
  const COLOURS = [['Pastel Blue', '#A9C8E8'], ['Baby Pink', '#F4C1CF'], ['Peach', '#F6C7A6'], ['Pastel Yellow', '#F7EBA6'], ['Sea Foam', '#A9D9C8'], ['Beige', '#E9D9BE'], ['Off White', '#F6F1E7'], ['Yellow', '#F2D75C']];

  // Kit price: discount only when complete, rounded down to whole rupees.
  const kitPrice = (parts, complete) => { const total = complete ? Math.floor(parts * (1 - DISCOUNT)) : parts; return { parts, total, save: parts - total }; };
  console.assert(kitPrice(990, true).total === 841 && kitPrice(990, true).save === 149 && kitPrice(910, false).total === 910, 'kitPrice');

  const state = { sel: { yarn: null, handles: null, mat: null, rings: null, hook: null }, colour: null, qty: 4, current: 'yarn' };
  const step = (k) => STEPS.find((s) => s.key === k);
  const opt = (k) => state.sel[k] && step(k).options.find((o) => o.id === state.sel[k]);
  const isDone = (k) => !!state.sel[k] && (k !== 'yarn' || !!state.colour);
  const partPrice = (k) => opt(k).price * (k === 'yarn' ? state.qty : 1);
  const doneKeys = () => STEPS.map((s) => s.key).filter(isDone);
  const missing = () => STEPS.filter((s) => !isDone(s.key));
  const partsTotal = () => doneKeys().reduce((n, k) => n + partPrice(k), 0);
  const label = (k) => (k === 'yarn' ? `${opt(k).short}, ${state.colour} × ${state.qty}` : opt(k).label);
  const lineDesk = (k) => (k === 'yarn' ? `${opt(k).name.split(',')[0]} · ${state.colour} · ${state.qty} balls · ${inr(partPrice(k))}` : `${opt(k).line || opt(k).label} · ${inr(partPrice(k))}`);
  const lineMob = (k) => (k === 'yarn' ? `${opt(k).short} · ${state.colour} · ${state.qty} balls · ${inr(partPrice(k))}` : lineDesk(k));

  // What adding the one missing part would cost, for the nudge box.
  function suggestion(s) {
    if (s.key === 'yarn') {
      const o = opt('yarn') || step('yarn').options[0];
      const price = o.price * state.qty;
      return { price, text: state.sel.yarn ? `Pick a colour for your ${o.short} yarn (${inr(price)})` : `Add ${state.qty} balls of ${o.short} yarn (${inr(price)})` };
    }
    const o = s.options.find((x) => x.id === s.suggest);
    return { price: o.price, text: `${s.nudge} (${inr(o.price)})` };
  }

  /* ---------- Build the step cards once ---------- */
  const stepsEl = document.querySelector('[data-steps]');
  const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  stepsEl.innerHTML = STEPS.map((s, i) => `
    <section class="step" id="step-${s.key}" data-step="${s.key}" aria-labelledby="step-${s.key}-name">
      <div class="step__head">
        <span class="circle" data-circle aria-hidden="true">${i + 1}</span>
        <div class="step__title">
          <h2 class="step__name" id="step-${s.key}-name" tabindex="-1">${esc(s.title)}</h2>
          <p class="step__line" data-line></p>
        </div>
        <button class="step__change" type="button" data-change hidden>Change<span class="vh"> ${esc(s.title)}</span></button>
      </div>
      <div class="opts ${s.options.length === 4 ? 'opts--4' : ''}" role="group" aria-label="${esc(s.title)} options">
        ${s.options.map((o) => `
          <button class="opt" type="button" aria-pressed="false" data-opt="${o.id}">
            <img class="opt__img" src="${IMG}${o.img}" alt="" loading="lazy">
            <span class="opt__name"><span class="only-desk">${esc(o.name)}</span><span class="only-mob">${esc(o.short)}</span></span>
            <span class="opt__row only-desk"><span class="opt__sub">${esc(o.sub)}</span><span class="opt__right">${s.key === 'yarn' ? esc(o.right) : inr(o.price)}</span></span>
            <span class="opt__price only-mob">${inr(o.price)}</span>
            <span class="opt__badge t-label" aria-hidden="true">✓ Selected</span>
          </button>`).join('')}
      </div>
      ${s.key === 'yarn' ? `
      <p class="colour-label t-nav"><span class="c-muted">Colour:</span><span data-colour-name>choose one</span></p>
      <div class="swatches" role="group" aria-label="Yarn colour">
        ${COLOURS.map(([n, c]) => `<button class="sw" type="button" aria-pressed="false" aria-label="${n}" title="${n}" data-colour="${n}" style="--c:${c}"></button>`).join('')}
      </div>
      <div class="qty-row">
        <div class="qty"><button type="button" data-qty="-1" aria-label="One ball fewer">−</button><output data-qty-val aria-live="polite">4</output><button type="button" data-qty="1" aria-label="One ball more">+</button></div>
        <p class="t-small c-muted">balls · 4 recommended for a medium bag</p>
      </div>` : ''}
    </section>`).join('');

  document.querySelector('[data-chips]').innerHTML = STEPS.map((s, i) => `
    <button class="chip" type="button" data-chip="${s.key}"><span class="circle" data-circle aria-hidden="true">${i + 1}</span>${esc(s.chip || s.title)}</button>`).join('');

  /* ---------- Render ---------- */
  function render() {
    const done = doneKeys();
    const n = done.length;
    const complete = n === 5;
    const miss = missing();
    const price = kitPrice(partsTotal(), complete);
    const pct = (n / 5) * 100 + '%';

    document.querySelectorAll('.bar__fill').forEach((b) => { b.style.width = pct; });
    document.querySelectorAll('[role=progressbar]').forEach((b) => b.setAttribute('aria-valuenow', n));
    document.querySelector('[data-count-text]').textContent = n;

    const hint = document.querySelector('[data-hint]');
    hint.textContent = complete ? 'Kit complete · 15% off' : miss.length === 1 ? `${miss[0].add} to save 15%` : 'Complete all 5 parts to save 15%';
    hint.classList.toggle('is-complete', complete);

    // Step cards
    STEPS.forEach((s) => {
      const el = document.getElementById('step-' + s.key);
      const d = isDone(s.key);
      el.classList.toggle('is-current', state.current === s.key);
      const circle = el.querySelector('[data-circle]');
      circle.classList.toggle('is-done', d);
      circle.textContent = d ? '✓' : STEPS.indexOf(s) + 1;
      const line = el.querySelector('[data-line]');
      line.className = 'step__line' + (d ? ' is-done' : state.current === s.key ? ' is-cta' : '');
      if (d) line.innerHTML = `<span class="only-desk">${esc(lineDesk(s.key))}</span><span class="only-mob">${esc(lineMob(s.key))}</span>`;
      else if (s.key === 'yarn' && state.sel.yarn) line.textContent = 'Now pick a colour below';
      else if (s.key === 'yarn' && state.colour) line.textContent = 'Now pick a yarn type';
      else line.textContent = s.prompt + (miss.length === 1 ? ' to complete your kit' : '');
      el.querySelector('[data-change]').hidden = !d;
      el.querySelectorAll('[data-opt]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.opt === state.sel[s.key])));
    });
    document.querySelectorAll('[data-colour]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.colour === state.colour)));
    document.querySelector('[data-colour-name]').textContent = state.colour || 'choose one';
    document.querySelector('[data-qty-val]').textContent = state.qty;
    document.querySelector('[data-qty="-1"]').disabled = state.qty <= 1;

    // Intro chips
    document.querySelectorAll('[data-chip]').forEach((c, i) => {
      const k = c.dataset.chip, d = isDone(k);
      c.classList.toggle('is-current', state.current === k);
      const circle = c.querySelector('[data-circle]');
      circle.classList.toggle('is-done', d);
      circle.textContent = d ? '✓' : i + 1;
    });

    // Summary card
    const prog = document.querySelector('[data-kit-progress]');
    prog.textContent = complete ? '5 of 5 parts · kit complete' : `${n} of 5 parts added`;
    prog.className = 't-small ' + (complete ? 'c-sage' : 'c-muted');
    document.querySelector('[data-kit-rows]').innerHTML = STEPS.map((s) => (isDone(s.key)
      ? `<div class="krow"><img class="krow__img" src="${IMG}${opt(s.key).img}" alt=""><p class="krow__label">${esc(label(s.key))}</p><p class="krow__price">${inr(partPrice(s.key))}</p></div>`
      : `<div class="krow is-empty"><span class="krow__img krow__img--empty"></span><p class="krow__label">${esc(s.chip || s.title)}: not added yet</p><p class="krow__price">—</p></div>`)).join('');
    document.querySelector('[data-parts-total]').textContent = inr(price.parts);
    const disc = document.querySelector('[data-discount-row]');
    disc.classList.toggle('is-unlocked', complete);
    disc.innerHTML = complete
      ? `<p class="t-small">Kit discount (15%)</p><p class="t-price">− ${inr(price.save)}</p>`
      : `<p class="t-small c-muted">Kit discount (15%) · locked</p><p class="t-small c-accent">${miss.length === 1 ? miss[0].add : `${miss.length} parts to go`}</p>`;
    document.querySelector('[data-total]').textContent = inr(price.total);

    const note = document.querySelector('[data-note]');
    note.classList.toggle('is-saved', complete);
    let saveIfDone = 0;
    if (complete) note.textContent = `Kit discount unlocked. You save ${inr(price.save)}.`;
    else if (miss.length === 1) {
      const sug = suggestion(miss[0]);
      const after = kitPrice(price.parts + sug.price, true);
      saveIfDone = after.save;
      note.textContent = `${sug.text} and your kit drops to ${inr(after.total)}. You save ${inr(after.save)}.`;
    } else note.textContent = n === 0 ? 'Pick all 5 parts to unlock 15% off your whole kit.' : `Add ${miss.length} more parts to unlock 15% off your whole kit.`;

    // Buttons (desktop summary + mobile bar)
    const btnText = complete ? `Add kit to cart · ${inr(price.total)}` : `Add parts to cart · ${inr(price.parts)}`;
    document.querySelectorAll('[data-add]').forEach((b) => { b.textContent = btnText; b.disabled = n === 0; });

    // Mobile sticky bar
    document.querySelector('[data-mbar-title]').textContent = `${n} of 5 parts · ${inr(price.total)}`;
    const mh = document.querySelector('[data-mbar-hint]');
    mh.textContent = complete ? `Kit complete · you save ${inr(price.save)}` : miss.length === 1 ? `${miss[0].add} to save ${inr(saveIfDone)}` : 'Complete all 5 parts to save 15%';
    mh.classList.toggle('is-complete', complete);
    pinSide();
  }

  // The summary column is taller than many laptop screens: stick it by its bottom edge so the add button stays reachable.
  const side = document.querySelector('.bb__side');
  const pinSide = () => { side.style.top = Math.min(109, innerHeight - side.offsetHeight - 16) + 'px'; };
  window.addEventListener('resize', pinSide);

  /* ---------- Navigation between steps ---------- */
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function goTo(k) {
    state.current = k;
    render();
    if (!k) return;
    const el = document.getElementById('step-' + k);
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    el.querySelector('.step__name').focus({ preventScroll: true });
  }
  // After a pick: move on to the first unfinished step from the top (stay put when the kit is complete).
  function afterPick(k, wasDone) {
    if (isDone(k) && (!wasDone || state.current === k)) {
      const next = missing()[0];
      if (next) goTo(next.key); else { state.current = null; render(); }
    } else render();
  }

  stepsEl.addEventListener('click', (e) => {
    const el = e.target.closest('[data-opt], [data-colour], [data-qty], [data-change]');
    if (!el) return;
    const k = el.closest('[data-step]').dataset.step;
    const wasDone = isDone(k);
    if (el.dataset.opt) { state.sel[k] = el.dataset.opt; afterPick(k, wasDone); }
    else if (el.dataset.colour) { state.colour = el.dataset.colour; afterPick(k, wasDone); }
    else if (el.dataset.qty) { state.qty = Math.max(1, state.qty + Number(el.dataset.qty)); render(); }
    else goTo(k); // Change
  });
  document.querySelector('[data-chips]').addEventListener('click', (e) => { const c = e.target.closest('[data-chip]'); if (c) goTo(c.dataset.chip); });

  /* ---------- Add to cart ---------- */
  document.querySelectorAll('[data-add]').forEach((b) => b.addEventListener('click', () => {
    const done = doneKeys();
    if (!done.length) return;
    const complete = done.length === 5;
    const price = kitPrice(partsTotal(), complete);
    const key = done.map((k) => `${k}:${state.sel[k]}${k === 'yarn' ? `:${state.colour}:${state.qty}` : ''}`).join('|');
    let h = 0; for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    Cart.add({
      id: 'builder-crochet-bag-' + h.toString(36),
      title: 'Crochet bag kit (your build)',
      variant: complete ? 'All 5 parts · 15% off' : `${done.length} of 5 parts`,
      price: price.total,
      compareAt: complete ? price.parts : undefined,
      qty: 1,
      img: IMG + 'kit-intro.jpg',
      url: 'builder.html',
      parts: done.map((k) => ({ title: label(k), price: partPrice(k) })),
    });
  }));

  document.querySelector('[data-whatsapp]').addEventListener('click', () => toast('In the real shop this opens a WhatsApp chat with Threads & More.'));

  render();
})();
