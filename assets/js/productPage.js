import { PRODUCTS } from './data.js';
import { addToCart } from './cart.js';
import { getSimilar } from './recommend.js';
import {
  setActiveNav,
  setupMobileMenu,
  setupThemeSwitcher,
  setupHeaderSearch,
  setCartBadge,
  renderUserChip,
  fmtMoney,
  toast,
  bumpTrending,
  pushHistory,
  getSession
} from './common.js';
import { getOrCreateThread } from './messages.js';
import { ensureSeedUsers } from './auth.js';
import { toggleWishlist, setWishlistButtonState } from './wishlist.js';

function getId() {
  const url = new URL(location.href);
  return url.searchParams.get('id');
}

function card(p) {
  const img = p.images?.[0] || '';
  return `
    <a class="card" href="product.html?id=${encodeURIComponent(p.id)}">
      <div class="thumb"><img alt="" src="${img}" loading="lazy" /></div>
      <div class="content">
        <div class="title">${p.title}</div>
        <div class="meta">
          <span>${p.category}</span>
          <span class="price">${fmtMoney(p.price, p.currency)}</span>
        </div>
      </div>
    </a>
  `;
}

function render(p) {
  document.title = `Vyre — ${p.title}`;
  document.getElementById('title').textContent = p.title;
  const crumb = document.getElementById('crumbTitle');
  if (crumb) crumb.textContent = p.title;
  document.getElementById('categoryPill').textContent = p.category;
  document.getElementById('tags').textContent = p.tags.map((t) => `#${t}`).join(' ');
  document.getElementById('price').textContent = fmtMoney(p.price, p.currency);
  document.getElementById('seller').textContent = `${p.seller.name} • ${p.seller.location}`;
  document.getElementById('desc').textContent = p.description;

  document.getElementById('sellerName').textContent = p.seller.name;
  document.getElementById('sellerLoc').textContent = p.seller.location;
  document.getElementById('sellerRating').textContent = `★ ${p.seller.rating}`;

  const main = document.getElementById('mainImg');
  main.src = p.images?.[0] || '';

  const thumbs = document.getElementById('thumbRow');
  thumbs.innerHTML = (p.images || [])
    .map(
      (src) =>
        `<button class="icon-btn" type="button" data-src="${src}" style="width:56px;height:56px;border-radius:14px;overflow:hidden"><img alt="" src="${src}" /></button>`
    )
    .join('');

  thumbs.querySelectorAll('button[data-src]').forEach((b) => {
    b.addEventListener('click', () => {
      main.src = b.getAttribute('data-src');
    });
  });

  document.getElementById('addBtn').addEventListener('click', () => {
    addToCart(p.id, 1);
    setCartBadge();
  });

  const wishBtn = document.getElementById('wishBtn');
  if (wishBtn) {
    setWishlistButtonState(wishBtn, p.id);
    wishBtn.addEventListener('click', () => {
      toggleWishlist(p.id);
      setWishlistButtonState(wishBtn, p.id);
    });
  }

  document.getElementById('msgBtn').addEventListener('click', () => {
    const session = getSession();
    if (!session?.userId) {
      toast('Login required', 'Please login to message sellers.');
      location.href = 'auth.html';
      return;
    }
    const sellerId = p.seller?.id || 'u_seller';
    const buyerId = session.role === 'buyer' ? session.userId : 'u_buyer';

    if (session.role === 'seller' && session.userId === sellerId) {
      toast('This is your listing', 'Switch to a buyer account to start a buyer-seller chat.');
      return;
    }

    const thread = getOrCreateThread({ productId: p.id, buyerId, sellerId });
    location.href = `messages.html?thread=${encodeURIComponent(thread.id)}`;
  });

  const rec = getSimilar(p.id, 6);
  document.getElementById('recGrid').innerHTML = rec.map(card).join('');

  bumpTrending(p.id);
  pushHistory(p.id);
}

function init() {
  ensureSeedUsers();
  setActiveNav();
  setupMobileMenu();
  setupThemeSwitcher();
  setupHeaderSearch();
  setCartBadge();
  renderUserChip();

  const id = getId();
  const p = PRODUCTS.find((x) => x.id === id) || PRODUCTS[0];
  render(p);
}

init();
