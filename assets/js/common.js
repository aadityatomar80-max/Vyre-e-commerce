import { readJSON, writeJSON } from './storage.js';
import { setupAutoSuggest } from './searchSuggest.js';

export function qs(sel, root = document) {
  return root.querySelector(sel);
}

export function qsa(sel, root = document) {
  return [...root.querySelectorAll(sel)];
}

export function fmtMoney(value, currency = 'USD') {
  try {
    return new Intl.NumberFormat(undefined, {
      style: 'currency',
      currency
    }).format(value);
  } catch {
    return `$${value.toFixed(2)}`;
  }
}

export function setActiveNav() {
  const path = location.pathname.split('/').pop() || 'index.html';
  qsa('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === path);
  });
}

export function setupMobileMenu() {
  const btn = qs('#hamburgerBtn');
  const menu = qs('#mobileMenu');
  if (!btn || !menu) return;
  btn.addEventListener('click', () => {
    menu.classList.toggle('show');
  });
}

export function applyTheme(theme) {
  const t = theme || 'dark';
  const root = document.documentElement;
  if (t === 'dark') root.removeAttribute('data-theme');
  else root.setAttribute('data-theme', t);
}

export function setupThemeSwitcher() {
  const navActions = qs('.nav-actions');
  if (!navActions) return;

  const existing = qs('#themeSelect');
  const select =
    existing ||
    (() => {
      const s = document.createElement('select');
      s.id = 'themeSelect';
      s.className = 'theme-select';
      s.setAttribute('aria-label', 'Theme');
      s.innerHTML = `
        <option value="dark">Dark</option>
        <option value="light">Light</option>
        <option value="colorful">Colorful</option>
      `;
      navActions.prepend(s);
      return s;
    })();

  const saved = localStorage.getItem('vyre:theme') || 'dark';
  select.value = saved;
  applyTheme(saved);

  select.addEventListener('change', () => {
    const v = select.value;
    localStorage.setItem('vyre:theme', v);
    applyTheme(v);
  });
}

export function setupNavSearch() {
  const form = qs('#navSearchForm');
  const input = qs('#navSearchInput');
  if (!form || !input) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    const url = new URL('products.html', location.href);
    if (q) url.searchParams.set('q', q);
    location.href = url.toString();
  });
}

export function setupHeaderSearch() {
  const form = qs('#navSearchForm');
  const input = qs('#navSearchInput');
  const panel = qs('#navSuggest');
  if (!form || !input) return;

  setupNavSearch();

  if (!panel) return;
  setupAutoSuggest({
    input,
    panel,
    onPick: (p) => (location.href = `product.html?id=${encodeURIComponent(p.id)}`)
  });
}

export function toast(title, desc = '') {
  const wrap = qs('#toast');
  if (!wrap) return;
  const titleEl = qs('[data-toast-title]', wrap);
  const descEl = qs('[data-toast-desc]', wrap);
  if (titleEl) titleEl.textContent = title;
  if (descEl) descEl.textContent = desc;
  wrap.classList.add('show');
  window.clearTimeout(window.__vyreToastT);
  window.__vyreToastT = window.setTimeout(() => wrap.classList.remove('show'), 2600);
}

export function getCartCount() {
  const cart = readJSON('cart', { items: [] });
  return cart.items.reduce((sum, it) => sum + it.qty, 0);
}

export function setCartBadge() {
  const badge = qs('#cartBadge');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = String(count);
  badge.style.display = count > 0 ? 'inline-flex' : 'none';
}

export function getSession() {
  return readJSON('session', null);
}

export function setSession(session) {
  writeJSON('session', session);
}

export function requireAuth(redirectTo = 'auth.html') {
  const s = getSession();
  if (!s?.userId) {
    location.href = redirectTo;
    return null;
  }
  return s;
}

export function renderUserChip() {
  const chip = qs('#userChip');
  const session = getSession();
  if (!chip) return;
  if (!session?.userId) {
    chip.innerHTML = `<a class="btn" href="auth.html">Login</a>`;
    return;
  }
  chip.innerHTML = `
    <div class="row" style="gap:10px">
      <span class="pill">${session.role}</span>
      <span style="color:var(--muted); font-size:13px">${session.email}</span>
      <button class="btn" id="logoutBtn" type="button">Logout</button>
    </div>
  `;
  const logout = qs('#logoutBtn');
  if (logout) {
    logout.addEventListener('click', () => {
      setSession(null);
      toast('Logged out', 'See you soon.');
      setCartBadge();
      renderUserChip();
    });
  }
}

export function bumpTrending(productId) {
  const trending = readJSON('trending', {});
  trending[productId] = (trending[productId] || 0) + 1;
  writeJSON('trending', trending);
}

export function pushHistory(productId) {
  const history = readJSON('history', []);
  const next = [productId, ...history.filter((x) => x !== productId)].slice(0, 25);
  writeJSON('history', next);
}
