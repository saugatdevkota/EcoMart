// cart.js - External JavaScript: Product cart functionality
let cartCount = 0;

function addToCart(productName) {
  cartCount++;
  
  // Popup feature
  alert(productName + " added to cart! (Total items: " + cartCount + ")");
  
  // Dynamic content change
  const badge = document.getElementById("cartCount");
  if (badge) {
    badge.textContent = cartCount;
  }
}
