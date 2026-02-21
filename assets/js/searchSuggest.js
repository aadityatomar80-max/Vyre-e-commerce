import { PRODUCTS } from './data.js';

function norm(s) {
  return String(s || '').trim().toLowerCase();
}

function scoreProduct(p, q) {
  const title = norm(p.title);
  const cat = norm(p.category);
  const seller = norm(p.seller?.name);
  const tags = (p.tags || []).map(norm);

  let s = 0;
  if (title.startsWith(q)) s += 6;
  if (title.includes(q)) s += 4;
  if (cat.includes(q)) s += 2;
  if (seller.includes(q)) s += 1;
  if (tags.some((t) => t.includes(q))) s += 2;
  return s;
}

function buildSuggestions(query, limit = 8) {
  const q = norm(query);
  if (!q) return [];

  const scored = PRODUCTS
    .map((p) => ({ p, s: scoreProduct(p, q) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit)
    .map((x) => x.p);

  return scored;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function setupAutoSuggest({
  input,
  panel,
  onPick
}) {
  if (!input || !panel) return;

  let activeIndex = -1;
  let current = [];

  function close() {
    panel.hidden = true;
    panel.innerHTML = '';
    activeIndex = -1;
    current = [];
  }

  function render(items) {
    current = items;
    if (!items.length) {
      close();
      return;
    }

    panel.hidden = false;
    panel.innerHTML = items
      .map(
        (p, idx) => `
        <div class="suggest-item" data-idx="${idx}">
          <div>
            <div class="t">${escapeHtml(p.title)}</div>
            <div class="s">${escapeHtml(p.category)} • ${escapeHtml(p.seller?.name || '')}</div>
          </div>
          <div class="go">View</div>
        </div>
      `
      )
      .join('');

    panel.querySelectorAll('.suggest-item').forEach((row) => {
      row.addEventListener('mousedown', (e) => {
        e.preventDefault();
        const idx = Number(row.getAttribute('data-idx'));
        const p = current[idx];
        if (p) onPick?.(p);
        close();
      });
    });
  }

  function updateActive(nextIdx) {
    activeIndex = nextIdx;
    panel.querySelectorAll('.suggest-item').forEach((row) => {
      row.classList.toggle('active', Number(row.getAttribute('data-idx')) === activeIndex);
    });
  }

  input.addEventListener('input', () => {
    render(buildSuggestions(input.value));
  });

  input.addEventListener('keydown', (e) => {
    if (panel.hidden) return;

    if (e.key === 'Escape') {
      close();
      return;
    }

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = Math.min(current.length - 1, activeIndex + 1);
      updateActive(next);
      return;
    }

    if (e.key === 'ArrowUp') {
      e.preventDefault();
      const next = Math.max(0, activeIndex - 1);
      updateActive(next);
      return;
    }

    if (e.key === 'Enter') {
      if (activeIndex >= 0 && current[activeIndex]) {
        e.preventDefault();
        onPick?.(current[activeIndex]);
        close();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (e.target === input) return;
    if (panel.contains(e.target)) return;
    close();
  });
}
