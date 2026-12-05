document.addEventListener('DOMContentLoaded', function () {
  const STORAGE_KEY = 'funkee_cart_v1';
  const MENU_PRICES = {
    'pizza-20': 1000,
    'burger-15': 750,
    'pizza-17': 850,
    'pasta-18': 900,
    'fries-10': 450,
    'pizza-15': 750,
    'pizza-22': 1150,
    'pizza-23': 1250,
    'burger-21': 1050,
    'burger-18': 900,
    'pasta-20': 1000,
    'pasta-21': 1050,
    'side-onion-12': 550,
    'side-wings-18': 900,
    'drink-cola-8': 300,
    'drink-lemon-8': 300,
    'drink-tea-8': 300
  };
  let cart = [];

  try {
    cart = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(cart)) cart = [];
  } catch (e) {
    cart = [];
  }
  cart = cart.map((item) => (
    MENU_PRICES[item.id] ? { ...item, price: MENU_PRICES[item.id] } : item
  ));
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));

  // Cart & Order DOM elements
  const cartCountEl = document.getElementById('cart-count');
  const cartQuantityTotalEl = document.getElementById('cart-quantity-total');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartTotalEl = document.getElementById('cart-total');
  const clearCartBtn = document.getElementById('clear-cart-btn');
  const orderItemsContainer = document.getElementById('order-items-container');
  const orderTotalEl = document.getElementById('order-total');
  const orderSubmitBtn = document.getElementById('order-submit-btn');
  const orderForm = document.getElementById('order-form');
  const orderError = document.getElementById('order-error');
  const orderConfirmation = document.getElementById('order-confirmation');

  function formatYen(amount) {
    const num = Number(amount) || 0;
    return Math.round(num).toLocaleString('ja-JP') + '円';
  }

  function saveAndRender() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    renderCart();
  }

  function renderOrderSummary() {
    if (!orderItemsContainer) return;

    while (orderItemsContainer.firstChild) {
      orderItemsContainer.removeChild(orderItemsContainer.firstChild);
    }

    const totalPrice = cart.reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 0),
      0
    );
    if (orderTotalEl) {
      orderTotalEl.textContent = formatYen(totalPrice);
    }
    if (orderSubmitBtn) {
      orderSubmitBtn.disabled = cart.length === 0;
    }

    if (cart.length === 0) {
      const emptyMessage = document.createElement('p');
      emptyMessage.className = 'text-muted mb-0';
      emptyMessage.textContent = 'カートに商品は入っていません。';
      orderItemsContainer.appendChild(emptyMessage);
      return;
    }

    cart.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'order-summary-item';

      const details = document.createElement('span');
      details.className = 'order-summary-details';
      details.textContent = `${item.name} × ${item.qty} (${formatYen(item.price)} / 個)`;

      const price = document.createElement('strong');
      price.className = 'order-summary-price';
      price.textContent = formatYen((Number(item.price) || 0) * (Number(item.qty) || 0));

      row.append(details, price);
      orderItemsContainer.appendChild(row);
    });
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + (Number(item.qty) || 0), 0);
    const totalPrice = cart.reduce(
      (sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 0),
      0
    );

    if (cartCountEl) {
      cartCountEl.textContent = totalQty;
    }
    if (cartQuantityTotalEl) {
      cartQuantityTotalEl.textContent = totalQty;
    }
    if (cartTotalEl) {
      cartTotalEl.textContent = formatYen(totalPrice);
    }
    renderOrderSummary();
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p class="cart-empty text-muted mb-0">カートに商品は入っていません。</p>';
      return;
    }

    cartItemsContainer.innerHTML = cart
      .map(
        (item, idx) => `
        <div class="cart-item d-flex justify-content-between align-items-center py-2 border-bottom">
          <div class="cart-item-details">
            <strong>${item.name}</strong>
            <div class="small text-muted">${formatYen(item.price)} / 個</div>
          </div>
          <div class="cart-item-controls d-flex align-items-center">
            <button type="button" class="btn btn-sm btn-outline-secondary qty-dec" data-idx="${idx}">-</button>
            <span class="qty-count mx-2">${item.qty}</span>
            <button type="button" class="btn btn-sm btn-outline-secondary qty-inc" data-idx="${idx}">+</button>
            <button type="button" class="btn btn-sm btn-link text-danger ml-2 qty-rem" data-idx="${idx}">削除</button>
          </div>
        </div>
      `
      )
      .join('');
  }

  // Add item to cart when clicking a menu item's cart button
  document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const id = this.getAttribute('data-id');
      const name = this.getAttribute('data-name');
      const price = parseFloat(this.getAttribute('data-price')) || 0;

      if (!id || !name) return;

      const existing = cart.find((item) => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, qty: 1 });
      }
      saveAndRender();
    });
  });

  // Quantity controls and remove button inside modal
  if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', function (e) {
      const target = e.target.closest('button');
      if (!target) return;

      const idx = parseInt(target.getAttribute('data-idx'), 10);
      if (Number.isNaN(idx) || !cart[idx]) return;

      if (target.classList.contains('qty-inc')) {
        cart[idx].qty += 1;
      } else if (target.classList.contains('qty-dec')) {
        cart[idx].qty -= 1;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
      } else if (target.classList.contains('qty-rem')) {
        cart.splice(idx, 1);
      }
      saveAndRender();
    });
  }

  // Clear entire cart
  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', function () {
      cart = [];
      saveAndRender();
    });
  }

  document.querySelectorAll('.order_online').forEach((button) => {
    button.addEventListener('click', function () {
      renderOrderSummary();
      if (orderError) {
        orderError.textContent = '';
        orderError.classList.add('d-none');
      }
      if (orderConfirmation) {
        orderConfirmation.classList.add('d-none');
      }
    });
  });

  // Submit order to /api/orders
  if (orderForm) {
    orderForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (cart.length === 0) {
        alert('注文する前にカートに商品を追加してください。');
        return;
      }

      if (orderError) {
        orderError.textContent = '';
        orderError.classList.add('d-none');
      }
      if (orderSubmitBtn) orderSubmitBtn.disabled = true;

      const totalAmount = cart.reduce(
        (sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 0),
        0
      );

      const payload = {
        customer: {
          name: document.getElementById('customer-name').value.trim(),
          phone: document.getElementById('customer-phone').value.trim(),
          address: document.getElementById('customer-address').value.trim()
        },
        items: cart.map((item) => ({ id: item.id, name: item.name, price: item.price, qty: item.qty }))
      };

      try {
        const res = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || '注文を受け付けられませんでした。');
        }

        cart = [];
        saveAndRender();
        orderForm.reset();

        if (orderConfirmation) {
          orderConfirmation.textContent = `注文が完了しました！注文番号: #${data.orderId} / 合計: ${formatYen(data.total ?? totalAmount)}`;
          orderConfirmation.classList.remove('d-none');
        }
      } catch (err) {
        if (orderError) {
          orderError.textContent = `注文処理に失敗しました: ${err.message}`;
          orderError.classList.remove('d-none');
        } else {
          alert('注文処理に失敗しました: ' + err.message);
        }
      } finally {
        if (orderSubmitBtn) orderSubmitBtn.disabled = cart.length === 0;
      }
    });
  }

  // Book a table
  const bookForm = document.getElementById('book-table-form');
  const bookError = document.getElementById('book-error');
  const bookConfirmation = document.getElementById('book-confirmation');
  const bookDateInput = document.getElementById('book-date');

  if (bookDateInput) {
    const dateParts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Tokyo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(new Date());
    const dateValues = Object.fromEntries(dateParts.map((part) => [part.type, part.value]));
    bookDateInput.min = `${dateValues.year}-${dateValues.month}-${dateValues.day}`;
  }

  if (bookForm) {
    bookForm.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (bookError) {
        bookError.textContent = '';
        bookError.classList.add('d-none');
      }
      if (bookConfirmation) {
        bookConfirmation.classList.add('d-none');
      }

      const submitBtn = bookForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      const payload = {
        name: document.getElementById('book-name').value.trim(),
        phone: document.getElementById('book-phone').value.trim(),
        email: document.getElementById('book-email').value.trim(),
        persons: document.getElementById('book-persons').value,
        date: document.getElementById('book-date').value
      };

      try {
        const res = await fetch('/api/bookings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.message || '予約を受け付けられませんでした。');
        }

        bookForm.reset();
        if (window.jQuery && jQuery.fn && jQuery.fn.niceSelect) {
          jQuery('#book-persons').niceSelect('update');
        }

        if (bookConfirmation) {
          bookConfirmation.textContent = `席の予約が完了しました！予約番号: #${data.bookingId}（${data.persons}名 / ${data.date}）`;
          bookConfirmation.classList.remove('d-none');
        }
      } catch (err) {
        if (bookError) {
          bookError.textContent = '予約処理に失敗しました: ' + err.message;
          bookError.classList.remove('d-none');
        } else {
          alert('予約処理に失敗しました: ' + err.message);
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  renderCart();

  const requestedModal = new URLSearchParams(window.location.search).get('modal');
  const modalSelector = requestedModal === 'cart'
    ? '#cartModal'
    : requestedModal === 'order'
      ? '#orderModal'
      : null;
  if (modalSelector && window.jQuery && jQuery.fn.modal) {
    jQuery(modalSelector).modal('show');
  }
});