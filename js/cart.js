/* Shared cart for the prototype. Stored in localStorage so it survives page changes.
   Line item shape:
   { id, title, variant, price, compareAt?, qty, img, url?, parts?: [{title, price, locked?}], note? }
   price is the final unit price in rupees (number). parts lists what a kit/bundle contains. */
(function () {
  const KEY = 'tm-proto-cart';
  const subs = [];
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } };
  const write = (items) => { localStorage.setItem(KEY, JSON.stringify(items)); subs.forEach((fn) => fn(items)); };

  const Cart = {
    items: read,
    count: () => read().reduce((n, i) => n + i.qty, 0),
    subtotal: () => read().reduce((s, i) => s + i.price * i.qty, 0),
    savings: () => read().reduce((s, i) => s + ((i.compareAt || i.price) - i.price) * i.qty, 0),
    /** Add one line. Same id merges quantity. Opens the cart drawer unless opts.silent. */
    add(item, opts = {}) {
      const items = read();
      const found = items.find((i) => i.id === item.id);
      if (found) found.qty += item.qty || 1;
      else items.push({ qty: 1, ...item });
      write(items);
      if (!opts.silent) Cart.open();
    },
    setQty(id, qty) { write(read().map((i) => (i.id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0)); },
    remove(id) { write(read().filter((i) => i.id !== id)); },
    clear() { write([]); },
    onChange(fn) { subs.push(fn); },
    /** Open the drawer if the page has one (js/cart-drawer.js), otherwise go to the cart page. */
    open() {
      if (window.CartDrawer && window.matchMedia('(min-width: 900px)').matches) window.CartDrawer.open();
      else location.href = 'cart.html';
    },
  };
  window.addEventListener('storage', (e) => { if (e.key === KEY) subs.forEach((fn) => fn(read())); });
  window.Cart = Cart;
  window.inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
})();
