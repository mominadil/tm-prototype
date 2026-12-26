/* Tutorial detail page: gallery, colourway, kit pricing, 10 s preview, add to cart. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Placeholder prices. Materials: 6 balls × ₹140 + clasp ₹120 + hook ₹80 = ₹1,040. Kit = materials + video ₹149 = ₹1,189.
  const YARN = 'Shilpa Summer Lite 12 Ply, 75 g';
  const BALL = 140, YARN_QTY = [2, 1, 1, 2], CLASP = 120, HOOK = 80, VIDEO = 149, SPARE = 150;
  const WAYS = {
    Sunset: [['Baby Pink', '#E8A0B4'], ['Peach', '#F2A65A'], ['Lemon', '#F4D06F'], ['Off White', '#F6EBDD']],
    Lagoon: [['Sky Blue', '#7FB7D9'], ['Mint', '#9FD8C8'], ['Cobalt', '#3D6FB6'], ['Off White', '#F6EBDD']],
    Berry: [['Plum', '#8E4E78'], ['Rose', '#D98BB1'], ['Lilac', '#C9B6E4'], ['Off White', '#F6EBDD']],
  };
  const state = { way: 'Sunset', qty: 1 };
  const on = (id) => $('#opt-' + id).checked;

  function parts() {
    const y = WAYS[state.way];
    const p = YARN_QTY.map((q, i) => ({ title: `${YARN}, ${y[i][0]} × ${q}`, price: BALL * q }));
    p.push({ title: 'Magnetic bag clasp, Gold', price: CLASP });
    if (!on('nohook')) p.push({ title: 'Crochet hook, 4 mm', price: HOOK });
    p.push({ title: 'Full video tutorial, 42 min', price: VIDEO, locked: true });
    if (on('pdf')) p.push({ title: 'Pattern PDF', price: 0 });
    if (on('spare')) p.push({ title: 'Spare ball', price: SPARE });
    return p;
  }
  const unit = () => parts().reduce((s, x) => s + x.price, 0);
  console.assert(unit() === 1189, 'default kit should cost ₹1,189');

  function render() {
    const u = unit();
    $('[data-price]').textContent = inr(u);
    $('[data-add]').textContent = `Add kit to cart · ${inr(u * state.qty)}`;
    $('[data-qty-val]').textContent = state.qty;
    $$('[data-part="hook"]').forEach((r) => { r.hidden = on('nohook'); });
    $('[data-items]').textContent = `${9 - on('nohook') + on('spare') + on('pdf')} items`;
    $('[data-credit]').textContent = inr((u - VIDEO) * 0.1 * state.qty); // shortcut: flat 10% of materials, real rate comes from the Club app
  }

  function setWay(name) {
    state.way = name;
    const y = WAYS[name];
    $$('[data-way]').forEach((b) => { const sel = b.dataset.way === name; b.classList.toggle('is-selected', sel); b.setAttribute('aria-checked', sel); });
    $('[data-way-name]').textContent = name;
    $('[data-way-desc]').textContent = `${name} uses ${y.slice(0, 3).map((c) => c[0]).join(', ')} and ${y[3][0]}. Want different shades? Swap any colour below.`;
    y.forEach(([label, hex], i) => {
      const row = $(`[data-yarn="${i}"]`);
      row.querySelector('.tp-dot').style.setProperty('--c', hex);
      row.querySelector('.tp-var span').textContent = label;
      $(`[data-yarn-dot="${i}"]`).style.setProperty('--c', hex);
    });
    render();
  }

  $$('[data-way]').forEach((b) => b.addEventListener('click', () => setWay(b.dataset.way)));
  $$('.tp-adjust input').forEach((c) => c.addEventListener('change', render));
  $$('[data-qty]').forEach((b) => b.addEventListener('click', () => { state.qty = Math.min(10, Math.max(1, state.qty + Number(b.dataset.qty))); render(); }));

  // Gallery: desktop thumbnails, mobile scroll-snap with dots.
  const main = $('[data-main-img]');
  $$('.tp-thumb').forEach((t) => t.addEventListener('click', () => {
    $$('.tp-thumb').forEach((x) => x.classList.toggle('is-active', x === t));
    main.src = t.dataset.src; main.alt = t.getAttribute('aria-label');
  }));
  const track = $('[data-track]');
  const dots = $$('[data-dots] button');
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    dots.forEach((d, j) => d.classList.toggle('is-active', i === j));
  }, { passive: true });
  dots.forEach((d, i) => d.addEventListener('click', () => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' })));

  // Simulated 10-second preview.
  const video = $('[data-video]'), fill = $('[data-vfill]'), time = $('[data-vtime]');
  let raf;
  $('[data-play]').addEventListener('click', () => {
    cancelAnimationFrame(raf);
    video.classList.remove('is-ended'); video.classList.add('is-playing');
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / 10000, 1);
      fill.style.width = p * 100 + '%';
      time.textContent = `0:${String(Math.floor(p * 10)).padStart(2, '0')} / 0:10`;
      if (p < 1) raf = requestAnimationFrame(tick);
      else { video.classList.remove('is-playing'); video.classList.add('is-ended'); }
    };
    raf = requestAnimationFrame(tick);
  });
  $('[data-get-kit]').addEventListener('click', () => {
    const btn = $('[data-add]');
    btn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    btn.classList.remove('is-flash');
    setTimeout(() => btn.classList.add('is-flash'), 450);
    setTimeout(() => btn.classList.remove('is-flash'), 2100);
  });

  // Cart.
  function item() {
    const flags = [on('nohook') && 'nohook', on('spare') && 'spare', on('pdf') && 'pdf'].filter(Boolean).join('-') || 'standard';
    return {
      id: `tutorial-granny-backpack-${state.way.toLowerCase()}-${flags}`,
      title: 'Granny square backpack kit',
      variant: `${state.way} colourway`,
      price: unit(), qty: state.qty,
      img: 'assets/img/tutorial/backpack.jpg', url: 'tutorial.html',
      parts: parts(),
    };
  }
  $('[data-add]').addEventListener('click', () => Cart.add(item()));
  $('[data-buy-now]').addEventListener('click', () => { Cart.add(item(), { silent: true }); location.href = 'cart.html'; });

  // Small prototype-only actions.
  const wish = $('[data-wish]');
  wish.addEventListener('click', () => {
    const saved = wish.getAttribute('aria-pressed') !== 'true';
    wish.setAttribute('aria-pressed', saved);
    wish.querySelector('img').src = `assets/img/tutorial/icon-heart${saved ? '-filled' : ''}.svg`;
    toast(saved ? 'Saved to your wishlist.' : 'Removed from your wishlist.');
  });
  $$('[data-swap]').forEach((b) => b.addEventListener('click', () => toast('Colour swap opens a colour picker in the real site.')));
  $('[data-change]').addEventListener('click', () => toast('PIN code check opens here in the real site.'));
  // Element listener runs before layout.js's document listener; stopPropagation swaps in this message.
  $$('.tp-card[data-soon]').forEach((c) => c.addEventListener('click', (e) => {
    e.preventDefault(); e.stopPropagation();
    toast('Only the Granny square backpack is set up in this test.');
  }));

  setWay('Sunset');
})();
