// index.js - Dynamically loads products for index.html

document.addEventListener("DOMContentLoaded", function() {
  loadNewArrivals();
  loadTopSelling();
});

function loadNewArrivals() {
  fetch("/admin/api/products/new-arrivals")
    .then(res => res.json())
    .then(products => {
      renderProductsGrid(products, "newArrivalsGrid");
    });
}

function loadTopSelling() {
  fetch("/admin/api/products/top-selling")
    .then(res => res.json())
    .then(products => {
      renderProductsGrid(products, "topSellingGrid");
    });
}

function renderProductsGrid(products, gridId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;
  grid.innerHTML = products.map(product => `
    <div class="product-card">
      <a href="product-details.html?id=${product.id}" class="product-link">
        <img src="${product.imageUrl ? product.imageUrl : '/images/default.png'}" alt="${product.name}" class="product-image">
        <h3 class="product-name">${product.name}</h3>
      </a>
      <div class="product-rating">
        <span class="stars">★★★★★</span>
        <span class="rating-text">4.5/5</span>
      </div>
      <div class="product-price">
        <span class="current-price">$${product.price}</span>
      </div>
    </div>
  `).join("");
}
