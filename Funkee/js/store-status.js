document.addEventListener('DOMContentLoaded', function () {
  const statusElement = document.querySelector('[data-store-status]');
  if (!statusElement) return;

  const openingMinute = 10 * 60;
  const closingMinute = 22 * 60;
  const timeFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Tokyo',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  });

  function updateStoreStatus() {
    const timeParts = timeFormatter.formatToParts(new Date());
    const hour = Number(timeParts.find((part) => part.type === 'hour').value);
    const minute = Number(timeParts.find((part) => part.type === 'minute').value);
    const currentMinute = hour * 60 + minute;
    const isOpen = currentMinute >= openingMinute && currentMinute < closingMinute;
    let message;

    if (isOpen) {
      message = '営業中 · 22:00まで';
    } else if (currentMinute < openingMinute) {
      message = '営業時間外 · 10:00開店';
    } else {
      message = '営業時間外 · 明日10:00開店';
    }

    statusElement.textContent = message;
    statusElement.classList.toggle('is-open', isOpen);
    statusElement.classList.toggle('is-closed', !isOpen);
    statusElement.setAttribute(
      'aria-label',
      `現在の店舗営業状況: ${message}。営業時間は毎日10:00から22:00です。`
    );
  }

  updateStoreStatus();
  window.setInterval(updateStoreStatus, 60 * 1000);
});
