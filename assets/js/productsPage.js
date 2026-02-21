import { PRODUCTS, CATEGORIES } from './data.js';
import {
  setActiveNav,
  setupMobileMenu,
  setCartBadge,
  renderUserChip,
  fmtMoney,
  setupThemeSwitcher,
  setupHeaderSearch
} from './common.js';
import { ensureSeedUsers } from './auth.js';
import { setupAutoSuggest } from './searchSuggest.js';
import { toggleWishlist, setWishlistButtonState } from './wishlist.js';

function productCard(p) {
  const img = p.images?.[0] || '';
  const stars = '★★★★★'.slice(0, Math.round(p.ratingAvg || 0)).padEnd(5, '☆');
  return `
    <a class="card" href="product.html?id=${encodeURIComponent(p.id)}">
      <div class="thumb"><img alt="" src="${img}" loading="lazy" /></div>
      <button class="wish-btn" type="button" aria-label="Save" data-wish="${p.id}">❤</button>
      <div class="content">
        <div class="title">${p.title}</div>
        <div class="meta">
          <span class="rating"><span class="stars" aria-hidden="true">${stars}</span><span>${(p.ratingAvg || 0).toFixed(1)}</span></span>
          <span class="price">${fmtMoney(p.price, p.currency)}</span>
        </div>
      </div>
    </a>
  `;
}

function strIncludes(hay, needle) {
  return hay.toLowerCase().includes(needle.toLowerCase());
}

function applyFilters() {
  const q = document.getElementById('searchInput').value.trim();
  const category = document.getElementById('categorySelect').value;
  const sort = document.getElementById('sortSelect').value;
  const minPrice = Number(document.getElementById('minPrice').value || 0);
  const maxRaw = document.getElementById('maxPrice').value;
  const maxPrice = maxRaw === '' ? Infinity : Number(maxRaw);
  const minRating = Number(document.getElementById('minRating').value || 0);

  let list = [...PRODUCTS];

  if (category !== 'All') {
    list = list.filter((p) => p.category === category);
  }

  list = list.filter((p) => p.price >= minPrice && p.price <= maxPrice);

  if (minRating > 0) {
    list = list.filter((p) => (p.ratingAvg || 0) >= minRating);
  }

  if (q) {
    list = list.filter((p) => {
      return (
        strIncludes(p.title, q) ||
        strIncludes(p.category, q) ||
        p.tags.some((t) => strIncludes(t, q)) ||
        strIncludes(p.seller.name, q)
      );
    });
  }

  if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'title_asc') list.sort((a, b) => a.title.localeCompare(b.title));

  document.getElementById('productsGrid').innerHTML = list.map(productCard).join('');
  document.getElementById('resultsCount').textContent = `${list.length} result(s)`;

  const grid = document.getElementById('productsGrid');
  grid.querySelectorAll('button[data-wish]').forEach((btn) => {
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

function setupCategoryOptions() {
  const sel = document.getElementById('categorySelect');
  sel.innerHTML = ['All', ...CATEGORIES].map((c) => `<option value="${c}">${c}</option>`).join('');
}

function setup() {
  setupCategoryOptions();

  const url = new URL(location.href);
  const q = url.searchParams.get('q');
  const cat = url.searchParams.get('cat');
  if (q) document.getElementById('searchInput').value = q;
  if (cat) document.getElementById('categorySelect').value = cat;

  ['searchInput', 'categorySelect', 'sortSelect', 'minPrice', 'maxPrice', 'minRating'].forEach((id) => {
    document.getElementById(id).addEventListener('input', applyFilters);
    document.getElementById(id).addEventListener('change', applyFilters);
  });

  document.getElementById('resetBtn').addEventListener('click', () => {
    document.getElementById('searchInput').value = '';
    document.getElementById('categorySelect').value = 'All';
    document.getElementById('sortSelect').value = 'relevance';
    document.getElementById('minPrice').value = '';
    document.getElementById('maxPrice').value = '';
    document.getElementById('minRating').value = '0';
    applyFilters();
  });

  setupAutoSuggest({
    input: document.getElementById('searchInput'),
    panel: document.getElementById('shopSuggest'),
    onPick: (p) => (location.href = `product.html?id=${encodeURIComponent(p.id)}`)
  });

  applyFilters();
}

actionInit();

function actionInit(){
  ensureSeedUsers();
  setActiveNav();
  setupMobileMenu();
  setupThemeSwitcher();
  setupHeaderSearch();
  setCartBadge();
  renderUserChip();
  setup();
}
