// PawHaven Cart System
let cart = JSON.parse(localStorage.getItem('pawhaven_cart') || '[]');

function saveCart() {
  localStorage.setItem('pawhaven_cart', JSON.stringify(cart));
  updateCartUI();
}

function addToCart(productId, qty = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty });
  }
  saveCart();
  openCart();
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  saveCart();
}

function getCartTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function updateCartUI() {
  // Update count badge
  const countEl = document.getElementById('cart-count');
  if (countEl) countEl.textContent = getCartCount();

  // Update cart items
  const itemsEl = document.getElementById('cart-items');
  const footerEl = document.getElementById('cart-footer');
  const totalEl = document.getElementById('cart-total-price');

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="icon">🛒</div>
        <p>Your cart is empty</p>
        <a href="collections.html" class="btn btn-secondary" style="margin-top:15px;font-size:0.85rem;padding:10px 20px;">Start Shopping</a>
      </div>`;
    if (footerEl) footerEl.style.display = 'none';
  } else {
    itemsEl.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-image">${item.emoji}</div>
        <div class="cart-item-details">
          <h4>${item.name}</h4>
          <div class="cart-item-price">$${item.price.toFixed(2)} × ${item.qty}</div>
          <button class="cart-item-remove" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
      </div>`).join('');
    if (footerEl) footerEl.style.display = 'block';
    if (totalEl) totalEl.textContent = '$' + getCartTotal().toFixed(2);
  }
}


function openCart() {
  document.getElementById('cart-drawer').classList.add('active');
  document.getElementById('cart-overlay').classList.add('active');
}

function closeCart() {
  document.getElementById('cart-drawer').classList.remove('active');
  document.getElementById('cart-overlay').classList.remove('active');
}

// Cart event listeners
document.addEventListener('DOMContentLoaded', () => {
  updateCartUI();

  const toggle = document.getElementById('cart-toggle');
  if (toggle) toggle.addEventListener('click', (e) => { e.preventDefault(); openCart(); });

  const close = document.getElementById('cart-close');
  if (close) close.addEventListener('click', closeCart);

  const overlay = document.getElementById('cart-overlay');
  if (overlay) overlay.addEventListener('click', closeCart);
});
