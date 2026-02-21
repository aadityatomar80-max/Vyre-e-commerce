import { readJSON, writeJSON, uid } from './storage.js';
import { setSession, toast } from './common.js';
import { PRODUCTS } from './data.js';

function getUsers() {
  return readJSON('users', []);
}

function setUsers(users) {
  writeJSON('users', users);
}

export function ensureSeedUsers() {
  const users = getUsers();
  if (users.length) return;

  const sellers = new Map();
  for (const p of PRODUCTS) {
    if (!p?.seller?.id) continue;
    if (!sellers.has(p.seller.id)) sellers.set(p.seller.id, p.seller);
  }

  const seeded = [
    { id: 'u_buyer', email: 'buyer@vyre.local', password: 'buyer123', role: 'buyer', name: 'Demo Buyer' },
    { id: 'u_seller', email: 'seller@vyre.local', password: 'seller123', role: 'seller', name: 'Demo Seller' }
  ];

  for (const seller of sellers.values()) {
    seeded.push({
      id: seller.id,
      email: `${seller.id}@vyre.local`,
      password: 'seller123',
      role: 'seller',
      name: seller.name
    });
  }

  setUsers(seeded);
}

export function signup({ email, password, role, name }) {
  const users = getUsers();
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return { ok: false, error: 'Email already exists' };
  }
  const user = { id: uid(), email, password, role, name };
  users.push(user);
  setUsers(users);
  setSession({ userId: user.id, email: user.email, role: user.role, name: user.name });
  toast('Account created', 'Welcome to Vyre.');
  return { ok: true, user };
}

export function login({ email, password }) {
  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  if (!user) {
    return { ok: false, error: 'Invalid email or password' };
  }
  setSession({ userId: user.id, email: user.email, role: user.role, name: user.name });
  toast('Logged in', `Welcome back, ${user.name || user.email}.`);
  return { ok: true, user };
}

export function getUserById(userId) {
  return getUsers().find((u) => u.id === userId) || null;
}
