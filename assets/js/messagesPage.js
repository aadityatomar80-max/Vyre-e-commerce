import { PRODUCTS } from './data.js';
import { listThreadsForUser, getThreadById, sendMessage } from './messages.js';
import { getSession, setActiveNav, setupMobileMenu, setupThemeSwitcher, setupHeaderSearch, setCartBadge, renderUserChip, toast } from './common.js';
import { ensureSeedUsers, getUserById } from './auth.js';

function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function fmtTime(ts) {
  const d = new Date(ts);
  return d.toLocaleString();
}

function threadRow(thread, meId) {
  const product = PRODUCTS.find((p) => p.id === thread.productId);
  const otherId = thread.participants.find((x) => x !== meId);
  const other = getUserById(otherId);
  const last = thread.messages[thread.messages.length - 1];
  return `
    <button class="btn" type="button" data-thread="${thread.id}" style="justify-content:flex-start; width:100%">
      <div style="display:flex; flex-direction:column; gap:2px; text-align:left">
        <div style="font-weight:800">${product?.title || 'Product'} • ${other?.name || other?.email || 'User'}</div>
        <div style="color:var(--muted); font-size:13px">${last ? last.text.slice(0, 60) : 'No messages yet'}${last && last.text.length > 60 ? '…' : ''}</div>
      </div>
    </button>
  `;
}

function bubble(msg, meId) {
  const isMe = msg.fromUserId === meId;
  return `
    <div style="display:flex; justify-content:${isMe ? 'flex-end' : 'flex-start'}">
      <div class="panel" style="max-width:80%; background:${isMe ? 'rgba(124,92,255,.18)' : 'rgba(255,255,255,.04)'}">
        <div style="white-space:pre-wrap">${escapeHtml(msg.text)}</div>
        <div style="color:var(--muted); font-size:12px; margin-top:6px">${fmtTime(msg.ts)}</div>
      </div>
    </div>
  `;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function getThreadParam() {
  const url = new URL(location.href);
  return url.searchParams.get('thread');
}

function renderThreads(meId) {
  const threads = listThreadsForUser(meId);
  const list = document.getElementById('threadList');
  const empty = document.getElementById('noThreads');

  if (!threads.length) {
    empty.style.display = 'block';
    list.innerHTML = '';
    return;
  }

  empty.style.display = 'none';
  list.innerHTML = threads.map((t) => threadRow(t, meId)).join('');

  list.querySelectorAll('button[data-thread]').forEach((b) => {
    b.addEventListener('click', () => {
      const id = b.getAttribute('data-thread');
      const url = new URL(location.href);
      url.searchParams.set('thread', id);
      history.replaceState(null, '', url.toString());
      renderChat(meId, id);
    });
  });
}

function renderChat(meId, threadId) {
  const thread = getThreadById(threadId);
  const log = document.getElementById('chatLog');
  const form = document.getElementById('chatForm');
  const title = document.getElementById('chatTitle');
  const sub = document.getElementById('chatSub');
  const viewBtn = document.getElementById('viewProductBtn');

  if (!thread) {
    title.textContent = 'Select a thread';
    sub.textContent = '';
    viewBtn.style.display = 'none';
    form.style.display = 'none';
    log.innerHTML = '';
    return;
  }

  const product = PRODUCTS.find((p) => p.id === thread.productId);
  const otherId = thread.participants.find((x) => x !== meId);
  const other = getUserById(otherId);

  title.textContent = other?.name || other?.email || 'Chat';
  sub.textContent = product ? product.title : '';

  if (product) {
    viewBtn.style.display = 'inline-flex';
    viewBtn.href = `product.html?id=${encodeURIComponent(product.id)}`;
  } else {
    viewBtn.style.display = 'none';
  }

  log.innerHTML = thread.messages.map((m) => bubble(m, meId)).join('');
  log.scrollTop = log.scrollHeight;

  form.style.display = 'block';
  const text = document.getElementById('chatText');
  form.onsubmit = (e) => {
    e.preventDefault();
    const value = text.value.trim();
    if (!value) return;
    sendMessage(thread.id, { fromUserId: meId, text: value });
    text.value = '';
    renderThreads(meId);
    renderChat(meId, thread.id);
  };
}

function init() {
  ensureSeedUsers();
  setActiveNav();
  setupMobileMenu();
  setupThemeSwitcher();
  setupHeaderSearch();
  setCartBadge();
  renderUserChip();

  const session = getSession();
  const hint = document.getElementById('authHint');

  if (!session?.userId) {
    hint.style.display = 'block';
    document.getElementById('chatForm').style.display = 'none';
    document.getElementById('noThreads').style.display = 'none';
    document.getElementById('threadList').innerHTML = '';
    return;
  }

  hint.style.display = 'none';

  renderThreads(session.userId);
  const threadId = getThreadParam();
  if (threadId) renderChat(session.userId, threadId);
}

init();
