// PawHaven Collections Page Logic
let currentCategory = 'all';
let currentSort = 'featured';

document.addEventListener('DOMContentLoaded', () => {
  // Check URL for category
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat');
  if (cat) {
    currentCategory = cat;
    // Activate the correct filter tag
    document.querySelectorAll('.filter-tag').forEach(tag => {
      tag.classList.toggle('active', tag.dataset.cat === cat);
    });
    updateCollectionHeader(cat);
  }

  renderProducts();

  // Filter tag clicks
  document.querySelectorAll('.filter-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      currentCategory = tag.dataset.cat;
      updateCollectionHeader(currentCategory);
      renderProducts();
    });
  });
});

function updateCollectionHeader(cat) {
  const titles = {
    all: 'All Products',
    beds: 'Beds & Comfort',
    travel: 'Travel Gear',
    grooming: 'Grooming',
    toys: 'Toys & Play',
    wellness: 'Wellness'
  };
  const descs = {
    all: 'Everything your pet needs for a happy, comfortable life',
    beds: 'Cozy beds and mats for the deepest, most restful sleep',
    travel: 'Adventure-ready gear for on-the-go pet parents',
    grooming: 'Keep your pet looking and feeling their best',
    toys: 'Interactive toys that stimulate and entertain',
    wellness: 'Health and wellness products for a happier pet'
  };
  const titleEl = document.getElementById('collection-title');
  const descEl = document.getElementById('collection-desc');
  if (titleEl) titleEl.textContent = titles[cat] || 'All Products';
  if (descEl) descEl.textContent = descs[cat] || descs.all;
}

function renderProducts() {
  let filtered = currentCategory === 'all'
    ? [...products]
    : products.filter(p => p.category === currentCategory);

  filtered = sortProductList(filtered, currentSort);

  const grid = document.getElementById('product-grid');
  if (grid) {
    grid.innerHTML = filtered.map(renderProductCard).join('');
  }
}

function sortProducts(sortBy) {
  currentSort = sortBy;
  renderProducts();
}

function sortProductList(list, sortBy) {
  switch (sortBy) {
    case 'price-low': return list.sort((a, b) => a.price - b.price);
    case 'price-high': return list.sort((a, b) => b.price - a.price);
    case 'rating': return list.sort((a, b) => b.rating - a.rating);
    default: return list;
  }
}
