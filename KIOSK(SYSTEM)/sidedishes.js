type="text/javascript";

// ✅ Add this helper function
function setActive(clickedButton) {
  const buttons = document.querySelectorAll('.menu-item button');
  buttons.forEach(btn => btn.classList.remove('active'));
  clickedButton.classList.add('active');
}

const buttons = document.querySelectorAll('.menu-item button'); // ✅ fixed selector

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const input = document.getElementById("orderCount");

    if (button.classList.contains('active')) {
      button.classList.remove('active');
      input.value = 0;

      const incDecButtons = document.querySelectorAll("button");
      incDecButtons.forEach(btn => {
        if (btn.textContent === "+" || btn.textContent === "-") {
          btn.disabled = true;
        }
      });
      input.disabled = true;
    } else {
      buttons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      input.value = 1;

      const incDecButtons = document.querySelectorAll("button");
      incDecButtons.forEach(btn => {
        if (btn.textContent === "+" || btn.textContent === "-") {
          btn.disabled = false;
        }
      });
      input.disabled = false;
    }
  });
});




function increaseCount(a, b) {
  var input = b.previousElementSibling;
  var value = parseInt(input.value, 10);
  value = isNaN(value) ? 0 : value;
  value++;
  input.value = value;
}

function decreaseCount(a, b) {
  var input = b.nextElementSibling;
  var value = parseInt(input.value, 10);
  if (value > 0) {
    value = isNaN(value) ? 0 : value;
    value--;
    input.value = value; 
  }
}




function placeOrder() {
  const input = document.getElementById("orderCount");
  const value = parseInt(input.value, 10) || 0;

  if (value === 0) {
    openItemModal("Please select a food.");
    return;
  }

  const foodName = localStorage.getItem('CURRENT_ITEM_NAME');
  const foodPrice = parseFloat(localStorage.getItem('CURRENT_ITEM_PRICE'));

  const order = {
    name: foodName,
    price: foodPrice,
    quantity: value,
    total: foodPrice * value
  };

  const orders = JSON.parse(localStorage.getItem('ORDERS')) || [];
  orders.push(order);
  localStorage.setItem('ORDERS', JSON.stringify(orders));

  console.log(JSON.stringify(order));

  openItemModal("THE ORDER HAS BEEN PLACED");

  input.value = 0;

  // Reset the active class and button states
  const buttons = document.querySelectorAll('.menu-item button');
  buttons.forEach(btn => btn.classList.remove('active')); // Remove active class

  // Disable all increment/decrement buttons and the input field after placing an order
  const incDecButtons = document.querySelectorAll("button");
  incDecButtons.forEach(btn => {
    if (btn.textContent === "+" || btn.textContent === "-") {
      btn.disabled = true;
    }
  });
  input.disabled = true;

  // Reset the order quantity and button states
  const placeOrderBtn = document.getElementById("placeOrderBtn");
}


function openItemModal(message) {
  const modal = document.getElementById('itemModal');
  const modalMessage = document.getElementById('modal-message');

  modalMessage.textContent = message;
  modal.style.display = 'block';

  const closeButton = modal.querySelector('.close-modal');
  closeButton.onclick = function() {
    modal.style.display = 'none';
  };

  window.onclick = function(event) {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  };
}

function closeItemModal() {
  const modal = document.getElementById('itemModal');
  modal.style.display = 'none';
}
function SISIG() {
  const input = document.getElementById("orderCount");

  input.value = 0;
  input.value = parseInt(input.value, 10) + 1;


  const SISIG = { name: 'LECHE FLAN', price: 55 };
  localStorage.setItem('CURRENT_ITEM_NAME', SISIG.name);
  localStorage.setItem('CURRENT_ITEM_PRICE', SISIG.price);

  
  const jsonObject = JSON.stringify(SISIG);
  console.log(jsonObject);

  enableButtons();
}


function ADOBO() {
 const input = document.getElementById("orderCount");

  input.value = 0;
  input.value = parseInt(input.value, 10) + 1;


  const ADB = { name: 'HALO-HALO', price: 55 };
  localStorage.setItem('CURRENT_ITEM_NAME', ADB.name);
  localStorage.setItem('CURRENT_ITEM_PRICE', ADB.price);

  
  const jsonObject = JSON.stringify(ADB);
  console.log(jsonObject);

  enableButtons();
}

function MENUDO() {
  const input = document.getElementById("orderCount");

  input.value = 0;
  input.value = parseInt(input.value, 10) + 1;


  const MENUDO = { name: 'MAJA-BLANCA', price: 30 };
  localStorage.setItem('CURRENT_ITEM_NAME', MENUDO.name);
  localStorage.setItem('CURRENT_ITEM_PRICE', MENUDO.price);

  
  const jsonObject = JSON.stringify(MENUDO);
  console.log(jsonObject);

  enableButtons();
}

function PAKBET() {
 const input = document.getElementById("orderCount");

  input.value = 0;
  input.value = parseInt(input.value, 10) + 1;


  const PAKBET = { name: 'Buko Pandan', price: 40 };
  localStorage.setItem('CURRENT_ITEM_NAME', PAKBET.name);
  localStorage.setItem('CURRENT_ITEM_PRICE', PAKBET.price);

  
  const jsonObject = JSON.stringify(MEPAKBETNUDO);
  console.log(jsonObject);

  enableButtons();
}

function enableButtons() {
  const input = document.getElementById("orderCount");
  const buttons = document.querySelectorAll("button");
  buttons.forEach(btn => {
    if (btn.textContent === "+" || btn.textContent === "-") {
      btn.disabled = false;
      input.disabled = false;
    }
  });
  const placeOrderBtn = document.getElementById("placeOrderBtn");
  placeOrderBtn.style.display = "inline";
}
