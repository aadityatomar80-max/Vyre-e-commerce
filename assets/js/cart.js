import { readJSON, writeJSON } from './storage.js';
import { toast } from './common.js';

export function getCart() {
  return readJSON('cart', { items: [] });
}

export function setCart(cart) {
  writeJSON('cart', cart);
}

export function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.items.find((it) => it.productId === productId);
  if (existing) existing.qty += qty;
  else cart.items.push({ productId, qty });
  setCart(cart);
  toast('Added to cart', 'Item saved in your cart.');
}

export function updateQty(productId, qty) {
  const cart = getCart();
  const it = cart.items.find((x) => x.productId === productId);
  if (!it) return;
  it.qty = Math.max(1, Number(qty) || 1);
  setCart(cart);
}

export function removeFromCart(productId) {
  const cart = getCart();
  cart.items = cart.items.filter((it) => it.productId !== productId);
  setCart(cart);
}

export function clearCart() {
  setCart({ items: [] });
}
