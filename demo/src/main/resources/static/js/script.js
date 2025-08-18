// SHOP.CO Homepage JavaScript
// Handles interactive functionality and user experience enhancements

document.addEventListener('DOMContentLoaded', function () {
    console.log('SHOP.CO homepage loaded successfully');

    // Initialize all functionality
    initializeTopBanner();
    initializeNavigation();
    initializeTestimonials();
    initializeNewsletter();
    initializeAnimations();
    initializeSearch();
    initializeDynamicData();
});

/**
 * Top Banner Functionality
 * Handles the dismissible top banner
 */
function initializeTopBanner() {
    const topBanner = document.getElementById('topBanner');
    const closeBanner = document.getElementById('closeBanner');

    if (!topBanner || !closeBanner) return;

    // Check if banner was previously dismissed
    if (localStorage.getItem('bannerDismissed')) {
        topBanner.style.display = 'none';
        return;
    }

    // Close banner functionality
    closeBanner.addEventListener('click', function () {
        topBanner.style.opacity = '0';
        topBanner.style.transform = 'translateY(-100%)';

        setTimeout(() => {
            topBanner.style.display = 'none';
            localStorage.setItem('bannerDismissed', 'true');
        }, 300);
    });

    // Add smooth transition
    topBanner.style.transition = 'all 0.3s ease';
}

/**
 * Navigation Functionality
 * Handles dropdown menus and mobile navigation
 */
function initializeNavigation() {
    const dropdowns = document.querySelectorAll('.dropdown');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const pageMap = {
        'index.html': 'Home',
        'about.html': 'About',
        'services.html': 'Services',
        'contact.html': 'Contact',
        'categories.html': 'Shop',
        'cart.html': 'Cart',
        'product-details.html': 'Shop',
        'login.html': 'Login'
    };

    // Dropdown functionality
    dropdowns.forEach(dropdown => {
        const dropdownMenu = dropdown.querySelector('.dropdown-menu');

        // Handle hover for desktop
        if (window.innerWidth > 768) {
            dropdown.addEventListener('mouseenter', function () {
                dropdownMenu.style.opacity = '1';
                dropdownMenu.style.visibility = 'visible';
                dropdownMenu.style.transform = 'translateY(0)';
            });

            dropdown.addEventListener('mouseleave', function () {
                dropdownMenu.style.opacity = '0';
                dropdownMenu.style.visibility = 'hidden';
                dropdownMenu.style.transform = 'translateY(-10px)';
            });
        }

        // Handle click for mobile
        dropdown.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                const isOpen = dropdownMenu.style.opacity === '1';

                // Close all other dropdowns
                dropdowns.forEach(otherDropdown => {
                    if (otherDropdown !== dropdown) {
                        const otherMenu = otherDropdown.querySelector('.dropdown-menu');
                        otherMenu.style.opacity = '0';
                        otherMenu.style.visibility = 'hidden';
                        otherMenu.style.transform = 'translateY(-10px)';
                    }
                });

                // Toggle current dropdown
                if (isOpen) {
                    dropdownMenu.style.opacity = '0';
                    dropdownMenu.style.visibility = 'hidden';
                    dropdownMenu.style.transform = 'translateY(-10px)';
                } else {
                    dropdownMenu.style.opacity = '1';
                    dropdownMenu.style.visibility = 'visible';
                    dropdownMenu.style.transform = 'translateY(0)';
                }
            }
        });
    });

    // Mobile menu toggle
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.toggle('open');
            mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
        });
    }

    // Active link highlighting
    const current = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-menu a, .nav-left > a.logo').forEach(a => {
        const href = a.getAttribute('href');
        if (!href) return;
        const target = href.split('?')[0];
        if ((current === '' && target === 'index.html') || current === target) {
            if (a.classList.contains('logo')) return;
            a.classList.add('active');
        }
    });

    // Handle window resize
    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
            // Reset mobile-specific styles
            dropdowns.forEach(dropdown => {
                const dropdownMenu = dropdown.querySelector('.dropdown-menu');
                dropdownMenu.style.opacity = '';
                dropdownMenu.style.visibility = '';
                dropdownMenu.style.transform = '';
            });
            if (navMenu) navMenu.classList.remove('open');
        }
    });
}

/**
 * Testimonials Carousel
 * Handles the testimonials navigation arrows
 */
function initializeTestimonials() {
    const testimonialsGrid = document.getElementById('testimonialsGrid');
    const prevArrow = document.getElementById('prevArrow');
    const nextArrow = document.getElementById('nextArrow');

    if (!testimonialsGrid || !prevArrow || !nextArrow) return;

    let currentIndex = 0;
    const testimonials = testimonialsGrid.querySelectorAll('.testimonial-card');
    const totalTestimonials = testimonials.length;

    // Navigation functionality
    prevArrow.addEventListener('click', function () {
        currentIndex = (currentIndex - 1 + totalTestimonials) % totalTestimonials;
        updateTestimonialsDisplay();
    });

    nextArrow.addEventListener('click', function () {
        currentIndex = (currentIndex + 1) % totalTestimonials;
        updateTestimonialsDisplay();
    });

    function updateTestimonialsDisplay() {
        testimonials.forEach((testimonial, index) => {
            if (index === currentIndex) {
                testimonial.style.opacity = '1';
                testimonial.style.transform = 'scale(1)';
            } else {
                testimonial.style.opacity = '0.7';
                testimonial.style.transform = 'scale(0.95)';
            }
        });

        // Update arrow states
        prevArrow.disabled = currentIndex === 0;
        nextArrow.disabled = currentIndex === totalTestimonials - 1;

        // Visual feedback for disabled state
        prevArrow.style.opacity = prevArrow.disabled ? '0.5' : '1';
        nextArrow.style.opacity = nextArrow.disabled ? '0.5' : '1';
    }

    // Initialize display
    updateTestimonialsDisplay();

    // Add smooth transitions
    testimonials.forEach(testimonial => {
        testimonial.style.transition = 'all 0.3s ease';
    });
}

/**
 * Newsletter Functionality
 * Handles newsletter subscription form
 */
function initializeNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');
    const emailInput = document.querySelector('.email-input');
    const subscribeBtn = document.querySelector('.newsletter-btn');

    if (!newsletterForm || !emailInput || !subscribeBtn) return;

    newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const email = emailInput.value.trim();

        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate subscription process
        subscribeBtn.disabled = true;
        subscribeBtn.textContent = 'Subscribing...';

        // Simulate API call
        setTimeout(() => {
            showNotification('Thank you for subscribing to our newsletter!', 'success');
            emailInput.value = '';
            subscribeBtn.disabled = false;
            subscribeBtn.textContent = 'Subscribe to Newsletter';
        }, 1500);
    });

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

/**
 * Search Functionality
 * Handles search input and suggestions
 */
function initializeSearch() {
    const searchInput = document.querySelector('.search-input');
    const searchBtn = document.querySelector('.search-btn');

    if (!searchInput || !searchBtn) return;

    // Search button click
    searchBtn.addEventListener('click', function () {
        performSearch(searchInput.value.trim());
    });

    // Enter key press
    searchInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            performSearch(searchInput.value.trim());
        }
    });

    // Search functionality
    function performSearch(query) {
        if (!query) {
            showNotification('Please enter a search term', 'error');
            return;
        }

        // Simulate search
        console.log(`Searching for: ${query}`);
        showNotification(`Searching for "${query}"...`, 'info');

        // Here you would typically make an API call to search products
        // For now, we'll just show a placeholder message
    }
}

/**
 * Animation System
 * Handles scroll-triggered animations and smooth effects
 */
function initializeAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.product-card, .style-card, .testimonial-card');
    animateElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add CSS classes for animations
    const style = document.createElement('style');
    style.textContent = `
        .fade-in {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .fade-in.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .product-card:hover,
        .style-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 32px rgba(0,0,0,0.15);
        }
        
        .cta-button:active {
            transform: translateY(0);
        }
        
        .newsletter-btn:active {
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
}

/**
 * Notification System
 * Shows user feedback messages
 */
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-message">${message}</span>
        <button class="notification-close">&times;</button>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        padding: 16px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;

    // Add animation styles
    const animationStyle = document.createElement('style');
    animationStyle.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 20px;
            cursor: pointer;
            padding: 0;
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    `;
    document.head.appendChild(animationStyle);

    // Add to page
    document.body.appendChild(notification);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', function () {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);

    // Add slideOut animation
    const slideOutStyle = document.createElement('style');
    slideOutStyle.textContent = `
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(slideOutStyle);
}

/**
 * Utility Functions
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Performance optimization: Throttle scroll events
window.addEventListener('scroll', throttle(function () {
    // Handle scroll-based animations or effects here
}, 16)); // 60fps

// Performance optimization: Debounce resize events
window.addEventListener('resize', debounce(function () {
    // Handle responsive adjustments here
}, 250));

/**
 * Contact Form Functionality
 * Handles form submission and validation
 */
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');

    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const firstName = formData.get('firstName');
        const lastName = formData.get('lastName');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const subject = formData.get('subject');
        const message = formData.get('message');
        const newsletter = formData.get('newsletter');

        // Validate required fields
        if (!firstName || !lastName || !email || !subject || !message) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate form submission
        const submitBtn = contactForm.querySelector('.submit-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        // Simulate API call
        setTimeout(() => {
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            contactForm.reset();
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Message';
        }, 2000);
    });
}

// Initialize contact form if on contact page
if (document.getElementById('contactForm')) {
    initializeContactForm();
}

/**
 * Cart Functionality
 * Handles cart item interactions, quantity changes, and calculations
 */
function initializeCart() {
    const cartItems = document.querySelectorAll('.cart-item');
    const quantitySelectors = document.querySelectorAll('.quantity-selector');
    const deleteButtons = document.querySelectorAll('.delete-item');
    const promoInput = document.querySelector('.promo-input');
    const applyPromoBtn = document.querySelector('.apply-promo-btn');
    const checkoutBtn = document.querySelector('.checkout-btn');

    if (!cartItems.length) return;

    // Initialize cart state
    let cartState = {
        items: [],
        discount: 0.20, // 20% discount
        deliveryFee: 15
    };

    // Load cart state from localStorage if available
    const savedCart = localStorage.getItem('shopCart');
    if (savedCart) {
        try {
            cartState = JSON.parse(savedCart);
            updateCartDisplay();
        } catch (e) {
            console.error('Error loading cart state:', e);
        }
    } else {
        // Initialize with default items
        cartItems.forEach((item, index) => {
            const itemId = item.dataset.id;
            const price = parseFloat(item.querySelector('.item-price').textContent.replace('$', ''));
            const quantity = parseInt(item.querySelector('.quantity').textContent);

            cartState.items.push({
                id: itemId,
                price: price,
                quantity: quantity,
                name: item.querySelector('.item-name').textContent
            });
        });
        saveCartState();
    }

    // Quantity change handlers
    quantitySelectors.forEach(selector => {
        const minusBtn = selector.querySelector('.minus');
        const plusBtn = selector.querySelector('.plus');
        const quantitySpan = selector.querySelector('.quantity');
        const cartItem = selector.closest('.cart-item');
        const itemId = cartItem.dataset.id;

        minusBtn.addEventListener('click', () => {
            changeQuantity(itemId, -1);
        });

        plusBtn.addEventListener('click', () => {
            changeQuantity(itemId, 1);
        });
    });

    // Delete item handlers
    deleteButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const itemId = btn.dataset.id;
            deleteCartItem(itemId);
        });
    });

    // Promo code handler
    if (applyPromoBtn) {
        applyPromoBtn.addEventListener('click', () => {
            applyPromoCode();
        });
    }

    // Checkout handler
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            proceedToCheckout();
        });
    }

    // Enter key for promo code
    if (promoInput) {
        promoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                applyPromoCode();
            }
        });
    }

    /**
     * Change item quantity
     */
    function changeQuantity(itemId, change) {
        const item = cartState.items.find(item => item.id === itemId);
        if (!item) return;

        const newQuantity = Math.max(1, item.quantity + change);
        item.quantity = newQuantity;

        // Update display
        const cartItem = document.querySelector(`[data-id="${itemId}"]`);
        if (cartItem) {
            const quantitySpan = cartItem.querySelector('.quantity');
            if (quantitySpan) {
                quantitySpan.textContent = newQuantity;
            }
        }

        updateCartDisplay();
        saveCartState();
    }

    /**
     * Delete cart item
     */
    function deleteCartItem(itemId) {
        const cartItem = document.querySelector(`[data-id="${itemId}"]`);
        if (!cartItem) return;

        // Add removal animation
        cartItem.style.transform = 'translateX(-100%)';
        cartItem.style.opacity = '0';
        cartItem.style.transition = 'all 0.3s ease';

        setTimeout(() => {
            cartItem.remove();

            // Remove from state
            cartState.items = cartState.items.filter(item => item.id !== itemId);

            updateCartDisplay();
            saveCartState();

            // Check if cart is empty
            if (cartState.items.length === 0) {
                showEmptyCart();
            }
        }, 300);
    }

    /**
     * Apply promo code
     */
    function applyPromoCode() {
        if (!promoInput) return;

        const promoCode = promoInput.value.trim().toUpperCase();

        if (!promoCode) {
            showNotification('Please enter a promo code', 'error');
            return;
        }

        // Simulate promo code validation
        if (promoCode === 'SAVE20' || promoCode === 'WELCOME') {
            showNotification('Promo code applied successfully!', 'success');
            promoInput.style.borderColor = '#10B981';
            promoInput.style.backgroundColor = '#F0FDF4';

            // You could add additional discount logic here
        } else {
            showNotification('Invalid promo code', 'error');
            promoInput.style.borderColor = '#EF4444';
            promoInput.style.backgroundColor = '#FEF2F2';
        }
    }

    /**
     * Proceed to checkout
     */
    function proceedToCheckout() {
        if (cartState.items.length === 0) {
            showNotification('Your cart is empty', 'error');
            return;
        }

        // Simulate checkout process
        checkoutBtn.disabled = true;
        checkoutBtn.textContent = 'Processing...';

        setTimeout(() => {
            showNotification('Redirecting to checkout...', 'success');
            // In a real app, this would redirect to checkout page
            // window.location.href = '/checkout';

            // Reset button after delay
            setTimeout(() => {
                checkoutBtn.disabled = false;
                checkoutBtn.innerHTML = 'Go to Checkout → <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M3 10H17M17 10L10 3M17 10L10 17" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
            }, 2000);
        }, 1000);
    }

    /**
     * Update cart display and calculations
     */
    function updateCartDisplay() {
        const subtotalElement = document.querySelector('.summary-value');
        const discountElement = document.querySelector('.summary-row.discount .summary-value');
        const totalElement = document.querySelector('.summary-row.total .summary-value');

        if (!subtotalElement || !discountElement || !totalElement) return;

        // Calculate totals
        const subtotal = cartState.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const discount = subtotal * cartState.discount;
        const total = subtotal - discount + cartState.deliveryFee;

        // Update display
        subtotalElement.textContent = `$${subtotal}`;
        discountElement.textContent = `-$${discount.toFixed(0)}`;
        totalElement.textContent = `$${total.toFixed(0)}`;

        // Update item prices if quantities changed
        cartState.items.forEach(item => {
            const cartItem = document.querySelector(`[data-id="${item.id}"]`);
            if (cartItem) {
                const priceElement = cartItem.querySelector('.item-price');
                if (priceElement) {
                    priceElement.textContent = `$${item.price}`;
                }
            }
        });
    }

    /**
     * Show empty cart message
     */
    function showEmptyCart() {
        const cartItemsContainer = document.querySelector('.cart-items');
        if (cartItemsContainer) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <div class="empty-cart-icon">
                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none">
                            <path d="M9 22C9.55228 22 10 21.5523 10 21C10 20.4477 9.55228 20 9 20C8.44772 20 8 20.4477 8 21C8 21.5523 8.44772 22 9 22Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M20 22C20.5523 22 21 21.5523 21 21C21 20.4477 20.5523 20 20 20C19.4477 20 19 20.4477 19 21C19 21.5523 19.4477 22 20 22Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M1 1H5L7.68 14.39C7.77144 14.8504 8.02191 15.264 8.38755 15.5583C8.75318 15.8526 9.2107 16.009 9.68 16H19C20.0609 16 20.9214 15.1394 20.9214 14.0785C20.9214 13.0176 20.0609 12.157 19 12.157H9.68" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                    </div>
                    <h3>Your cart is empty</h3>
                    <p>Looks like you haven't added any items to your cart yet.</p>
                    <a href="index.html" class="continue-shopping-btn">Continue Shopping</a>
                </div>
            `;
        }

        // Hide order summary
        const orderSummary = document.querySelector('.order-summary');
        if (orderSummary) {
            orderSummary.style.display = 'none';
        }
    }

    /**
     * Save cart state to localStorage
     */
    function saveCartState() {
        try {
            localStorage.setItem('shopCart', JSON.stringify(cartState));
        } catch (e) {
            console.error('Error saving cart state:', e);
        }
    }

    // Add empty cart styles
    const style = document.createElement('style');
    style.textContent = `
        .empty-cart {
            text-align: center;
            padding: 80px 20px;
            color: var(--text-secondary);
        }
        
        .empty-cart-icon {
            margin-bottom: 24px;
            opacity: 0.5;
        }
        
        .empty-cart h3 {
            font-size: 24px;
            font-weight: 600;
            color: var(--text-primary);
            margin: 0 0 16px 0;
        }
        
        .empty-cart p {
            font-size: 16px;
            margin: 0 0 32px 0;
        }
        
        .continue-shopping-btn {
            display: inline-block;
            padding: 16px 32px;
            background: var(--primary-color);
            color: #fff;
            text-decoration: none;
            border-radius: 8px;
            font-weight: 600;
            transition: all 0.3s ease;
        }
        
        .continue-shopping-btn:hover {
            background: #059669;
            transform: translateY(-2px);
        }
    `;
    document.head.appendChild(style);
}

// Initialize cart if on cart page
if (document.querySelector('.cart-items')) {
    initializeCart();
}

/**
 * Categories Page Interactions
 */
function initializeCategories() {
    const filters = document.querySelector('.filters');
    if (!filters) return;

    // Handle category type from URL (?type=casual|formal|party|gym)
    const params = new URLSearchParams(window.location.search);
    const type = (params.get('type') || 'casual').toLowerCase();
    const titleMap = { casual: 'Casual', formal: 'Formal', party: 'Party', gym: 'Gym' };

    const categoryTitleEl = document.querySelector('.category-title');
    const breadcrumbCurrentEl = document.querySelector('.breadcrumb .current');
    const styleLinks = document.querySelectorAll('.style-link');

    if (categoryTitleEl && titleMap[type]) categoryTitleEl.textContent = titleMap[type];
    if (breadcrumbCurrentEl && titleMap[type]) breadcrumbCurrentEl.textContent = titleMap[type];
    if (titleMap[type]) document.title = `${titleMap[type]} - SHOP.CO`;

    // Highlight active style link
    if (styleLinks.length) {
        styleLinks.forEach(link => link.classList.remove('active'));
        const active = Array.from(styleLinks).find(l => l.href.toLowerCase().includes(`type=${type}`));
        if (active) active.classList.add('active');
    }

    // Collapsible groups (if needed later)
    filters.querySelectorAll('[data-collapsible] .filter-title').forEach(btn => {
        btn.addEventListener('click', () => {
            const group = btn.closest('[data-collapsible]');
            group.classList.toggle('collapsed');
        });
    });

    // Color selection
    filters.querySelectorAll('.color-swatch').forEach(swatch => {
        swatch.addEventListener('click', () => {
            filters.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
        });
    });

    // Size chips
    filters.querySelectorAll('.size-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            filters.querySelectorAll('.size-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
        });
    });

    // Price range display
    const minInput = document.getElementById('priceMin');
    const maxInput = document.getElementById('priceMax');
    const minVal = document.getElementById('priceMinVal');
    const maxVal = document.getElementById('priceMaxVal');

    function updatePriceLabels() {
        if (minVal && minInput) minVal.textContent = minInput.value;
        if (maxVal && maxInput) maxVal.textContent = maxInput.value;
    }

    if (minInput) minInput.addEventListener('input', updatePriceLabels);
    if (maxInput) maxInput.addEventListener('input', updatePriceLabels);
    updatePriceLabels();

    // Sort stub
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            showNotification(`Sorted by: ${sortSelect.options[sortSelect.selectedIndex].text}`, 'info');
        });
    }

    // Pagination buttons
    document.querySelectorAll('.page-number').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.page-number').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    const prevBtn = document.querySelector('.page-btn.prev');
    const nextBtn = document.querySelector('.page-btn.next');

    if (prevBtn) prevBtn.addEventListener('click', () => showNotification('Previous page', 'info'));
    if (nextBtn) nextBtn.addEventListener('click', () => showNotification('Next page', 'info'));
}

// Initialize when on categories page
if (document.querySelector('.category-layout')) {
    initializeCategories();
}

// Export functions for potential external use
window.SHOPCO = {
    showNotification,
    performSearch: function (query) {
        console.log(`External search call: ${query}`);
    },
    submitContactForm: function (formData) {
        console.log('Contact form submission:', formData);
    }
};

// ===== DYNAMIC DATA LOADING =====
async function initializeDynamicData() {
    try {
        // Fetch new arrivals from API
        const newArrivalsResponse = await fetch('admin/api/products/new-arrivals');
        if (!newArrivalsResponse.ok) throw new Error('Failed to fetch new arrivals');
        const newArrivals = await newArrivalsResponse.json();

        // Fetch top-selling products from API
        const topSellingResponse = await fetch('/admin/api/products/top-selling');
        if (!topSellingResponse.ok) throw new Error('Failed to fetch top-selling products');
        const topSelling = await topSellingResponse.json();

        // Homepage grids
        const newArrivalsGrid = document.getElementById('newArrivalsGrid');
        const topSellingGrid = document.getElementById('topSellingGrid');
        if (newArrivalsGrid && newArrivalsGrid.querySelectorAll('.product-card').length === 0) {
            renderProducts(newArrivalsGrid, newArrivals, 4);
        }
        if (topSellingGrid && topSellingGrid.querySelectorAll('.product-card').length === 0) {
            renderProducts(topSellingGrid, topSelling, 4);
        }

        // Categories page
        const catGrid = document.querySelector('.category-content .products-grid');
        if (catGrid) {
            const params = new URLSearchParams(window.location.search);
            const type = (params.get('type') || 'casual').toLowerCase();
            const filtered = newArrivals.filter(p => (p.category || 'casual').toLowerCase() === type);
            renderProducts(catGrid, filtered, 12);
        }

        // Related products on product details
        const relatedGrid = document.querySelector('.related-products .products-grid');
        if (relatedGrid) {
            const related = newArrivals.slice(0, 4);
            renderProducts(relatedGrid, related, 4);
        }
    } catch (err) {
        console.error('Failed to load data from API', err);
    }
}

function renderProducts(container, products, limit) {
    if (!container) return;
    const items = (limit ? products.slice(0, limit) : products);
    container.innerHTML = items.map(p => productCardTemplate(p)).join('');

    // Attach simple hover animation class
    container.querySelectorAll('.product-card').forEach(card => {
        card.classList.add('fade-in');
    });
}

function productCardTemplate(p) {
    const discount = p.oldPrice && p.price ? Math.round(100 - (p.price / p.oldPrice) * 100) : 0;
    return `
        <div class="product-card" tabindex="0">
            <img src="${p.image}" alt="${p.name}" class="product-image"/>
            <h3 class="product-name">${p.name}</h3>
            <div class="product-rating">
                <span class="stars">${'★'.repeat(Math.round(p.rating || 4))}${'☆'.repeat(5 - Math.round(p.rating || 4))}</span>
                <span class="rating-text">${(p.rating || 4).toFixed(1)}/5</span>
            </div>
            <div class="product-price">
                <span class="current-price">$${p.price}</span>
                ${p.oldPrice ? `<span class="old-price">$${p.oldPrice}</span>` : ''}
                ${discount > 0 ? `<span class="discount">-${discount}%</span>` : ''}
            </div>
        </div>
    `;
}

// ===== PRODUCT DETAILS PAGE FUNCTIONALITY =====

function initializeProductDetails() {
    // Thumbnail switching
    const thumbnails = document.querySelectorAll('.thumbnail');
    const mainImage = document.getElementById('mainImage');

    if (thumbnails.length && mainImage) {
        thumbnails.forEach(thumbnail => {
            thumbnail.addEventListener('click', () => {
                // Remove active class from all thumbnails
                thumbnails.forEach(t => t.classList.remove('active'));

                // Add active class to clicked thumbnail
                thumbnail.classList.add('active');

                // Update main image (in a real app, you'd have different image URLs)
                const imageType = thumbnail.dataset.image;
                // For now, we'll just add a visual effect
                mainImage.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    mainImage.style.transform = 'scale(1)';
                }, 200);
            });
        });
    }

    // Quantity controls
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    const qtyValue = document.getElementById('qtyValue');

    if (decreaseBtn && increaseBtn && qtyValue) {
        let quantity = 1;

        decreaseBtn.addEventListener('click', () => {
            if (quantity > 1) {
                quantity--;
                qtyValue.textContent = quantity;
                updateQuantityButtons();
            }
        });

        increaseBtn.addEventListener('click', () => {
            quantity++;
            qtyValue.textContent = quantity;
            updateQuantityButtons();
        });

        function updateQuantityButtons() {
            decreaseBtn.disabled = quantity <= 1;
            decreaseBtn.style.opacity = quantity <= 1 ? '0.5' : '1';
        }

        // Initialize button states
        updateQuantityButtons();
    }

    // Color selection
    const colorOptions = document.querySelectorAll('.color-option');
    if (colorOptions.length) {
        colorOptions.forEach(option => {
            option.addEventListener('click', () => {
                colorOptions.forEach(o => o.classList.remove('selected'));
                option.classList.add('selected');

                // Update product image based on color (in a real app)
                const selectedColor = option.dataset.color;
                console.log(`Selected color: ${selectedColor}`);
            });
        });
    }

    // Size selection
    const sizeOptions = document.querySelectorAll('.size-option');
    if (sizeOptions.length) {
        sizeOptions.forEach(option => {
            option.addEventListener('click', () => {
                sizeOptions.forEach(o => o.classList.remove('selected'));
                option.classList.add('selected');

                // Update selected size (in a real app)
                const selectedSize = option.dataset.size;
                console.log(`Selected size: ${selectedSize}`);
            });
        });
    }

    // Add to cart functionality
    const addToCartBtn = document.getElementById('addToCart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const selectedColor = document.querySelector('.color-option.selected')?.dataset.color;
            const selectedSize = document.querySelector('.size-option.selected')?.dataset.size;
            const quantity = parseInt(document.getElementById('qtyValue')?.textContent || '1');

            if (!selectedColor || !selectedSize) {
                alert('Please select both color and size before adding to cart.');
                return;
            }

            // Add to cart logic (in a real app, this would update cart state)
            const product = {
                name: 'ONE LIFE GRAPHIC T-SHIRT',
                price: 260,
                color: selectedColor,
                size: selectedSize,
                quantity: quantity
            };

            // Store in localStorage for demo purposes
            const cart = JSON.parse(localStorage.getItem('cart') || '[]');
            cart.push(product);
            localStorage.setItem('cart', JSON.stringify(cart));

            // Show success message
            addToCartBtn.textContent = 'Added to Cart!';
            addToCartBtn.style.background = '#22C55E';

            setTimeout(() => {
                addToCartBtn.textContent = 'Add to Cart';
                addToCartBtn.style.background = '#111827';
            }, 2000);

            console.log('Product added to cart:', product);
        });
    }

    // Tab functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    if (tabButtons.length) {
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                const tabName = button.dataset.tab;

                // Remove active class from all tabs
                tabButtons.forEach(btn => btn.classList.remove('active'));

                // Add active class to clicked tab
                button.classList.add('active');

                // Handle tab content switching (in a real app, you'd show/hide different content)
                console.log(`Switched to ${tabName} tab`);

                // For now, we'll just scroll to the reviews section if that tab is clicked
                if (tabName === 'reviews') {
                    const reviewsSection = document.getElementById('reviewsTab');
                    if (reviewsSection) {
                        reviewsSection.scrollIntoView({ behavior: 'smooth' });
                    }
                }
            });
        });
    }

    // Load more reviews functionality
    const loadMoreBtn = document.querySelector('.load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            // Simulate loading more reviews
            loadMoreBtn.textContent = 'Loading...';
            loadMoreBtn.disabled = true;

            setTimeout(() => {
                loadMoreBtn.textContent = 'Load More Reviews';
                loadMoreBtn.disabled = false;

                // In a real app, you'd fetch and append more reviews here
                console.log('Loading more reviews...');
            }, 1500);
        });
    }

    // Write review button
    const writeReviewBtn = document.querySelector('.write-review-btn');
    if (writeReviewBtn) {
        writeReviewBtn.addEventListener('click', () => {
            // In a real app, this would open a review form modal
            alert('Review form would open here. This is a demo.');
        });
    }

    // Filter and sort functionality
    const filterBtn = document.querySelector('.filter-btn');
    const sortSelect = document.querySelector('.sort-select');

    if (filterBtn) {
        filterBtn.addEventListener('click', () => {
            // In a real app, this would open filter options
            console.log('Filter options would open here');
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            const sortValue = e.target.value;
            console.log(`Sorting by: ${sortValue}`);

            // In a real app, you'd reorder the reviews based on selection
        });
    }
}

// Initialize product details page if elements exist
if (document.querySelector('.product-display')) {
    initializeProductDetails();
}

// ===== LOGIN PAGE FUNCTIONALITY =====

function initializeLoginPage() {
    // Password visibility toggle
    const passwordToggle = document.getElementById('passwordToggle');
    const togglePasswordInput = document.getElementById('password');
    const toggleText = document.querySelector('.toggle-text');
    const eyeIcon = document.querySelector('.eye-icon');

    if (passwordToggle && togglePasswordInput) {
        passwordToggle.addEventListener('click', () => {
            const type = togglePasswordInput.getAttribute('type') === 'password' ? 'text' : 'password';
            togglePasswordInput.setAttribute('type', type);

            if (type === 'text') {
                toggleText.textContent = 'Hide';
                // Change to crossed eye icon
                eyeIcon.innerHTML = `
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <line x1="1" y1="1" x2="23" y2="23" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                `;
            } else {
                toggleText.textContent = 'Show';
                // Change back to regular eye icon
                eyeIcon.innerHTML = `
                    <path d="M1 10C1 10 5 4 10 4C15 4 19 10 19 10C19 10 15 16 10 16C5 16 1 10 1 10Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    <circle cx="10" cy="10" r="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                `;
            }
        });
    }

    // Form validation and submission
    const loginForm = document.getElementById('loginForm');
    const loginEmailInput = document.getElementById('email');
    const loginPasswordInput = document.getElementById('password');
    const submitBtn = document.querySelector('.submit-btn');

    if (loginForm && submitBtn) {
        // Real-time validation
        const inputs = [loginEmailInput, loginPasswordInput];
        inputs.forEach(input => {
            if (input) {
                input.addEventListener('input', validateForm);
                input.addEventListener('blur', validateForm);
            }
        });

        loginForm.addEventListener('submit', handleLogin);
    }

    // Social login buttons
    const socialButtons = document.querySelectorAll('.social-btn');
    socialButtons.forEach(button => {
        button.addEventListener('click', handleSocialLogin);
    });

    // Header action buttons
    const headerLoginBtn = document.querySelector('.login-header .login-btn');
    const headerSignupBtn = document.querySelector('.login-header .signup-btn');
    const signupSecondaryBtn = document.querySelector('.signup-btn-secondary');

    if (headerLoginBtn) {
        headerLoginBtn.addEventListener('click', () => {
            // Already on login page, could scroll to form
            document.querySelector('.login-form')?.scrollIntoView({ behavior: 'smooth' });
        });
    }

    if (headerSignupBtn || signupSecondaryBtn) {
        const handleSignup = () => {
            // In a real app, this would navigate to signup page
            alert('Sign up page would open here. This is a demo.');
        };

        if (headerSignupBtn) headerSignupBtn.addEventListener('click', handleSignup);
        if (signupSecondaryBtn) signupSecondaryBtn.addEventListener('click', handleSignup);
    }

    // Language selector
    const languageSelect = document.querySelector('.language-select');
    if (languageSelect) {
        languageSelect.addEventListener('change', (e) => {
            const selectedLanguage = e.target.value;
            console.log(`Language changed to: ${selectedLanguage}`);
            // In a real app, this would change the page language
        });
    }

    // Search functionality
    const searchInput = document.querySelector('.header-center .search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const searchTerm = e.target.value.trim();
                if (searchTerm) {
                    console.log(`Searching for: ${searchTerm}`);
                    // In a real app, this would perform a search
                    alert(`Search functionality would search for: ${searchTerm}`);
                }
            }
        });
    }
}

// Form validation function
function validateForm() {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const submitBtn = document.querySelector('.submit-btn');

    if (!emailInput || !passwordInput || !submitBtn) return;

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();

    let isValid = true;

    // Email validation
    if (!email) {
        showFieldError(emailInput, 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showFieldError(emailInput, 'Please enter a valid email address');
        isValid = false;
    } else {
        clearFieldError(emailInput);
    }

    // Password validation
    if (!password) {
        showFieldError(passwordInput, 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showFieldError(passwordInput, 'Password must be at least 6 characters');
        isValid = false;
    } else {
        clearFieldError(passwordInput);
    }

    // Update submit button state
    submitBtn.disabled = !isValid;
    submitBtn.style.background = isValid ? '#111827' : '#F3F4F6';
    submitBtn.style.color = isValid ? '#fff' : '#9CA3AF';

    return isValid;
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show field error
function showFieldError(input, message) {
    clearFieldError(input);

    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#EF4444';
    errorDiv.style.fontSize = '12px';
    errorDiv.style.marginTop = '4px';
    errorDiv.style.fontWeight = '500';

    input.parentNode.appendChild(errorDiv);
    input.style.borderColor = '#EF4444';
}

// Clear field error
function clearFieldError(input) {
    const existingError = input.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    input.style.borderColor = '#E5E7EB';
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();

    if (!validateForm()) {
        return;
    }

    const email = document.getElementById('email')?.value.trim();
    const password = document.getElementById('password')?.value.trim();
    const keepSignedIn = document.getElementById('keepSignedIn')?.checked;

    // Show loading state
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.textContent = 'Logging in...';
        submitBtn.disabled = true;
    }

    // Simulate login process
    setTimeout(() => {
        // In a real app, this would make an API call
        console.log('Login attempt:', { email, password, keepSignedIn });

        // Simulate successful login
        if (email && password) {
            // Store login state
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            if (keepSignedIn) {
                localStorage.setItem('keepSignedIn', 'true');
            }

            // Show success message
            if (submitBtn) {
                submitBtn.textContent = 'Login Successful!';
                submitBtn.style.background = '#22C55E';

                // Redirect to homepage after delay
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1500);
            }
        } else {
            // Show error message
            if (submitBtn) {
                submitBtn.textContent = 'Login Failed';
                submitBtn.style.background = '#EF4444';

                setTimeout(() => {
                    submitBtn.textContent = 'Log in';
                    submitBtn.style.background = '#111827';
                    submitBtn.disabled = false;
                }, 2000);
            }
        }
    }, 1500);
}

// Handle social login
function handleSocialLogin(e) {
    const button = e.currentTarget;
    const provider = button.textContent.trim();

    // Show loading state
    const originalText = button.textContent;
    button.textContent = 'Connecting...';
    button.disabled = true;

    // Simulate social login process
    setTimeout(() => {
        console.log(`Social login with: ${provider}`);

        // In a real app, this would handle OAuth flow
        alert(`${provider} login would open here. This is a demo.`);

        // Reset button
        button.textContent = originalText;
        button.disabled = false;
    }, 1000);
}

// Initialize login page if elements exist
if (document.querySelector('.login-form')) {
    initializeLoginPage();
}

// Dynamic product loading for homepage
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
