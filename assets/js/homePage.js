import { PRODUCTS } from './data.js';
import { getTrending } from './recommend.js';
import { setActiveNav, setupMobileMenu, setCartBadge, renderUserChip, fmtMoney, setupThemeSwitcher, setupHeaderSearch } from './common.js';
import { ensureSeedUsers } from './auth.js';
import { toggleWishlist, setWishlistButtonState } from './wishlist.js';

function productCard(p) {
  const img = p.images?.[0] || '';
  const short = String(p.description || '').split('.').slice(0, 1).join('.').trim() + (p.description ? '…' : '');
  return `
    <a class="card" href="product.html?id=${encodeURIComponent(p.id)}">
      <div class="thumb"><img alt="" src="${img}" loading="lazy" /></div>
      <button class="wish-btn" type="button" aria-label="Save" data-wish="${p.id}">❤</button>
      <div class="content">
        <div class="title">${p.title}</div>
        <div class="desc">${short}</div>
        <div class="meta">
          <span>${p.category}</span>
          <span class="price">${fmtMoney(p.price, p.currency)}</span>
        </div>
      </div>
    </a>
  `;
}

function pickFeatured() {
  return PRODUCTS.slice(0, 8);
}

function pickRecommended() {
  const history = JSON.parse(localStorage.getItem('vyre:history') || '[]');
  const last = history[0];
  if (last) {
    const sameCat = PRODUCTS.filter((p) => p.id !== last && p.category === (PRODUCTS.find((x) => x.id === last)?.category || ''));
    if (sameCat.length) return sameCat.slice(0, 6);
  }
  return getTrending(6);
}

function pickNewArrivals() {
  const day = Math.floor(Date.now() / (1000 * 60 * 60 * 24));
  const start = day % Math.max(1, PRODUCTS.length);
  const doubled = [...PRODUCTS, ...PRODUCTS];
  return doubled.slice(start, start + 6);
}

function renderGrid(id, items) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = items.map(productCard).join('');

  el.querySelectorAll('button[data-wish]').forEach((btn) => {
    const pid = btn.getAttribute('data-wish');
    setWishlistButtonState(btn, pid);
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      toggleWishlist(pid);
      setWishlistButtonState(btn, pid);
    });
  });
}

function renderRecentlyViewed() {
  const history = JSON.parse(localStorage.getItem('vyre:history') || '[]');
  const items = history
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean)
    .slice(0, 8);
  renderGrid('recentGrid', items);
}

function renderCategories() {
  const el = document.getElementById('catRow');
  if (!el) return;
  const categories = [...new Set(PRODUCTS.map((p) => p.category))];
  const icons = {
    Jewelry: '💍',
    'Home Decor': '🏠',
    Art: '🎨',
    Stationery: '📓',
    Textiles: '🧵',
    Ceramics: '🏺'
  };
  el.innerHTML = categories
    .slice(0, 6)
    .map((c) => {
      const url = new URL('products.html', location.href);
      url.searchParams.set('cat', c);
      return `
        <a class="cat-card" href="${url.toString()}">
          <div>
            <div class="name">${c}</div>
            <div class="sub">Explore</div>
          </div>
          <div class="cat-icon" aria-hidden="true">${icons[c] || '✨'}</div>
        </a>
      `;
    })
    .join('');
}

ensureSeedUsers();
setActiveNav();
setupMobileMenu();
setupThemeSwitcher();
setupHeaderSearch();
setCartBadge();
renderUserChip();

document.getElementById('kpiItems').textContent = String(PRODUCTS.length);
document.getElementById('kpiCreators').textContent = String(new Set(PRODUCTS.map((p) => p.seller.id)).size);

renderGrid('featuredGrid', pickFeatured());
renderGrid('trendingGrid', getTrending(8));
renderGrid('recGrid', pickRecommended());
renderGrid('newArrivalsGrid', pickNewArrivals());
renderCategories();
renderRecentlyViewed();
