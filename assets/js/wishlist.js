import { readJSON, writeJSON } from './storage.js';

export function getWishlist() {
  return readJSON('wishlist', []);
}

export function isWishlisted(productId) {
  const w = getWishlist();
  return w.includes(productId);
}

export function toggleWishlist(productId) {
  const w = getWishlist();
  const next = w.includes(productId) ? w.filter((x) => x !== productId) : [productId, ...w];
  writeJSON('wishlist', next);
  return next;
}

export function setWishlistButtonState(btn, productId) {
  if (!btn) return;
  const active = isWishlisted(productId);
  btn.setAttribute('aria-pressed', active ? 'true' : 'false');
  btn.classList.toggle('active', active);
}
