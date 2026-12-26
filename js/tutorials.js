/* Tutorials & Patterns listing: category filter, colourway pills, backpack kit to cart,
   and the "only the backpack is set up" toast for every other tutorial. */
(function () {
  const ONLY = 'Only the Granny square backpack is set up in this test.';

  document.addEventListener('click', (e) => {
    const soon = e.target.closest('[data-only-backpack]');
    if (soon) { e.preventDefault(); toast(ONLY); return; }

    const chip = e.target.closest('[data-filter]');
    if (chip) return filter(chip.dataset.filter);

    const way = e.target.closest('[data-way]');
    if (way) {
      way.parentElement.querySelectorAll('[data-way]').forEach((b) => {
        b.classList.toggle('is-on', b === way);
        b.setAttribute('aria-pressed', b === way);
      });
      const name = way.closest('.proj').querySelector('[data-way-name]');
      if (name) name.textContent = way.dataset.way;
      return;
    }

    if (e.target.closest('[data-add-kit]')) {
      const way = document.querySelector('[data-kit="backpack"] .way.is-on').dataset.way;
      // Same line item as the standard kit on tutorial.html (video is a fixed part of the kit since the 25 Dec call).
      const cols = { Sunset: ['Baby Pink', 'Peach', 'Lemon', 'Off White'], Lagoon: ['Sky Blue', 'Mint', 'Cobalt', 'Off White'], Berry: ['Plum', 'Rose', 'Lilac', 'Off White'] }[way] || ['Baby Pink', 'Peach', 'Lemon', 'Off White'];
      const yarnQty = [2, 1, 1, 2];
      Cart.add({
        id: 'tutorial-granny-backpack-' + way.toLowerCase() + '-standard',
        title: 'Granny square backpack kit',
        variant: way + ' colourway',
        price: 1189,
        qty: 1,
        img: 'assets/img/tutorials/backpack.jpg',
        url: 'tutorial.html',
        parts: [
          ...cols.map((c, i) => ({ title: `Shilpa Summer Lite 12 Ply, 75 g, ${c} × ${yarnQty[i]}`, price: 140 * yarnQty[i] })),
          { title: 'Magnetic bag clasp, Gold', price: 120 },
          { title: 'Crochet hook, 4 mm', price: 80 },
          { title: 'Full video tutorial, 42 min', price: 149, locked: true },
        ],
      });
    }
  });

  function filter(cat) {
    document.querySelectorAll('[data-filter]').forEach((c) => {
      const on = c.dataset.filter === cat;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', on);
    });
    document.querySelectorAll('main [data-cat]').forEach((el) => { el.hidden = cat !== 'all' && el.dataset.cat !== cat; });
    // Hide a "More projects" block when none of its cards match.
    document.querySelectorAll('[data-more]').forEach((s) => { s.hidden = !s.querySelector('[data-cat]:not([hidden])'); });
    // offsetParent is null for anything not rendered (hidden, or only-desk/only-mob at this width).
    const shown = [...document.querySelectorAll('main [data-cat]')].some((el) => el.offsetParent !== null);
    document.querySelector('[data-empty]').hidden = shown;
  }
})();
