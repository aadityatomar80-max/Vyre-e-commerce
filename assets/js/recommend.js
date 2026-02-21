import { PRODUCTS } from './data.js';
import { readJSON } from './storage.js';

function scoreTrending(productId) {
  const trending = readJSON('trending', {});
  return trending[productId] || 0;
}

export function getTrending(limit = 8) {
  const sorted = [...PRODUCTS].sort((a, b) => scoreTrending(b.id) - scoreTrending(a.id));
  const strong = sorted.filter((p) => scoreTrending(p.id) > 0);
  const base = strong.length ? strong : sorted;
  return base.slice(0, limit);
}

export function getSimilar(productId, limit = 6) {
  const item = PRODUCTS.find((p) => p.id === productId);
  if (!item) return getTrending(limit);

  const history = readJSON('history', []);
  const historySet = new Set(history);

  const scored = PRODUCTS
    .filter((p) => p.id !== productId)
    .map((p) => {
      let s = 0;
      if (p.category === item.category) s += 5;
      const overlap = p.tags.filter((t) => item.tags.includes(t)).length;
      s += overlap * 2;
      if (historySet.has(p.id)) s += 1;
      s += Math.min(3, scoreTrending(p.id));
      return { p, s };
    })
    .sort((a, b) => b.s - a.s);

  return scored.slice(0, limit).map((x) => x.p);
}
