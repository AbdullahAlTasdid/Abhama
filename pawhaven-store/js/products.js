// PawHaven Product Data
const products = [
  {
    id: 1,
    name: "Calming Donut Pet Bed",
    price: 39.99,
    comparePrice: 69.99,
    category: "beds",
    emoji: "🛏️",
    rating: 4.9,
    reviews: 2847,
    badge: "Best Seller",
    description: "Ultra-soft faux fur donut bed that cradles your pet in 360° comfort. The raised rim creates a sense of security, reducing anxiety and promoting deeper sleep. Machine washable, non-slip bottom."
  },
  {
    id: 2,
    name: "Portable Dog Water Bottle",
    price: 19.99,
    comparePrice: 34.99,
    category: "travel",
    emoji: "🍶",
    rating: 4.8,
    reviews: 1923,
    badge: "Trending",
    description: "One-handed operation leak-proof water bottle with built-in drinking trough. BPA-free, holds 550ml. Perfect for walks, hikes, and road trips. Your pup stays hydrated anywhere."
  },
  {
    id: 3,
    name: "Self-Cleaning Slicker Brush",
    price: 24.99,
    comparePrice: 44.99,
    category: "grooming",
    emoji: "🪮",
    rating: 4.7,
    reviews: 1456,
    badge: "Popular",
    description: "One-click self-cleaning removes trapped fur instantly. Fine bent wire bristles gently remove tangles, loose hair, and dirt. Ergonomic grip reduces hand fatigue. Works on all coat types."
  },
  {
    id: 4,
    name: "Pet Car Safety Seat",
    price: 49.99,
    comparePrice: 89.99,
    category: "travel",
    emoji: "🚗",
    rating: 4.8,
    reviews: 987,
    badge: "New",
    description: "Elevated car seat with safety harness clip. Waterproof base, machine-washable cover, and adjustable straps fit any car. Gives your pet a window view while staying safe and secure."
  },
  {
    id: 5,
    name: "Interactive Puzzle Treat Toy",
    price: 16.99,
    comparePrice: 29.99,
    category: "toys",
    emoji: "🧩",
    rating: 4.6,
    reviews: 2103,
    badge: "",
    description: "Slow-feeder puzzle toy that challenges your pet mentally. Multiple difficulty levels keep them engaged. Reduces boredom, anxiety, and destructive behavior. Dishwasher safe."
  },
  {
    id: 6,
    name: "Orthopedic Memory Foam Bed",
    price: 54.99,
    comparePrice: 99.99,
    category: "beds",
    emoji: "🛋️",
    rating: 4.9,
    reviews: 1678,
    badge: "Premium",
    description: "Medical-grade memory foam supports joints and relieves pressure points. Ideal for senior pets or those recovering from surgery. Removable waterproof liner, machine-washable cover."
  },

  {
    id: 7,
    name: "Calming Anxiety Chew Toys",
    price: 14.99,
    comparePrice: 24.99,
    category: "wellness",
    emoji: "🦴",
    rating: 4.5,
    reviews: 1234,
    badge: "",
    description: "Natural rubber chew toys infused with calming lavender scent. Helps reduce stress during thunderstorms, fireworks, or separation. Durable, non-toxic, veterinarian recommended."
  },
  {
    id: 8,
    name: "Pet Grooming Gloves",
    price: 12.99,
    comparePrice: 22.99,
    category: "grooming",
    emoji: "🧤",
    rating: 4.6,
    reviews: 3210,
    badge: "Value Pick",
    description: "Gentle deshedding gloves that feel like a massage to your pet. 260 silicone tips catch loose fur effortlessly. Works on cats and dogs, wet or dry. Pair included."
  },
  {
    id: 9,
    name: "Collapsible Travel Bowl Set",
    price: 11.99,
    comparePrice: 19.99,
    category: "travel",
    emoji: "🥣",
    rating: 4.7,
    reviews: 876,
    badge: "",
    description: "Set of 2 FDA-approved silicone bowls that collapse flat for easy carrying. Clip-on carabiner attaches to any bag or leash. Holds 12oz each. Dishwasher safe."
  },
  {
    id: 10,
    name: "Heated Self-Warming Mat",
    price: 29.99,
    comparePrice: 49.99,
    category: "beds",
    emoji: "🔥",
    rating: 4.8,
    reviews: 654,
    badge: "Winter Fav",
    description: "Self-heating thermal mat reflects your pet's body heat back. No electricity needed. Anti-slip bottom, removable plush cover. Perfect for cold floors, crates, and outdoor shelters."
  },
  {
    id: 11,
    name: "Automatic Nail Grinder",
    price: 22.99,
    comparePrice: 39.99,
    category: "grooming",
    emoji: "💅",
    rating: 4.4,
    reviews: 1567,
    badge: "",
    description: "Ultra-quiet motor with 2-speed settings. Diamond bit grinder files nails safely without pain. LED light illuminates the quick. USB rechargeable, cordless design."
  },
  {
    id: 12,
    name: "Rope & Ball Play Set",
    price: 18.99,
    comparePrice: 32.99,
    category: "toys",
    emoji: "🎾",
    rating: 4.7,
    reviews: 2456,
    badge: "Bundle",
    description: "5-piece playtime set includes rope tug, tennis balls, squeaky ball, and frisbee. Made from non-toxic natural cotton and rubber. Great for fetch, tug-of-war, and solo play."
  }
];

// Helper to render a product card
function renderProductCard(product) {
  const savePercent = Math.round((1 - product.price / product.comparePrice) * 100);
  return `
    <div class="product-card" onclick="window.location='product.html?id=${product.id}'">
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      <div class="product-image">${product.emoji}</div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <div class="product-rating">
          ${'⭐'.repeat(Math.round(product.rating))} <span>(${product.reviews.toLocaleString()})</span>
        </div>
        <div class="price">
          <span class="current">$${product.price.toFixed(2)}</span>
          <span class="original">$${product.comparePrice.toFixed(2)}</span>
        </div>
        <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
      </div>
    </div>
  `;
}
