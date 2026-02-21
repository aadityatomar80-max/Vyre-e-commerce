const prefix = 'vyre:';

export function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(prefix + key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeJSON(key, value) {
  localStorage.setItem(prefix + key, JSON.stringify(value));
}

export function remove(key) {
  localStorage.removeItem(prefix + key);
}

export function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}
