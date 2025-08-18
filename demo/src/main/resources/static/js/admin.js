// Orders Management JavaScript
document.addEventListener("DOMContentLoaded", () => {
  loadOrders()
  loadOrderStats()
  setupEventListeners()
})

let currentOrders = []
let currentFilter = "ALL"

function setupEventListeners() {
  // Search functionality
  const searchInput = document.querySelector(".search-box input")
  if (searchInput) {
    searchInput.addEventListener("input", debounce(handleSearch, 300))
  }

  // Filter buttons
  const filterButtons = document.querySelectorAll(".filter-btn")
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      filterButtons.forEach((b) => b.classList.remove("active"))
      this.classList.add("active")
      currentFilter = this.textContent.toUpperCase()
      if (currentFilter === "ALL") currentFilter = ""
      filterOrders()
    })
  })

  // Export button
  const exportBtn = document.querySelector(".btn-secondary")
  if (exportBtn) {
    exportBtn.addEventListener("click", exportOrders)
  }
}

async function loadOrders() {
  try {
    const response = await fetch("/admin/api/orders")
    if (response.ok) {
      currentOrders = await response.json()
      displayOrders(currentOrders)
    } else {
      showNotification("Failed to load orders", "error")
    }
  } catch (error) {
    console.error("Error loading orders:", error)
    showNotification("Error loading orders", "error")
  }
}

async function loadOrderStats() {
  try {
    const response = await fetch("/admin/api/orders/stats")
    if (response.ok) {
      const stats = await response.json()
      updateStatsCards(stats)
    }
  } catch (error) {
    console.error("Error loading order stats:", error)
  }
}

function updateStatsCards(stats) {
  const statCards = document.querySelectorAll(".stat-card")
  if (statCards.length >= 3) {
    statCards[0].querySelector("h3").textContent = stats.totalOrders.toLocaleString()
    statCards[1].querySelector("h3").textContent = stats.pendingOrders.toLocaleString()
    statCards[2].querySelector("h3").textContent = "$" + stats.monthlyRevenue.toLocaleString()
  }
}

function displayOrders(orders) {
  const tbody = document.querySelector(".products-table tbody")
  if (!tbody) return

  tbody.innerHTML = ""

  orders.forEach((order) => {
    const row = createOrderRow(order)
    tbody.appendChild(row)
  })
}

function createOrderRow(order) {
  const row = document.createElement("tr")

  const statusClass = getStatusClass(order.status)
  const formattedDate = new Date(order.orderDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  row.innerHTML = `
        <td><strong>${order.orderNumber}</strong></td>
        <td>
            <div class="product-info">
                <div>
                    <div class="product-name">${order.customerName}</div>
                    <small style="color: #64748b;">${order.customerEmail}</small>
                </div>
            </div>
        </td>
        <td>${formattedDate}</td>
        <td>${order.itemCount || 0} items</td>
        <td><strong>$${order.totalAmount.toFixed(2)}</strong></td>
        <td><span class="status ${statusClass}">${order.status}</span></td>
        <td>
            <div class="action-buttons">
                <button class="btn-icon btn-edit" onclick="viewOrderDetails(${order.id})" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-icon" onclick="updateOrderStatus(${order.id})" title="Update Status">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="printInvoice(${order.id})" title="Print Invoice">
                    <i class="fas fa-print"></i>
                </button>
            </div>
        </td>
    `

  return row
}

function getStatusClass(status) {
  const statusClasses = {
    PENDING: "status-pending",
    PROCESSING: "status-processing",
    SHIPPED: "status-shipped",
    DELIVERED: "status-active",
    CANCELLED: "status-inactive",
  }
  return statusClasses[status] || "status-pending"
}

async function handleSearch(event) {
  const query = event.target.value.trim()

  if (query === "") {
    displayOrders(currentOrders)
    return
  }

  try {
    const response = await fetch(`/admin/api/orders/search?query=${encodeURIComponent(query)}`)
    if (response.ok) {
      const searchResults = await response.json()
      displayOrders(searchResults)
    }
  } catch (error) {
    console.error("Error searching orders:", error)
  }
}

async function filterOrders() {
  if (!currentFilter) {
    displayOrders(currentOrders)
    return
  }

  try {
    const response = await fetch(`/admin/api/orders/status/${currentFilter}`)
    if (response.ok) {
      const filteredOrders = await response.json()
      displayOrders(filteredOrders)
    }
  } catch (error) {
    console.error("Error filtering orders:", error)
  }
}

async function updateOrderStatus(orderId) {
  const newStatus = prompt("Enter new status (PENDING, PROCESSING, SHIPPED, DELIVERED, CANCELLED):")
  if (!newStatus) return

  const validStatuses = ["PENDING", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"]
  if (!validStatuses.includes(newStatus.toUpperCase())) {
    showNotification("Invalid status. Please use: " + validStatuses.join(", "), "error")
    return
  }

  try {
    const response = await fetch(`/admin/api/orders/${orderId}/status`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ status: newStatus.toUpperCase() }),
    })

    if (response.ok) {
      showNotification("Order status updated successfully", "success")
      loadOrders()
      loadOrderStats()
    } else {
      showNotification("Failed to update order status", "error")
    }
  } catch (error) {
    console.error("Error updating order status:", error)
    showNotification("Error updating order status", "error")
  }
}

function viewOrderDetails(orderId) {
  // This would typically open a modal with full order details
  showNotification("Order details view - Feature coming soon", "info")
}

function printInvoice(orderId) {
  // This would generate and print an invoice
  showNotification("Invoice printing - Feature coming soon", "info")
}

function exportOrders() {
  // This would export orders to CSV/Excel
  showNotification("Export functionality - Feature coming soon", "info")
}

// Customer Management JavaScript - Added functionality
let currentCustomers = []
let currentCustomerFilter = "ALL"

// Initialize customer functionality if on customers page
if (window.location.pathname.includes("/customers")) {
  document.addEventListener("DOMContentLoaded", () => {
    loadCustomers()
    loadCustomerStats()
    setupCustomerEventListeners()
  })
}

function setupCustomerEventListeners() {
  // Search functionality
  const searchInput = document.querySelector(".search-box input")
  if (searchInput) {
    searchInput.addEventListener("input", debounce(handleCustomerSearch, 300))
  }

  // Filter buttons
  const filterButtons = document.querySelectorAll(".filter-btn")
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", function () {
      filterButtons.forEach((b) => b.classList.remove("active"))
      this.classList.add("active")
      currentCustomerFilter = this.textContent.toUpperCase()
      if (currentCustomerFilter === "ALL") currentCustomerFilter = ""
      filterCustomers()
    })
  })

  // Add Customer button
  const addCustomerBtn = document.querySelector(".btn-primary")
  if (addCustomerBtn) {
    addCustomerBtn.addEventListener("click", openAddCustomerModal)
  }
}

async function loadCustomers() {
  try {
    const response = await fetch("/admin/api/customers")
    if (response.ok) {
      currentCustomers = await response.json()
      displayCustomers(currentCustomers)
    } else {
      showNotification("Failed to load customers", "error")
    }
  } catch (error) {
    console.error("Error loading customers:", error)
    showNotification("Error loading customers", "error")
  }
}

async function loadCustomerStats() {
  try {
    const response = await fetch("/admin/api/customers/stats")
    if (response.ok) {
      const stats = await response.json()
      updateCustomerStatsCards(stats)
    }
  } catch (error) {
    console.error("Error loading customer stats:", error)
  }
}

function updateCustomerStatsCards(stats) {
  const statCards = document.querySelectorAll(".stat-card")
  if (statCards.length >= 3) {
    statCards[0].querySelector("h3").textContent = stats.totalCustomers.toLocaleString()
    statCards[1].querySelector("h3").textContent = stats.activeCustomers.toLocaleString()
    statCards[2].querySelector("h3").textContent = stats.vipCustomers.toLocaleString()
  }
}

function displayCustomers(customers) {
  const tbody = document.querySelector(".products-table tbody")
  if (!tbody) return

  tbody.innerHTML = ""

  customers.forEach((customer) => {
    const row = createCustomerRow(customer)
    tbody.appendChild(row)
  })
}

function createCustomerRow(customer) {
  const row = document.createElement("tr")

  const statusClass = getCustomerStatusClass(customer.status)
  const formattedDate = new Date(customer.joinDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  const initials = customer.name
    ? customer.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "??"
  const gradientColors = getGradientForCustomer(customer.id)

  row.innerHTML = `
        <td>
            <div class="product-info">
                <div style="width: 40px; height: 40px; border-radius: 50%; background: ${gradientColors}; display: flex; align-items: center; justify-content: center; color: white; font-weight: 600;">${initials}</div>
                <div>
                    <div class="product-name">${customer.name}</div>
                    <small style="color: #64748b;">Customer ID: #CUS-${customer.id.toString().padStart(3, "0")}</small>
                </div>
            </div>
        </td>
        <td>${customer.email}</td>
        <td>${formattedDate}</td>
        <td><strong>${customer.orderCount || 0}</strong></td>
        <td><strong>$${customer.totalSpent ? customer.totalSpent.toFixed(2) : "0.00"}</strong></td>
        <td><span class="status ${statusClass}">${customer.status}</span></td>
        <td>
            <div class="action-buttons">
                <button class="btn-icon btn-edit" onclick="editCustomer(${customer.id})" title="Edit Customer">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon" onclick="viewCustomerOrders(${customer.id})" title="View Orders">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-icon btn-delete" onclick="deleteCustomer(${customer.id})" title="Delete Customer">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </td>
    `

  return row
}

function getCustomerStatusClass(status) {
  const statusClasses = {
    NEW: "status-pending",
    REGULAR: "status-active",
    VIP: "status-shipped",
    INACTIVE: "status-inactive",
  }
  return statusClasses[status] || "status-active"
}

function getGradientForCustomer(id) {
  const gradients = [
    "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    "linear-gradient(135deg, #10b981, #059669)",
    "linear-gradient(135deg, #f59e0b, #d97706)",
    "linear-gradient(135deg, #ef4444, #dc2626)",
    "linear-gradient(135deg, #8b5cf6, #7c3aed)",
    "linear-gradient(135deg, #06b6d4, #0891b2)",
  ]
  return gradients[id % gradients.length]
}

async function handleCustomerSearch(event) {
  const query = event.target.value.trim()

  if (query === "") {
    displayCustomers(currentCustomers)
    return
  }

  try {
    const response = await fetch(`/admin/api/customers/search?q=${encodeURIComponent(query)}`)
    if (response.ok) {
      const searchResults = await response.json()
      displayCustomers(searchResults)
    }
  } catch (error) {
    console.error("Error searching customers:", error)
  }
}

async function filterCustomers() {
  if (!currentCustomerFilter) {
    displayCustomers(currentCustomers)
    return
  }

  try {
    const response = await fetch(`/admin/api/customers/filter?status=${currentCustomerFilter}`)
    if (response.ok) {
      const filteredCustomers = await response.json()
      displayCustomers(filteredCustomers)
    }
  } catch (error) {
    console.error("Error filtering customers:", error)
  }
}

function openAddCustomerModal() {
  // Create modal if it doesn't exist
  let modal = document.getElementById("customerModal")
  if (!modal) {
    createCustomerModal()
    modal = document.getElementById("customerModal")
  }

  // Reset form
  document.getElementById("customerForm").reset()
  document.getElementById("customerId").value = ""
  document.querySelector("#customerModal .modal-header h2").textContent = "Add New Customer"

  modal.classList.add("show")
}

function createCustomerModal() {
  const modalHTML = `
    <div id="customerModal" class="modal">
      <div class="modal-content">
        <div class="modal-header">
          <h2>Add New Customer</h2>
          <button type="button" class="close-btn" onclick="closeCustomerModal()">&times;</button>
        </div>
        <form id="customerForm">
          <input type="hidden" id="customerId">
          <div class="form-grid">
            <div class="form-group">
              <label for="customerName">Full Name *</label>
              <input type="text" id="customerName" name="name" required>
            </div>
            <div class="form-group">
              <label for="customerEmail">Email *</label>
              <input type="email" id="customerEmail" name="email" required>
            </div>
            <div class="form-group">
              <label for="customerPhone">Phone</label>
              <input type="tel" id="customerPhone" name="phone">
            </div>
            <div class="form-group">
              <label for="customerStatus">Status</label>
              <select id="customerStatus" name="status">
                <option value="NEW">New</option>
                <option value="REGULAR" selected>Regular</option>
                <option value="VIP">VIP</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>
          <div class="form-group">
            <label for="customerAddress">Address</label>
            <textarea id="customerAddress" name="address" rows="3"></textarea>
          </div>
          <div class="form-group">
            <label for="customerNotes">Notes</label>
            <textarea id="customerNotes" name="notes" rows="3"></textarea>
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-secondary" onclick="closeCustomerModal()">Cancel</button>
            <button type="submit" class="btn btn-primary">Save Customer</button>
          </div>
        </form>
      </div>
    </div>
  `

  document.body.insertAdjacentHTML("beforeend", modalHTML)

  // Add form submit handler
  document.getElementById("customerForm").addEventListener("submit", handleCustomerSubmit)
}

function closeCustomerModal() {
  const modal = document.getElementById("customerModal")
  if (modal) {
    modal.classList.remove("show")
  }
}

async function handleCustomerSubmit(event) {
  event.preventDefault()

  const formData = new FormData(event.target)
  const customerData = Object.fromEntries(formData.entries())
  const customerId = document.getElementById("customerId").value

  if (customerData.orderCount) customerData.orderCount = parseInt(customerData.orderCount)
  if (customerData.totalSpent) customerData.totalSpent = parseFloat(customerData.totalSpent)
  console.log(customerData)
  try {
    const url = customerId ? `/admin/api/customers/${customerId}` : "/admin/api/customers"
    const method = customerId ? "PUT" : "POST"

    const response = await fetch(url, {
      method: method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(customerData),
    })

    if (response.ok) {
      showNotification(customerId ? "Customer updated successfully" : "Customer added successfully", "success")
      closeCustomerModal()
      loadCustomers()
      loadCustomerStats()
    } else {
      const error = await response.json()
      showNotification(error.error || "Failed to save customer", "error")
    }
  } catch (error) {
    console.error("Error saving customer:", error)
    showNotification("Error saving customer", "error")
  }
}

async function editCustomer(customerId) {
  try {
    const response = await fetch(`/admin/api/customers/${customerId}`)
    if (response.ok) {
      const customer = await response.json()

      // Create modal if it doesn't exist
      let modal = document.getElementById("customerModal")
      if (!modal) {
        createCustomerModal()
        modal = document.getElementById("customerModal")
      }

      // Populate form
      document.getElementById("customerId").value = customer.id
      document.getElementById("customerName").value = customer.name || ""
      document.getElementById("customerEmail").value = customer.email || ""
      document.getElementById("customerPhone").value = customer.phone || ""
      document.getElementById("customerStatus").value = customer.status || "REGULAR"
      document.getElementById("customerAddress").value = customer.address || ""
      document.getElementById("customerNotes").value = customer.notes || ""

      document.querySelector("#customerModal .modal-header h2").textContent = "Edit Customer"
      modal.classList.add("show")
    }
  } catch (error) {
    console.error("Error loading customer:", error)
    showNotification("Error loading customer details", "error")
  }
}

async function deleteCustomer(customerId) {
  if (!confirm("Are you sure you want to delete this customer? This action cannot be undone.")) {
    return
  }

  try {
    const response = await fetch(`/admin/api/customers/${customerId}`, {
      method: "DELETE",
    })

    if (response.ok) {
      showNotification("Customer deleted successfully", "success")
      loadCustomers()
      loadCustomerStats()
    } else {
      showNotification("Failed to delete customer", "error")
    }
  } catch (error) {
    console.error("Error deleting customer:", error)
    showNotification("Error deleting customer", "error")
  }
}

function viewCustomerOrders(customerId) {
  // This would typically redirect to orders page filtered by customer
  showNotification("Customer orders view - Feature coming soon", "info")
}

// Utility functions
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

function showNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.textContent = message

  // Add to page
  document.body.appendChild(notification)

  // Show notification
  setTimeout(() => notification.classList.add("show"), 100)

  // Remove after 3 seconds
  setTimeout(() => {
    notification.classList.remove("show")
    setTimeout(() => document.body.removeChild(notification), 300)
  }, 3000)
}
