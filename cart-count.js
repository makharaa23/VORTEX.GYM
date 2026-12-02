function updateCartCount() {
  const cartItems = JSON.parse(localStorage.getItem('makahara-cart') || '[]');
  const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  document.querySelectorAll('#cart-count').forEach(element => {
    element.textContent = count;
  });
}

updateCartCount();

window.addEventListener('storage', event => {
  if (event.key === 'makahara-cart') updateCartCount();
});
