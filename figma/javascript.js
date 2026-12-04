function openSection(id) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => sec.classList.remove('active'));

  const buttons = document.querySelectorAll('.nav-btn');
  buttons.forEach(btn => btn.classList.remove('active'));

  document.getElementById(id).classList.add('active');
  document.querySelectorAll(`.nav-btn[onclick*="${id}"]`).forEach(btn => btn.classList.add('active'));
}

function parseHM(str) {
  const parts = String(str).split(':').map(s => parseInt(s, 10));
  return { h: parts[0] || 0, m: parts[1] || 0 };
}

function pad(n) { return n < 10 ? '0' + n : n; }

function updateStatus() {
  const topBar = document.querySelector('.top-bar');
  if (!topBar) return;
  const openStr = topBar.getAttribute('data-open') || '11:00';
  const closeStr = topBar.getAttribute('data-close') || '23:00';
  const open = parseHM(openStr);
  const close = parseHM(closeStr);

  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  let openMin = open.h * 60 + open.m;
  let closeMin = close.h * 60 + close.m;

  // Normal window (same day) e.g., open 11:00 close 23:00
  // Overnight window (close <= open) e.g., open 20:00 close 03:00
  let isOpen = false;
  if (closeMin > openMin) {
    isOpen = (nowMin >= openMin && nowMin < closeMin);
  } else {
    // overnight: open from openMin -> midnight, and from 0 -> closeMin
    isOpen = (nowMin >= openMin) || (nowMin < closeMin);
  }

  const statusEl = document.getElementById('openStatus');
  if (statusEl) {
    statusEl.textContent = isOpen ? 'Open' : 'Closed';
    statusEl.classList.toggle('open', isOpen);
    statusEl.classList.toggle('closed', !isOpen);
  }

  // update header time display
  const headerTime = document.getElementById('headerTime');
  if (headerTime) {
    headerTime.textContent = pad(now.getHours()) + ':' + pad(now.getMinutes());
  }
}

window.addEventListener('load', () => {
  // Enforce fixed schedule: open 11:00, close 23:00
  const topBar = document.querySelector('.top-bar');
  if (topBar) {
    topBar.setAttribute('data-open', '11:00');
    topBar.setAttribute('data-close', '23:00');
    const note = topBar.querySelector('.header-note');
    if (note) note.textContent = 'opens 11:00 · closes 23:00';
  }

  updateStatus();
  setInterval(updateStatus, 60000);
});
