function openSection(id) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(sec => sec.classList.remove('active'));

  const buttons = document.querySelectorAll('.nav-btn');
  buttons.forEach(btn => btn.classList.remove('active'));

  const section = document.getElementById(id);
  if (section) section.classList.add('active');
  document.querySelector(`.nav-btn[data-section="${id}"]`)?.classList.add('active');
}

document.querySelectorAll('.nav-btn[data-section]').forEach(button => {
  button.addEventListener('click', () => openSection(button.dataset.section));
});

openSection('menu');

function parseHM(str) {
  const parts = String(str).split(':').map(s => parseInt(s, 10));
  return { h: parts[0] || 0, m: parts[1] || 0 };
}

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

}

window.addEventListener('load', () => {
  const topBar = document.querySelector('.top-bar');
  if (topBar) {
    topBar.setAttribute('data-open', '11:00');
    topBar.setAttribute('data-close', '23:00');
  }

  updateStatus();
  setInterval(updateStatus, 60000);
});
