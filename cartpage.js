document.addEventListener('DOMContentLoaded', () => {
    displayCartItems();
    updateBillSummary();
    setupEventListeners();
});

function displayCartItems() {
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cart = cartManager.getCart();
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <p>Your cart is empty</p>
                <a href="index.html" class="btn-primary">Start Shopping</a>
            </div>
        `;
        document.getElementById('billSummaryContainer').style.display = 'none';
        return;
    }
    
    document.getElementById('billSummaryContainer').style.display = 'block';
    
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.title}" class="cart-item-image">
            <div class="cart-item-details">
                <h3>${item.title}</h3>
                <p>Price: ₹${item.price.toFixed(2)}</p>
                <p class="cart-item-price">Subtotal: ₹${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button onclick="decreaseQuantity(${item.id})">−</button>
                    <input type="number" value="${item.quantity}" readonly>
                    <button onclick="increaseQuantity(${item.id})">+</button>
                </div>
                <button class="btn-danger" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');
}

function increaseQuantity(productId) {
    const item = cartManager.getCart().find(i => i.id === productId);
    if (item && item.quantity < item.stock) {
        cartManager.updateQuantity(productId, item.quantity + 1);
        displayCartItems();
        updateBillSummary();
    }
}

function decreaseQuantity(productId) {
    const item = cartManager.getCart().find(i => i.id === productId);
    if (item && item.quantity > 1) {
        cartManager.updateQuantity(productId, item.quantity - 1);
        displayCartItems();
        updateBillSummary();
    }
}

function removeFromCart(productId) {
    if (confirm('Are you sure you want to remove this item?')) {
        cartManager.removeFromCart(productId);
        displayCartItems();
        updateBillSummary();
    }
}

function updateBillSummary() {
    const subtotal = cartManager.getCartTotal();
    const tax = subtotal * 0.05;
    const shipping = subtotal > 500 ? 0 : 100;
    const total = subtotal + tax + shipping;
    
    document.getElementById('subtotal').textContent = '₹' + subtotal.toFixed(2);
    document.getElementById('tax').textContent = '₹' + tax.toFixed(2);
    document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : '₹' + shipping.toFixed(2);
    document.getElementById('total').textContent = '₹' + total.toFixed(2);
}

function setupEventListeners() {
    const checkoutBtn = document.getElementById('checkoutBtn');
    const continueShoppingBtn = document.getElementById('continueShopping');
    
    checkoutBtn.addEventListener('click', () => {
        const cart = cartManager.getCart();
        if (cart.length > 0) {
            const total = (cartManager.getCartTotal() * 1.05) + (cartManager.getCartTotal() > 500 ? 0 : 100);
            alert(`Order placed successfully! Total: ₹${total.toFixed(2)}\n\nThank you for shopping with E-Shop!`);
            cartManager.clearCart();
            displayCartItems();
            updateBillSummary();
        }
    });
    
    continueShoppingBtn.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
}