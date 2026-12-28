document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartCount = document.getElementById("cartCount");
  const cartItems = document.getElementById("cartItems");
  const cartTotal = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBody = document.getElementById("cartToastBody");
  const cartToast = new bootstrap.Toast(toastEl, { delay: 2200 });

  // Render cart modal and badge
  function updateCartUI() {
    cartCount.textContent = cart.length;
    cartItems.innerHTML = "";

    if (cart.length === 0) {
      cartItems.innerHTML =
        '<li class="list-group-item text-muted text-center">Your cart is empty.</li>';
      cartTotal.textContent = "RM 0.00";
      return;
    }

    let total = 0;
    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `<span>${item.name}</span><span class="fw-semibold">RM ${item.price.toFixed(2)}</span>`;
      cartItems.appendChild(li);
    });

    cartTotal.textContent = `RM ${total.toFixed(2)}`;
  }

  // Add to Cart button clicks
  document.querySelectorAll(".add-to-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      cart.push({ name, price });
      updateCartUI();

      toastBody.textContent = `${name} added to cart!`;
      cartToast.show();
    });
  });

  // Clear Cart
  clearCartBtn.addEventListener("click", () => {
    cart.length = 0;
    updateCartUI();
  });

  // Contact form feedback
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    contactSuccess.classList.remove("d-none");
    contactForm.reset();
  });

  // Dynamic footer year
  document.getElementById("year").textContent = new Date().getFullYear();
});