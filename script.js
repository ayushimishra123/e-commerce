// Initialize cart from localStorage or empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let cartCount = cart.length;

// Update cart count on page load
document.getElementById("cart-count").innerText = cartCount;

// Attach event listeners to all "Add to Cart" buttons
document.querySelectorAll(".add-cart").forEach(button => {
  button.addEventListener("click", () => {
    
    // Get product details from card
    const card = button.closest(".card");
    const product = card.querySelector("h2").innerText;
    const price = card.querySelector("p").innerText;

    // Add product to cart array
    cart.push({ product, price });

    // Save updated cart to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // Update cart count
    cartCount = cart.length;
    document.getElementById("cart-count").innerText = cartCount;

    // Show a styled confirmation message
    alert(`✅ ${product} added to cart!\n🛒 Total items: ${cartCount}`);
  });
});
