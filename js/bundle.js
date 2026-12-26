/* Ready-made Crochet bag bundle page */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const IMG = 'assets/img/bundle/';
  const BASE = 841, COMPARE = 990, HOOK = 80, SPARE = 150;
  const WAYS = {
    sunset: { name: 'Sunset', yarn: 'Baby Pink' },
    lagoon: { name: 'Lagoon', yarn: 'Sky Blue' },
    berry: { name: 'Berry', yarn: 'Plum' },
  };
  const state = { colour: 'sunset', qty: 1, nohook: false, spare: false };

  // Gallery: desktop thumbnails, mobile swipe + dots
  const track = $('[data-track]');
  const slides = $$('img', track);
  const thumbs = $$('.gal__thumb');
  const dots = $$('[data-dots] button');
  const show = (i) => {
    slides.forEach((s, n) => s.classList.toggle('is-active', n === i));
    thumbs.forEach((t, n) => t.classList.toggle('is-active', n === i));
    dots.forEach((d, n) => d.classList.toggle('is-active', n === i));
  };
  thumbs.forEach((t, i) => t.addEventListener('click', () => show(i)));
  dots.forEach((d, i) => d.addEventListener('click', () => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' })));
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    dots.forEach((d, n) => d.classList.toggle('is-active', n === i));
  }, { passive: true });

  // Price depends on the two options; qty multiplies the button label
  const unit = () => BASE - (state.nohook ? HOOK : 0) + (state.spare ? SPARE : 0);
  const compare = () => COMPARE - (state.nohook ? HOOK : 0) + (state.spare ? SPARE : 0);
  const render = () => {
    const w = WAYS[state.colour];
    $('[data-colour-label]').textContent = w.name;
    $('[data-colour-desc]').textContent = `${w.name}: ${w.yarn} yarn with brown leather handles and natural wooden rings. Swap any part with Customise.`;
    $('[data-yarn-name]').textContent = w.yarn;
    $('[data-yarn-dot]').src = `${IMG}dot-yarn-${state.colour}.svg`;
    $('[data-yarn-dots]').src = `${IMG}m-yarn-dots-${state.colour}.svg`;
    $$('.way__opt').forEach((b) => { const on = b.dataset.colour === state.colour; b.classList.toggle('is-active', on); b.setAttribute('aria-checked', on); });
    $('[data-price]').textContent = inr(unit());
    $('[data-compare]').textContent = inr(compare());
    $('[data-save]').textContent = inr(compare() - unit());
    $('[data-add-price]').textContent = inr(unit() * state.qty);
    $('[data-qty-val]').textContent = state.qty;
    $('[data-hook-row]').classList.toggle('is-removed', state.nohook);
  };

  $$('.way__opt').forEach((b) => b.addEventListener('click', () => { state.colour = b.dataset.colour; render(); }));
  $$('[data-opt]').forEach((c) => c.addEventListener('change', () => { state[c.dataset.opt] = c.checked; render(); }));
  $$('[data-qty]').forEach((b) => b.addEventListener('click', () => { state.qty = Math.max(1, Math.min(10, state.qty + Number(b.dataset.qty))); render(); }));

  const item = () => {
    const w = WAYS[state.colour];
    const parts = [
      // Matches the parts listed on the page; placeholder prices add up to ₹990 with the hook.
      { title: `Shilpa Summer Lite 12 Ply, 75 g, ${w.yarn || w.name} × 6`, price: 600 },
      { title: 'Leather bag handles, brown (pair, 40 cm)', price: 180 },
      { title: 'Bag base mat, small (26 × 10 cm)', price: 60 },
      { title: 'Wooden rings WR1, natural × 2', price: 70 },
    ];
    if (!state.nohook) parts.push({ title: 'Crochet hook 4 mm', price: 80 });
    if (state.spare) parts.push({ title: `Spare ball, ${w.name}`, price: 150 });
    // Options change the contents, so they get their own cart line
    const id = `bundle-crochet-bag-ready-${state.colour}${state.nohook ? '-nohook' : ''}${state.spare ? '-spare' : ''}`;
    return { id, title: 'Crochet bag bundle', variant: `Ready-made · ${w.name}`, price: unit(), compareAt: compare(), qty: state.qty, img: `${IMG}photo-bag.png`, url: 'bundle.html', parts };
  };
  $('[data-add]').addEventListener('click', () => Cart.add(item()));
  $('[data-buy]').addEventListener('click', () => { Cart.add(item(), { silent: true }); location.href = 'cart.html'; });

  $$('[data-card]').forEach((c) => c.addEventListener('click', () => toast('Only the Crochet bag bundle page is set up in this test.')));

  render();
})();
