import { PRODUCTS } from './data.js';
import { getCart, updateQty, removeFromCart, clearCart } from './cart.js';
import { setActiveNav, setupMobileMenu, setupThemeSwitcher, setupHeaderSearch, setCartBadge, renderUserChip, fmtMoney, toast } from './common.js';
import { ensureSeedUsers } from './auth.js';

function lineRow(p, qty) {
  const img = p.images?.[0] || '';
  return `
    <div class="card" style="display:flex; gap:12px; padding:12px">
      <div style="width:90px; border-radius:14px; overflow:hidden; border:1px solid var(--border)">
        <img alt="" src="${img}" />
      </div>
      <div style="flex:1">
        <div style="display:flex; justify-content:space-between; gap:12px; align-items:flex-start; flex-wrap:wrap">
          <div>
            <div style="font-weight:800">${p.title}</div>
            <div style="color:var(--muted); font-size:13px">${p.category} • ${p.seller.name}</div>
          </div>
          <div style="font-weight:900">${fmtMoney(p.price, p.currency)}</div>
        </div>
        <div class="row wrap" style="margin-top:10px">
          <label class="pill">Qty
            <input class="input" style="width:90px; margin-left:8px" type="number" min="1" value="${qty}" data-qty="${p.id}" />
          </label>
          <a class="btn" href="product.html?id=${encodeURIComponent(p.id)}">View</a>
          <button class="btn danger" type="button" data-remove="${p.id}">Remove</button>
        </div>
      </div>
    </div>
  `;
}

function totals(cart) {
  let subtotal = 0;
  cart.items.forEach((it) => {
    const p = PRODUCTS.find((x) => x.id === it.productId);
    if (!p) return;
    subtotal += p.price * it.qty;
  });
  const shipping = cart.items.length ? 6 : 0;
  const total = subtotal + shipping;
  return { subtotal, shipping, total };
}

function render() {
  const cart = getCart();
  const empty = document.getElementById('cartEmpty');
  const list = document.getElementById('cartList');

  if (!cart.items.length) {
    empty.style.display = 'block';
    list.innerHTML = '';
  } else {
    empty.style.display = 'none';
    list.innerHTML = cart.items
      .map((it) => {
        const p = PRODUCTS.find((x) => x.id === it.productId);
        if (!p) return '';
        return lineRow(p, it.qty);
      })
      .join('');
  }

  list.querySelectorAll('input[data-qty]').forEach((inp) => {
    inp.addEventListener('change', () => {
      updateQty(inp.getAttribute('data-qty'), inp.value);
      render();
      setCartBadge();
    });
  });

  list.querySelectorAll('button[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      removeFromCart(btn.getAttribute('data-remove'));
      render();
      setCartBadge();
    });
  });

  const t = totals(cart);
  document.getElementById('subtotal').textContent = fmtMoney(t.subtotal);
  document.getElementById('shipping').textContent = fmtMoney(t.shipping);
  document.getElementById('total').textContent = fmtMoney(t.total);

  const checkoutBtn = document.getElementById('checkoutBtn');
  checkoutBtn.classList.toggle('btn', true);
  checkoutBtn.classList.toggle('primary', true);
  checkoutBtn.style.pointerEvents = cart.items.length ? 'auto' : 'none';
  checkoutBtn.style.opacity = cart.items.length ? '1' : '.5';
}

function init() {
  ensureSeedUsers();
  setActiveNav();
  setupMobileMenu();
  setupThemeSwitcher();
  setupHeaderSearch();
  setCartBadge();
  renderUserChip();

  document.getElementById('clearBtn').addEventListener('click', () => {
    clearCart();
    toast('Cart cleared', 'You can start fresh.');
    render();
    setCartBadge();
  });

  render();
}

init();
