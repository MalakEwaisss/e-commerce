// Global variables
let currentEditId = null

// Initialize page when DOM loads
document.addEventListener("DOMContentLoaded", () => {
  loadProducts()
  loadStats()
  setupEventListeners()
})

// Setup event listeners
function setupEventListeners() {
  // Search functionality
  const searchInput = document.querySelector(".search-box input");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const query = this.value.trim();
      if (query.length > 0) {
        searchProducts(query);
      } else {
        loadProducts();
      }
    });
  }

  // Filter buttons (will be bound after categories are loaded)
  // Form submit
  const productForm = document.getElementById("productForm");
  if (productForm) {
    productForm.addEventListener("submit", handleFormSubmit);
  }

  // Add product button
  const addProductBtn = document.getElementById("addProductBtn");
  if (addProductBtn) {
    addProductBtn.addEventListener("click", function () {
      currentEditId = null;
      document.getElementById("modalTitle").textContent = "Add Product";
      document.getElementById("productForm").reset();
      document.getElementById("productModal").style.display = "block";
    });
  }

  // Close modal button
  const closeModalBtn = document.getElementById("closeModalBtn");
  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", closeModal);
  }
}

// Load categories and render filter buttons and select options
function loadCategories() {
  return fetch('/admin/api/categories')
    .then(res => res.json())
    .then(categories => {
      // Render filter buttons
      const filters = document.getElementById('categoryFilters');
      if (filters) {
        filters.innerHTML =
          `<button class="filter-btn active" data-category="">All</button>` +
          categories.map(cat =>
            `<button class="filter-btn" data-category="${cat.name}">${cat.name}</button>`
          ).join('');
      }
      // Render select options
      const select = document.getElementById('productCategory');
      if (select) {
        select.innerHTML = '<option value="">Select Category</option>' +
          categories.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('');
      }
      // Rebind filter button events
      setupCategoryFilterEvents();
    });
}

function setupCategoryFilterEvents() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.onclick = function () {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const category = this.dataset.category;
      if (!category) {
        loadProducts();
      } else {
        filterByCategory(category);
      }
    };
  });
}

// Open edit product modal
function openEditModal(productId) {
  currentEditId = productId
  document.getElementById("modalTitle").textContent = "Edit Product"

  // Fetch product data and populate form
  fetch(`/admin/api/products/${productId}`)
    .then((response) => response.json())
    .then((product) => {
      document.getElementById("productName").value = product.name || ""
      document.getElementById("productSku").value = product.sku || ""
      document.getElementById("productCategory").value = product.category || ""
      document.getElementById("productPrice").value = product.price || ""
      document.getElementById("productStock").value = product.stock || ""
      document.getElementById("productStatus").value = product.status || ""
      document.getElementById("productDescription").value = product.description || ""
      // document.getElementById("productImage").value = product.imageUrl || ""

      document.getElementById("productModal").style.display = "block"
    })
    .catch((error) => {
      console.error("Error fetching product:", error)
      showNotification("Error loading product data", "error")
    })
}

// Open add product modal
function openAddModal() {
  currentEditId = null;
  document.getElementById("modalTitle").textContent = "Add New Product";
  document.getElementById("productForm").reset();
  document.getElementById("productModal").style.display = "block";
  loadCategories(); // <-- Add this line
}

// Close modal
function closeModal() {
  document.getElementById("productModal").style.display = "none"
  currentEditId = null
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault()

  const form = e.target
  const formData = new FormData(form) // this includes all inputs, including the file

  const url = currentEditId
      ? `/admin/api/products/${currentEditId}`
      : "/admin/api/products"
  const method = currentEditId ? "PUT" : "POST"
  console.log("I AM HERE")
  console.log(method)
  fetch(url, {
    method: method,
    body: formData, // send multipart/form-data
  })
      .then((response) => {
        if (response.ok) {
          return response.json()
        }
        throw new Error("Failed to save product")
      })
      .then((data) => {
        showNotification(
            currentEditId
                ? "Product updated successfully!"
                : "Product added successfully!",
            "success"
        )
        closeModal()
        loadProducts()
        loadStats()
      })
      .catch((error) => {
        console.error("Error saving product:", error)
        showNotification("Error saving product", "error")
      })
}

// Load all products
function loadProducts() {
  fetch("/admin/api/products")
    .then((response) => response.json())
    .then((products) => {
      displayProducts(products)
    })
    .catch((error) => {
      console.error("Error loading products:", error)
      showNotification("Error loading products", "error")
    })
}

// Display products in grid
function displayProducts(products) {
  const grid = document.getElementById("productsGrid")
  if (!grid) return

  if (products.length === 0) {
    grid.innerHTML = '<p style="text-align: center; color: #64748b; grid-column: 1 / -1;">No products found</p>'
    return
  }

  grid.innerHTML = products
    .map(
      (product) => `
        <div class="stat-card" style="flex-direction: column; align-items: stretch; padding: 1.5rem;">
            <img src="${product.imageUrl}" 
                 alt="${product.name}" 
                 style="width: 100%; height: 200px; object-fit: cover; border-radius: 12px; margin-bottom: 1rem;">
            <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem; color: #1e293b;">${product.name}</h3>
            <p style="color: #64748b; margin-bottom: 1rem;">${product.description || "No description available"}</p>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                <span style="font-size: 1.5rem; font-weight: 700; color: #3b82f6;">$${product.price}</span>
                <span class="status ${getStatusClass(product.status)}">${product.status}</span>
            </div>
            <div style="display: flex; gap: 0.5rem;">
                <button class="btn btn-secondary" onclick="openEditModal(${product.id})" style="flex: 1;">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-danger" onclick="deleteProduct(${product.id})" style="flex: 1;">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `,
    )
    .join("")
}

// Get status CSS class
function getStatusClass(status) {
  switch (status) {
    case "Active":
      return "status-active"
    case "Inactive":
      return "status-inactive"
    case "Out of Stock":
      return "status-out-of-stock"
    default:
      return "status-active"
  }
}

// Search products
function searchProducts(query) {
  fetch(`/admin/api/products/search?query=${encodeURIComponent(query)}`)
    .then((response) => response.json())
    .then((products) => {
      displayProducts(products)
    })
    .catch((error) => {
      console.error("Error searching products:", error)
      showNotification("Error searching products", "error")
    })
}

// Filter by category
function filterByCategory(category) {
  fetch(`/admin/api/products/category/${encodeURIComponent(category)}`)
    .then((response) => response.json())
    .then((products) => {
      displayProducts(products)
    })
    .catch((error) => {
      console.error("Error filtering products:", error)
      showNotification("Error filtering products", "error")
    })
}

// Delete product
function deleteProduct(productId) {
  if (!confirm("Are you sure you want to delete this product?")) {
    return
  }

  fetch(`/admin/api/products/${productId}`, {
    method: "DELETE",
  })
    .then((response) => {
      if (response.ok) {
        showNotification("Product deleted successfully!", "success")
        loadProducts()
        loadStats()
      } else {
        throw new Error("Failed to delete product")
      }
    })
    .catch((error) => {
      console.error("Error deleting product:", error)
      showNotification("Error deleting product", "error")
    })
}

// Load statistics
function loadStats() {
  fetch("/admin/api/products/stats")
    .then((response) => response.json())
    .then((stats) => {
      updateStatsDisplay(stats)
    })
    .catch((error) => {
      console.error("Error loading stats:", error)
    })
}

// Update stats display
function updateStatsDisplay(stats) {
  const statCards = document.querySelectorAll(".stat-card h3")
  if (statCards.length >= 3) {
    statCards[0].textContent = stats.totalProducts || "0"
    // You can add more stats here based on your needs
  }
}

// Show notification
function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.textContent = message

  // Style the notification
  notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `

  // Set background color based on type
  switch (type) {
    case "success":
      notification.style.backgroundColor = "#10b981"
      break
    case "error":
      notification.style.backgroundColor = "#ef4444"
      break
    default:
      notification.style.backgroundColor = "#3b82f6"
  }

  // Add to page
  document.body.appendChild(notification)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.remove()
  }, 3000)
}

// Close modal when clicking outside
window.onclick = (event) => {
  const modal = document.getElementById("productModal")
  if (event.target === modal) {
    closeModal()
  }
}
