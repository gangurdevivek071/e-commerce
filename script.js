// Sample product data
const products = [
  {
    id: 1,
    title: "Wireless Headphones",
    price: 59.99,
    image: "https://via.placeholder.com/220x160.png?text=Wireless+Headphones"
  },
  {
    id: 2,
    title: "Smart Watch",
    price: 99.99,
    image: "https://via.placeholder.com/220x160.png?text=Smart+Watch"
  },
  {
    id: 3,
    title: "Bluetooth Speaker",
    price: 39.99,
    image: "https://via.placeholder.com/220x160.png?text=Bluetooth+Speaker"
  },
  {
    id: 4,
    title: "Fitness Tracker",
    price: 49.99,
    image: "https://via.placeholder.com/220x160.png?text=Fitness+Tracker"
  }
];

const productGrid = document.getElementById('product-grid');
const cartCount = document.getElementById('cart-count');
let cartItems = 0;

// Render products dynamically
function renderProducts() {
  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
      <img src="${product.image}" alt="${product.title}" class="product-image" />
      <div class="product-title">${product.title}</div>
      <div class="product-price">$${product.price.toFixed(2)}</div>
      <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
    `;

    productGrid.appendChild(card);
  });
}

// Update the cart count display
function updateCartCount() {
  cartCount.textContent = cartItems;
}

// Event delegation for Add to Cart buttons
productGrid.addEventListener('click', e => {
  if (e.target.classList.contains('add-to-cart')) {
    cartItems++;
    updateCartCount();
    alert('Product added to cart!');
  }
});

// Initialize the site
renderProducts();
updateCartCount();
 