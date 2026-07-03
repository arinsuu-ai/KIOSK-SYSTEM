document.getElementById('dineInBtn').addEventListener('click', () => {
    localStorage.setItem('ORDER_TYPE', 'DINE IN');
    window.location.href = 'orderDisplay.html';
  });

  document.getElementById('takeOutBtn').addEventListener('click', () => {
    localStorage.setItem('ORDER_TYPE', 'TAKE OUT');
    window.location.href = 'orderDisplay.html';
  });