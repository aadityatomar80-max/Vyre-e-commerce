import { readJSON, writeJSON, uid } from './storage.js';

function getThreads() {
  return readJSON('threads', []);
}

function setThreads(threads) {
  writeJSON('threads', threads);
}

export function listThreadsForUser(userId) {
  const threads = getThreads();
  return threads
    .filter((t) => t.participants.includes(userId))
    .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
}

export function getOrCreateThread({ productId, buyerId, sellerId }) {
  const threads = getThreads();
  let thread = threads.find(
    (t) => t.productId === productId && t.participants.includes(buyerId) && t.participants.includes(sellerId)
  );
  if (!thread) {
    thread = {
      id: uid(),
      productId,
      participants: [buyerId, sellerId],
      messages: [],
      createdAt: Date.now(),
      updatedAt: Date.now()
    };
    threads.push(thread);
    setThreads(threads);
  }
  return thread;
}

export function getThreadById(threadId) {
  return getThreads().find((t) => t.id === threadId) || null;
}

export function sendMessage(threadId, { fromUserId, text }) {
  const threads = getThreads();
  const thread = threads.find((t) => t.id === threadId);
  if (!thread) return null;
  thread.messages.push({ id: uid(), fromUserId, text, ts: Date.now() });
  thread.updatedAt = Date.now();
  setThreads(threads);
  return thread;
}
