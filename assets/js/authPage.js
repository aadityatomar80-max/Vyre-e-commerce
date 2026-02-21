import { setActiveNav, setupMobileMenu, setupThemeSwitcher, setupHeaderSearch, setCartBadge, renderUserChip, toast } from './common.js';
import { ensureSeedUsers, login, signup } from './auth.js';

function init() {
  ensureSeedUsers();
  setActiveNav();
  setupMobileMenu();
  setupThemeSwitcher();
  setupHeaderSearch();
  setCartBadge();
  renderUserChip();

  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = login({
      email: document.getElementById('loginEmail').value.trim(),
      password: document.getElementById('loginPassword').value
    });
    if (!res.ok) {
      toast('Login failed', res.error);
      return;
    }
    setTimeout(() => (location.href = 'index.html'), 300);
  });

  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const res = signup({
      name: document.getElementById('signupName').value.trim(),
      role: document.getElementById('signupRole').value,
      email: document.getElementById('signupEmail').value.trim(),
      password: document.getElementById('signupPassword').value
    });
    if (!res.ok) {
      toast('Signup failed', res.error);
      return;
    }
    setTimeout(() => (location.href = 'index.html'), 300);
  });
}

init();
