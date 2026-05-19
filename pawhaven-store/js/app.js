// PawHaven Homepage Logic
document.addEventListener('DOMContentLoaded', () => {
  // Render featured products (top 8 by rating)
  const featured = [...products]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, 8);

  const grid = document.getElementById('featured-products');
  if (grid) {
    grid.innerHTML = featured.map(renderProductCard).join('');
  }
});

// Newsletter handler
function handleNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  alert(`Welcome to PawHaven! 🐾\n\nCheck ${input.value} for your 15% off code: PAWLOVE`);
  input.value = '';
  return false;
}
