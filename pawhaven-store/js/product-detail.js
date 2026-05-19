// PawHaven Product Detail Page
let currentProduct = null;
let currentQty = 1;

document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id')) || 1;

  currentProduct = products.find(p => p.id === id) || products[0];
  renderProductDetail();
  renderRelatedProducts();
});

function renderProductDetail() {
  const p = currentProduct;
  const savePercent = Math.round((1 - p.price / p.comparePrice) * 100);

  document.title = `${p.name} - PawHaven`;
  document.getElementById('product-emoji').textContent = p.emoji;
  document.getElementById('product-title').textContent = p.name;
  document.getElementById('product-price').textContent = `$${p.price.toFixed(2)}`;
  document.getElementById('product-compare').textContent = `$${p.comparePrice.toFixed(2)}`;
  document.getElementById('product-save').textContent = `SAVE ${savePercent}%`;
  document.getElementById('product-desc').textContent = p.description;
  document.getElementById('product-rating').innerHTML =
    `${'⭐'.repeat(Math.round(p.rating))} <span>(${p.reviews.toLocaleString()} reviews)</span>`;
}

function renderRelatedProducts() {
  const related = products
    .filter(p => p.id !== currentProduct.id && p.category === currentProduct.category)
    .slice(0, 4);

  // If not enough in same category, fill with others
  if (related.length < 4) {
    const others = products
      .filter(p => p.id !== currentProduct.id && !related.find(r => r.id === p.id))
      .slice(0, 4 - related.length);
    related.push(...others);
  }

  const grid = document.getElementById('related-products');
  if (grid) grid.innerHTML = related.map(renderProductCard).join('');
}

function changeQty(delta) {
  currentQty = Math.max(1, Math.min(10, currentQty + delta));
  document.getElementById('qty-input').value = currentQty;
}

function addCurrentProduct() {
  if (currentProduct) {
    addToCart(currentProduct.id, currentQty);
  }
}
