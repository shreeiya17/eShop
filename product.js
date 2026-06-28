const PRODUCT_API_URL = 'https://dummyjson.com/products';
let currentProduct = null;

document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    if (productId) {
        fetchProductDetails(productId);
    } else {
        document.getElementById('productDetailsContainer').innerHTML = 
            '<div class="loading" style="color: red;">Product not found</div>';
    }
});

function fetchProductDetails(productId) {
    const container = document.getElementById('productDetailsContainer');
    
    fetch(`${PRODUCT_API_URL}/${productId}`)
        .then(response => response.json())
        .then(product => {
            currentProduct = product;
            displayProductDetails(product);
        })
        .catch(error => {
            console.error('Error fetching product:', error);
            container.innerHTML = '<div class="loading" style="color: red;">Failed to load product details. Please try again.</div>';
        });
}

function displayProductDetails(product) {
    const container = document.getElementById('productDetailsContainer');
    
    const reviews = product.reviews && product.reviews.length > 0 
        ? product.reviews.map(review => `
            <div style="margin-bottom: 1rem; padding: 1rem; background-color: #f9fafb; border-radius: 8px;">
                <div style="font-weight: 600; margin-bottom: 0.5rem;">${review.reviewerName}</div>
                <div style="color: #6b7280; font-size: 0.875rem; margin-bottom: 0.5rem;">Rating: ${review.rating}/5 - ${review.date}</div>
                <div style="color: #6b7280;">${review.comment}</div>
            </div>
        `).join('')
        : '<p style="color: #6b7280;">No reviews yet</p>';
    
    container.innerHTML = `
        <div class="details-container">
            <div>
                <img src="${product.images[0]}" alt="${product.title}" class="details-image">
            </div>
            <div class="details-info">
                <h2>${product.title}</h2>
                <div class="details-price">₹${product.price.toFixed(2)}</div>
                <div class="details-rating">
                    <span class="stars">★★★★★</span>
                    <span>${product.rating}/5 (${product.reviews?.length || 0} reviews)</span>
                </div>
                <p class="details-description">${product.description}</p>
                
                <div class="details-meta">
                    <div class="meta-item">
                        <span class="meta-label">Category</span>
                        <span class="meta-value">${product.category}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Stock</span>
                        <span class="meta-value">${product.stock > 0 ? product.stock + ' Units' : 'Out of Stock'}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Brand</span>
                        <span class="meta-value">${product.brand || 'N/A'}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">Warranty</span>
                        <span class="meta-value">${product.warrantyInformation || 'N/A'}</span>
                    </div>
                </div>
                
                ${product.stock > 0 ? `
                    <div class="quantity-selector">
                        <label for="quantity">Quantity:</label>
                        <input type="number" id="quantity" min="1" max="${product.stock}" value="1">
                    </div>
                    <button class="btn-primary" onclick="addToCart()">Add to Cart</button>
                ` : `
                    <button class="btn-primary" disabled style="opacity: 0.5; cursor: not-allowed;">Out of Stock</button>
                `}
            </div>
        </div>
        
        <div style="margin-top: 3rem;">
            <h3 style="margin-bottom: 1.5rem; font-size: 1.5rem;">Customer Reviews</h3>
            <div style="display: grid; gap: 1rem;">
                ${reviews}
            </div>
        </div>
    `;
}

function addToCart() {
    const quantityInput = document.getElementById('quantity');
    const quantity = parseInt(quantityInput.value) || 1;
    
    if (quantity < 1 || quantity > currentProduct.stock) {
        alert('Invalid quantity');
        return;
    }
    
    cartManager.addToCart(currentProduct, quantity);
    
    alert(`${currentProduct.title} added to cart!`);
    quantityInput.value = 1;
}