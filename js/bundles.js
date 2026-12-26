/* Bundles listing: renders the ready-made cards and project tiles, wires cart + filters. */
(function () {
  const IMG = 'assets/img/bundles/';
  const SOON_BUNDLE = 'Only the Crochet bag bundle page is set up in this test.';
  const SOON_BUILDER = 'Only the crochet bag builder is set up in this test.';

  // Parts in each bundle add up to its compare-at price (prices are placeholders from the Figma).
  const BUNDLES = [
    { id: 'bundle-crochet-bag-ready-sunset', title: 'Crochet bag bundle', mob: 'Crochet bag bundle', img: 'crochet-bag.jpg', chip: 'butter',
      chips: ['Yarn × 6', 'Handles', 'Bag base', 'Rings', 'Hook'], line: 'Yarn × 6 · handles · base · rings · hook',
      price: 841, compareAt: 990, variant: 'Ready-made · Sunset', live: true,
      parts: [['Shilpa Summer Lite 12 Ply, 75 g, Baby Pink × 6', 600], ['Leather bag handles, brown (pair, 40 cm)', 180], ['Bag base mat, small (26 × 10 cm)', 60], ['Wooden rings WR1, natural × 2', 70], ['Crochet hook 4 mm', 80]] },
    { id: 'bundle-amigurumi-ready', title: 'Amigurumi starter bundle', mob: 'Amigurumi starter', img: 'amigurumi-giraffe.jpg', chip: 'blush',
      chips: ['Yarn × 4', 'Toy filling', 'Safety eyes', 'Hook'], line: 'Yarn × 4 · filling · eyes · hook',
      price: 527, compareAt: 620,
      parts: [['Cotton yarn, assorted × 4', 400], ['Toy filling, 250 g', 100], ['Safety eyes 10 mm (5 pairs)', 40], ['Crochet hook 3 mm', 80]] },
    { id: 'bundle-chunky-blanket-ready', title: 'Chunky blanket bundle', mob: 'Chunky blanket', img: 'chunky-blanket.jpg', chip: 'mint',
      chips: ['Plush yarn × 5', 'Hook 8 mm', 'Markers'], line: 'Plush yarn × 5 · hook · markers',
      price: 1190, compareAt: 1400,
      parts: [['Plush blanket yarn × 5', 1150], ['Crochet hook 8 mm', 150], ['Stitch markers (10)', 100]] },
    { id: 'bundle-beginner-ready', title: 'Beginner crochet bundle', mob: 'Beginner crochet', img: 'beginner-hooks.jpg', chip: 'lavender',
      chips: ['Cotton yarn × 3', 'Hook set', 'Markers', 'Needle'], line: 'Yarn × 3 · hook set · markers',
      price: 595, compareAt: 700,
      parts: [['Cotton yarn × 3', 360], ['Crochet hook set (5)', 220], ['Stitch markers (10)', 60], ['Darning needle', 60]] },
    { id: 'bundle-beaded-bag-ready', title: 'Beaded bag bundle', mob: 'Beaded bag bundle', img: 'beaded-bag.png', chip: 'peach',
      chips: ['Yarn × 4', 'Bead handles', 'Base', 'Hook'], line: 'Yarn × 4 · bead handles · base',
      price: 764, compareAt: 899,
      parts: [['Bag yarn × 4', 480], ['Wooden bead handles (pair)', 250], ['Bag base, medium', 89], ['Crochet hook 4 mm', 80]] },
    { id: 'bundle-leather-tote-ready', title: 'Leather handle tote bundle', mob: 'Leather tote bundle', img: 'leather-handle.png', chip: 'sky',
      chips: ['Yarn × 5', 'Leather handles', 'Base', 'Rings'], line: 'Yarn × 5 · handles · base · rings',
      price: 1019, compareAt: 1199,
      parts: [['Bag yarn × 5', 750], ['Leather handles, brown (pair)', 300], ['Bag base, large', 89], ['Metal rings (2)', 60]] },
  ];

  const TILES = [
    ['bags', 'Bags', 'Granny square backpack', 'Yarn · straps · zip · hook', 'tile-granny-backpack.jpg'],
    ['bags', 'Bags', 'Granny pouch', 'Yarn · zip · lining · hook', 'crochet-bag.jpg', true], // the crochet bag builder
    ['bags', 'Bags', 'Beaded handle bag', 'Yarn · bead handles · base · hook', 'beaded-bag.png'],
    ['bags', 'Bags', 'Leather handle tote', 'Yarn · handles · base · rings', 'leather-handle.png'],
    ['toys', 'Toys', 'Giraffe twins', 'Yarn · filling · eyes · hook', 'amigurumi-giraffe.jpg'],
    ['toys', 'Toys', 'Teddy bear', 'Yarn · filling · eyes · hook', 'tile-teddy-bear.jpg'],
    ['home', 'Home decor', 'Round rug', 'Chunky yarn · hook', 'tile-round-rug.jpg'],
    ['home', 'Home decor', 'Plush blanket', 'Plush yarn · hook · markers', 'chunky-blanket.jpg'],
    ['wear', 'Wearables', 'Striped summer top', 'Yarn · hook · markers', 'tile-striped-top.jpg'],
    ['wear', 'Wearables', 'Granny triangle shawl', 'Yarn · hook · needle', 'tile-granny-shawl.jpg'],
  ];

  const fmt = (n) => inr(n);
  const link = (b, cls, inner) => b.live
    ? `<a class="${cls}" href="bundle.html">${inner}</a>`
    : `<a class="${cls}" href="#" data-soon-bundle>${inner}</a>`;

  document.querySelector('[data-ready-grid]').innerHTML = BUNDLES.map((b, i) => `
    <article class="bn-card">
      ${link(b, 'bn-card__img', `<img src="${IMG + b.img}" alt="${b.title}">`)}
      <div class="bn-card__body">
        <p class="bn-badge t-label"><span class="only-desk">Ready-made · </span>Save 15%</p>
        <h3 class="bn-card__title">${link(b, '', `<span class="only-desk">${b.title}</span><span class="only-mob">${b.mob}</span>`)}</h3>
        <div class="bn-chips t-small only-desk">${b.chips.map((c) => `<span style="background:var(--${b.chip})">${c}</span>`).join('')}</div>
        <p class="bn-card__parts only-mob">${b.line}</p>
        <div class="bn-colour t-small c-muted">
          <span class="only-desk">Colour:</span>
          ${[1, 2, 3].map((s) => `<img class="only-desk" src="${IMG}swatch-${i + 1}-${s}.svg" alt=""><img class="only-mob" src="${IMG}swatch-m-${i + 1}-${s}.svg" alt="">`).join('')}
          <span class="only-desk">+ 5 more</span><span class="only-mob">+5</span>
        </div>
        <div class="bn-price">
          <span class="bn-price__now">${fmt(b.price)}</span>
          <s class="t-small">${fmt(b.compareAt)}</s>
          <span class="t-small c-muted only-desk">for the full bundle</span>
        </div>
        <div class="bn-actions">
          <button class="btn btn--primary" data-add="${i}"><span class="only-desk">Add bundle to cart</span><span class="only-mob">Add to cart</span></button>
          <a class="btn btn--outline" href="${b.live ? 'builder.html' : '#'}"${b.live ? '' : ' data-soon-bundle'}>Customise</a>
          <a class="bn-customise-link t-button" href="${b.live ? 'builder.html' : '#'}"${b.live ? '' : ' data-soon-bundle'}>Customise</a>
        </div>
      </div>
    </article>`).join('');

  document.querySelector('[data-tile-grid]').innerHTML = TILES.map(([cat, catLabel, title, sub, img, live]) => `
    <a class="bn-tile" href="${live ? 'builder.html' : '#'}" data-cat="${cat}"${live ? '' : ' data-soon-builder'}>
      <img src="${IMG + img}" alt="">
      <span class="bn-tile__cat">${catLabel}</span>
      <span class="bn-tile__title">${title}</span>
      <span class="bn-tile__sub">${sub}</span>
      <span class="bn-tile__cta t-button">Build this bundle →</span>
    </a>`).join('');

  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const b = BUNDLES[add.dataset.add];
      Cart.add({
        id: b.id, title: b.title, variant: b.variant || 'Ready-made', price: b.price, compareAt: b.compareAt, qty: 1,
        img: IMG + b.img, url: b.live ? 'bundle.html' : undefined,
        parts: b.parts.map(([title, price]) => ({ title, price })),
      });
      return;
    }
    if (e.target.closest('[data-soon-bundle]')) { e.preventDefault(); toast(SOON_BUNDLE); return; }
    if (e.target.closest('[data-soon-builder]')) { e.preventDefault(); toast(SOON_BUILDER); return; }
    const chip = e.target.closest('[data-filter]');
    if (chip) {
      document.querySelectorAll('[data-filter]').forEach((c) => { const on = c === chip; c.classList.toggle('is-on', on); c.setAttribute('aria-pressed', on); });
      document.querySelectorAll('.bn-tile').forEach((t) => { t.hidden = chip.dataset.filter !== 'all' && t.dataset.cat !== chip.dataset.filter; });
    }
  });
})();
