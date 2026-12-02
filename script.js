
// Product Data
const products = [
    {
        id: 1,
        name: "Samsung Galaxy Smartphone",
        category: "Mobiles",
        price: 24999,
        image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400"
    },
    {
        id: 2,
        name: "Wireless Bluetooth Headphones",
        category: "Electronics",
        price: 1999,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 3,
        name: "Men's Casual Sneakers",
        category: "Fashion",
        price: 1499,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 4,
        name: "Smart Watch",
        category: "Electronics",
        price: 2499,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
        id: 5,
        name: "Modern Table Lamp",
        category: "Home",
        price: 999,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400"
    },
    {
        id: 6,
        name: "Cotton T-Shirt",
        category: "Fashion",
        price: 599,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        id: 7,
        name: "Beauty Skincare Kit",
        category: "Beauty",
        price: 899,
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400"
    },
    {
        id: 8,
        name: "Portable Bluetooth Speaker",
        category: "Electronics",
        price: 1799,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400"
    }
];

// Shopping Cart
let cart = [];

// Display Products
function displayProducts(productList) {

    const container = document.getElementById("productContainer");

    container.innerHTML = "";

    if (productList.length === 0) {
        container.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}"
                 onerror="this.src='https://placehold.co/300x200?text=Product'">

            <h3>${product.name}</h3>

            <p class="price">₹${product.price.toLocaleString("en-IN")}</p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        container.appendChild(card);
    });
}

// Add Product to Cart
function addToCart(id) {

    const product = products.find(item => item.id === id);

    const existingProduct = cart.find(item => item.id === id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert("Product added to cart!");
}

// Update Cart
function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <div>
                    <h4>${item.name}</h4>

                    <p>₹${item.price.toLocaleString("en-IN")}</p>

                    <div class="quantity-controls">

                        <button onclick="changeQuantity(${item.id}, -1)">
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">
                            +
                        </button>

                    </div>

                    <button class="remove-btn"
                        onclick="removeFromCart(${item.id})">
                        Remove
                    </button>
                </div>

                <strong>
                    ₹${(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>

            </div>
        `;
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cartCount.innerText = count;

    cartTotal.innerText = total.toLocaleString("en-IN");
}

// Change Product Quantity
function changeQuantity(id, change) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(id);
    } else {
        updateCart();
    }
}

// Remove Product
function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}

// Open and Close Cart
function toggleCart() {

    document.getElementById("cartPanel")
        .classList.toggle("active");

    document.getElementById("overlay")
        .classList.toggle("active");
}

// Search Products
function searchProducts() {

    const searchValue = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue) ||
        product.category.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);
}

// Filter by Category
function filterCategory(category) {

    if (category === "All") {
        displayProducts(products);
    } else {

        const filteredProducts = products.filter(product =>
            product.category === category
        );

        displayProducts(filteredProducts);
    }

    document.getElementById("searchInput").value = "";
}

// Search while typing
document.getElementById("searchInput")
    .addEventListener("input", searchProducts);

// Shop Now Button
function scrollToProducts() {

    document.getElementById("products")
        .scrollIntoView({
            behavior: "smooth"
        });
}

// Checkout
function checkout() {

    if (cart.length === 0) {

        alert("Your shopping cart is empty!");

    } else {

        alert("Thank you for shopping! This is a demo checkout.");

        cart = [];

        updateCart();

        toggleCart();
    }
}

// Initial Product Display
displayProducts(products);

updateCart();
