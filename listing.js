const API_URL = 'https://dummyjson.com/products?limit=194';
let allProducts = [];

document.addEventListener('DOMContentLoaded', () => {
    fetchProducts();
    setupSearchFilter();
});

function fetchProducts() {
    const container = document.getElementById('productsContainer');
    
    fetch(API_URL)
        .then(response => response.json())
        .then(data => {
            allProducts = data.products;
            displayProducts(allProducts);
        })
        .catch(error => {
            console.error('Error fetching products:', error);
            container.innerHTML = '<div class="loading" style="color: red;">Failed to load products. Please refresh the page.</div>';
        });
}

function displayProducts(products) {
    const container = document.getElementById('productsContainer');
    
    if (products.length === 0) {
        container.innerHTML = '<div class="loading">No products found</div>';
        return;
    }
    
    container.innerHTML = products.map(product => `
        <div class="product-card" onclick="goToProduct(${product.id})">
            <img src="${product.thumbnail}" alt="${product.title}" class="product-image">
            <div class="product-info">
                <h3 class="product-name">${product.title}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <span class="stars">★★★★★</span>
                    <span class="rating-count">(${product.rating} / 5)</span>
                </div>
                <div class="product-footer">
                    <span class="product-price">₹${product.price.toFixed(2)}</span>
                    <span class="product-stock">${product.stock > 0 ? 'In Stock' : 'Out of Stock'}</span>
                </div>
            </div>
        </div>
    `).join('');
}

function goToProduct(productId) {
    window.location.href = `product.html?id=${productId}`;
}

function setupSearchFilter() {
    const searchInput = document.getElementById('searchInput');
    
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = allProducts.filter(product => 
            product.title.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        );
        displayProducts(filtered);
    });
}