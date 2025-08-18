document.addEventListener('DOMContentLoaded', function() {
    fetch('/api/cart')
        .then(response => response.json())
        .then(items => {
            const cartContainer = document.getElementById('cartItemsContainer');
            if (!cartContainer) return;
            cartContainer.innerHTML = '';
            if (items.length === 0) {
                cartContainer.innerHTML = '<p>Your cart is empty.</p>';
                return;
            }
            items.forEach(item => {
                const product = item.product;
                const div = document.createElement('div');
                div.className = 'cart-item';
                div.innerHTML = `
                    <div class="cart-product-name">${product.name}</div>
                    <div class="cart-product-details">
                        <span>Quantity: ${item.quantity}</span>
                        <span>Size: ${item.size || '-'}</span>
                        <span>Color: ${item.color || '-'}</span>
                        <span>Price: $${product.price}</span>
                    </div>
                `;
                cartContainer.appendChild(div);
            });
        })
        .catch(() => {
            const cartContainer = document.getElementById('cartItemsContainer');
            if (cartContainer) cartContainer.innerHTML = '<p>Error loading cart.</p>';
        });
});
