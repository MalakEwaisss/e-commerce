document.addEventListener('DOMContentLoaded', function() {
    // Get product ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');

    // Add to Cart button handler
    const addToCartBtn = document.getElementById('addToCart');
    if (addToCartBtn && productId) {
        addToCartBtn.addEventListener('click', function() {
            // Get selected quantity
            const qtyValue = document.getElementById('qtyValue');
            const quantity = qtyValue ? parseInt(qtyValue.textContent) : 1;

            // Get selected size
            const selectedSizeBtn = document.querySelector('.size-option.selected');
            const size = selectedSizeBtn ? selectedSizeBtn.getAttribute('data-size') : null;

            // Get selected color
            const selectedColorBtn = document.querySelector('.color-option.selected');
            const color = selectedColorBtn ? selectedColorBtn.getAttribute('data-color') : null;

            // Prepare cart item data
            const cartItem = {
                productId: productId,
                quantity: quantity,
                size: size,
                color: color
            };

            // Send POST request to add to cart
            fetch('/admin/api/cart', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(cartItem)
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Failed to add to cart');
                }
                return response.json();
            })
            .then(data => {
                alert('Product added to cart!');
            })
            .catch(error => {
                alert('Error adding to cart: ' + error.message);
            });
        });
    }
});
