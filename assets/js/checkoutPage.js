import { PRODUCTS } from './data.js';
import { getCart, clearCart } from './cart.js';
import { readJSON, writeJSON, uid } from './storage.js';
import { setActiveNav, setupMobileMenu, setupThemeSwitcher, setupHeaderSearch, setCartBadge, renderUserChip, fmtMoney, toast, requireAuth, getSession } from './common.js';
import { ensureSeedUsers } from './auth.js';

function getOrders() {
  return readJSON('orders', []);
}

function setOrders(orders) {
  writeJSON('orders', orders);
}

function totals(cart) {
  let subtotal = 0;
  const lines = [];
  cart.items.forEach((it) => {
    const p = PRODUCTS.find((x) => x.id === it.productId);
    if (!p) return;
    const lineTotal = p.price * it.qty;
    subtotal += lineTotal;
    lines.push({ productId: p.id, title: p.title, qty: it.qty, unit: p.price, lineTotal });
  });
  const shipping = cart.items.length ? 6 : 0;
  const total = subtotal + shipping;
  return { lines, shipping, total };
}

function renderSummary() {
  const cart = getCart();
  const { lines, total } = totals(cart);

  const wrap = document.getElementById('orderLines');
  wrap.innerHTML = lines
    .map(
      (l) => `
      <div class="row space" style="margin-bottom:8px">
        <div style="color:var(--muted)">${l.title} × ${l.qty}</div>
        <div>${fmtMoney(l.lineTotal)}</div>
      </div>
    `
    )
    .join('');

  document.getElementById('orderTotal').textContent = fmtMoney(total);

  if (!lines.length) {
    toast('Cart is empty', 'Add items before checkout.');
    setTimeout(() => (location.href = 'products.html'), 700);
  }
}

function init() {
  ensureSeedUsers();
  setActiveNav();
  setupMobileMenu();
  setupThemeSwitcher();
  setupHeaderSearch();
  setCartBadge();
  renderUserChip();

  const session = getSession();
  if (!session?.userId) {
    requireAuth('auth.html');
    return;
  }

  const cart = getCart();
  const { lines, shipping, total } = totals(cart);

  const form = document.getElementById('checkoutForm');
  const email = document.getElementById('shipEmail');
  email.value = session.email || '';

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const order = {
      id: uid(),
      userId: session.userId,
      createdAt: Date.now(),
      lines,
      shipping,
      total,
      shippingInfo: {
        name: document.getElementById('shipName').value,
        email: document.getElementById('shipEmail').value,
        address: document.getElementById('shipAddress').value
      },
      notes: document.getElementById('notes').value
    };

    const orders = getOrders();
    orders.unshift(order);
    setOrders(orders);
    clearCart();
    setCartBadge();
    toast('Order placed', `Order #${order.id.slice(-6)} confirmed.`);
    setTimeout(() => (location.href = 'index.html'), 900);
  });

  renderSummary();
}

init();
