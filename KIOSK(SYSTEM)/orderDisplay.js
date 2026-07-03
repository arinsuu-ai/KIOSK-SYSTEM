type = "text/javascript";
document.addEventListener('DOMContentLoaded', () => {
  const removeList = document.querySelector('.remove');
  const itemsList = document.querySelector('.Items');
  const qtyList = document.querySelector('.Qty');
  const priceList = document.querySelector('.Price');
  const totalList = document.querySelector('.total');

  let orders = JSON.parse(localStorage.getItem('ORDERS')) || [];
  let grandTotal = 0;

  function renderOrders() {
    removeList.innerHTML = '';
    itemsList.innerHTML = '';
    qtyList.innerHTML = '';
    priceList.innerHTML = '';
    totalList.innerHTML = '';

    grandTotal = 0;

    orders.forEach(({ name, quantity, price }, index) => {
      const itemTotal = price * quantity;

      removeList.insertAdjacentHTML('beforeend', `<li><button class="remove-btn" data-index="${index}">x</button></li>`);
      itemsList.insertAdjacentHTML('beforeend', `<li>${name}</li>`);
      qtyList.insertAdjacentHTML('beforeend', `<li>${quantity}</li>`);
      priceList.insertAdjacentHTML('beforeend', `<li>₱${itemTotal.toFixed(2)}</li>`);

      grandTotal += itemTotal;
    });

    totalList.innerHTML = `<li><strong>Total = ₱${grandTotal.toFixed(2)}</strong></li>`;

    document.querySelectorAll('.remove-btn').forEach(button => {
      button.addEventListener('click', (e) => {
        const index = parseInt(e.target.dataset.index, 10);
        removeItem(index);
      });
    });
  }

  function removeItem(index) {
    orders.splice(index, 1);
    localStorage.setItem('ORDERS', JSON.stringify(orders));
    renderOrders();
  }

  renderOrders();
});

function showConfirmationModal(message, onConfirm) {
  const modal = document.getElementById('confirmationModal');
  const modalMessage = document.getElementById('modalMessage');
  const yesBtn = document.getElementById('modalYes');
  const noBtn = document.getElementById('modalNo');
  const closeBtn = modal.querySelector('.close');

  modalMessage.textContent = message;
  modal.style.display = 'block';

  yesBtn.onclick = () => {
    modal.style.display = 'none';
    onConfirm();
  };

  noBtn.onclick = () => {
    modal.style.display = 'none';
  };

  closeBtn.onclick = () => {
    modal.style.display = 'none';
  };

  window.onclick = (event) => {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  };
}

function showCheckoutModal(message, onOk) {
  const modal = document.getElementById('checkoutModal');
  const modalMessage = document.getElementById('checkoutMessage');
  const closeBtn = modal.querySelector('.close');
  const okBtn = document.getElementById('checkoutOk');

  modalMessage.textContent = message;
  modal.style.display = 'block';

  okBtn.onclick = () => {
    modal.style.display = 'none';
    onOk();
  };

  closeBtn.onclick = () => {
    modal.style.display = 'none';
  };

  window.onclick = (event) => {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  };
}

function showPaymentModal() {
  const modal = document.getElementById('paymentModal');
  modal.style.display = 'block';

  const closeBtn = modal.querySelector('.close');
  closeBtn.onclick = () => {
    modal.style.display = 'none';
  };

  window.onclick = (event) => {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  };
}

function choosePayment(paymentMethod) {
  const paymentModal = document.getElementById('paymentModal');
  paymentModal.style.display = 'none';

  showCheckoutModal(`Thank you for your order! You selected: ${paymentMethod === 'cash' ? 'Cash on Delivery' : 'Credit Card'}.`, () => {
    localStorage.removeItem('ORDERS');
    localStorage.removeItem('CURRENT_ITEM_NAME');
    localStorage.removeItem('CURRENT_ITEM_PRICE');
    window.location.href = 'dashboard.html';
  });
}

function clearOrders() {
  showConfirmationModal('Are you sure you want to clear all orders?', () => {
    localStorage.removeItem('ORDERS');
    localStorage.removeItem('CURRENT_ITEM_NAME');
    localStorage.removeItem('CURRENT_ITEM_PRICE');
    location.reload();
  });
}

function set() {
  const orders = JSON.parse(localStorage.getItem('ORDERS')) || [];

  if (orders.length === 0) {
    showCheckoutModal('There are no orders to check out.', () => {});
  } else {
    showPaymentModal(); // Show the payment method modal first
  }
}

function setActiveButton(selectedId) {
  const cashBtn = document.getElementById('cash');
  const creditBtn = document.getElementById('credit');

  if (selectedId === 'cash') {
    cashBtn.classList.add('active');
    creditBtn.classList.remove('active');
  } else {
    creditBtn.classList.add('active');
    cashBtn.classList.remove('active');
  }
}
