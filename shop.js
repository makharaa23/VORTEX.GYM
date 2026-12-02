const cart = JSON.parse(localStorage.getItem('makahara-cart') || '[]');
const cartToast = document.getElementById('cart-toast');
let cartToastTimer;

function translate(key, values) {
  return window.vortexI18n ? window.vortexI18n.t(key, values) : key;
}

function showCartToast() {
  clearTimeout(cartToastTimer);
  cartToast.classList.add('is-visible');
  cartToastTimer = setTimeout(() => cartToast.classList.remove('is-visible'), 1800);
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const countElement = document.getElementById('cart-count');
  if (countElement) countElement.textContent = count;

  document.getElementById('cart-total').textContent = total.toFixed(2) + '\u20be';
  document.getElementById('checkout-total').textContent = total.toFixed(2) + '\u20be';
  document.getElementById('cart-items').innerHTML = cart.length
    ? cart.map((item, index) => `<div class="cart-item"><div><strong>${item.name}</strong><span>${translate('{price} each', { price: `${item.price.toFixed(2)}\u20be` })}</span></div><div class="cart-item-actions"><input class="cart-qty" type="number" min="1" max="20" value="${item.quantity}" data-index="${index}" aria-label="Quantity"><button type="button" class="remove-item" data-index="${index}" aria-label="Remove">&times;</button></div></div>`).join('')
    : `<p class="empty-cart">${translate('Your cart is empty.')}</p>`;
  document.getElementById('checkout-link').classList.toggle('disabled', cart.length === 0);
  localStorage.setItem('makahara-cart', JSON.stringify(cart));
}

document.querySelectorAll('.add-cart').forEach(button => {
  button.addEventListener('click', () => {
    const quantity = Math.max(1, Math.min(20, Number(button.parentElement.querySelector('.qty').value) || 1));
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const existing = cart.find(item => item.name === name);
    if (existing) existing.quantity = Math.min(20, existing.quantity + quantity);
    else cart.push({ name, price, quantity });
    updateCart();
    showCartToast();
  });
});

document.getElementById('cart-items').addEventListener('change', event => {
  if (event.target.classList.contains('cart-qty')) {
    const item = cart[Number(event.target.dataset.index)];
    if (item) item.quantity = Math.max(1, Math.min(20, Number(event.target.value) || 1));
    updateCart();
  }
});

document.getElementById('cart-items').addEventListener('click', event => {
  if (event.target.classList.contains('remove-item')) {
    cart.splice(Number(event.target.dataset.index), 1);
    updateCart();
  }
});

document.getElementById('checkout-link').addEventListener('click', event => {
  if (!cart.length) event.preventDefault();
});

document.getElementById('checkout-form').addEventListener('submit', event => {
  event.preventDefault();
  alert(translate('Demo checkout only. No payment has been processed.'));
});

document.addEventListener('vortex-language-change', updateCart);

window.addEventListener('storage', event => {
  if (event.key === 'makahara-cart') {
    const updatedCart = JSON.parse(event.newValue || '[]');
    cart.splice(0, cart.length, ...updatedCart);
    updateCart();
  }
});

updateCart();
