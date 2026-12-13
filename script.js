// PRODUCT DATABASE

const products = [
    {
        id: 1,
        name: "Headphones",
        price: 999,
        image: "🎧",
        category: "electronics"
    },
    {
        id: 2,
        name: "Smart Watch",
        price: 1499,
        image: "⌚",
        category: "electronics"
    },
    {
        id: 3,
        name: "Laptop",
        price: 45000,
        image: "💻",
        category: "electronics"
    },
    {
        id: 4,
        name: "Mobile Phone",
        price: 15000,
        image: "📱",
        category: "electronics"
    },
    {
        id: 5,
        name: "Handbag",
        price: 799,
        image: "👜",
        category: "fashion"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 499,
        image: "🕶️",
        category: "accessories"
    },
    {
        id: 7,
        name: "Sneakers",
        price: 1999,
        image: "👟",
        category: "fashion"
    },
    {
        id: 8,
        name: "Watch",
        price: 2499,
        image: "⌚",
        category: "accessories"
    }
];

let cart = JSON.parse(localStorage.getItem("shopeaseCart")) || [];

let wishlist = JSON.parse(localStorage.getItem("shopeaseWishlist")) || [];


// DISPLAY PRODUCTS

function displayProducts(productList = products) {

    const container = document.getElementById("product-list");

    container.innerHTML = "";

    if (productList.length === 0) {
        container.innerHTML = "<p>No products found!</p>";
        return;
    }

    productList.forEach(product => {

        const isWishlisted = wishlist.includes(product.id);

        container.innerHTML += `
            <div class="product-card">

                <button class="wishlist-btn"
                    onclick="toggleWishlist(${product.id})">
                    ${isWishlisted ? "❤️" : "🤍"}
                </button>

                <div style="font-size:60px;">
                    ${product.image}
                </div>

                <h3>${product.name}</h3>

                <p>Price: ₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;
    });
}

function toggleWishlist(productId) {

    if (wishlist.includes(productId)) {

        wishlist = wishlist.filter(id => id !== productId);

    } else {

        wishlist.push(productId);

    }

    saveData();

    applyFilters();
}

// SEARCH, FILTER AND SORT

function applyFilters() {

    const searchValue = document
        .getElementById("search")
        .value.toLowerCase();

    const categoryValue = document
        .getElementById("category-filter")
        .value;

    const sortValue = document
        .getElementById("sort-filter")
        .value;

    let filteredProducts = products.filter(product => {

        const matchesSearch = product.name
            .toLowerCase()
            .includes(searchValue);

        const matchesCategory =
            categoryValue === "all" ||
            product.category === categoryValue;

        return matchesSearch && matchesCategory;
    });

    if (sortValue === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    else if (sortValue === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    displayProducts(filteredProducts);
}


// ADD TO CART

function addToCart(productId) {

    const product = products.find(p => p.id === productId);

    const existingItem = cart.find(
        item => item.product.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            product: product,
            quantity: 1
        });
    }

    updateCart();
}


// UPDATE CART

function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const total = document.getElementById("total");
    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let sum = 0;
    let count = 0;

    cart.forEach((item, index) => {

        sum += item.product.price * item.quantity;

        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">

                <h3>${item.product.name}</h3>

                <p>Price: ₹${item.product.price}</p>

                <button onclick="changeQuantity(${index}, -1)">-</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${index}, 1)">+</button>

                <button onclick="removeFromCart(${index})">
                    Remove
                </button>

            </div>
        `;
    });

    total.textContent = sum;

    cartCount.textContent = count;
    saveData();
}


// REMOVE FROM CART

function removeFromCart(index) {

    cart.splice(index, 1);

    updateCart();
}

function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// EVENT LISTENERS

document.getElementById("search")
    .addEventListener("input", applyFilters);

document.getElementById("category-filter")
    .addEventListener("change", applyFilters);

document.getElementById("sort-filter")
    .addEventListener("change", applyFilters);


// INITIAL DISPLAY

displayProducts();
updateCart();

function saveData() {

    localStorage.setItem(
        "shopeaseCart",
        JSON.stringify(cart)
    );

    localStorage.setItem(
        "shopeaseWishlist",
        JSON.stringify(wishlist)
    );
}
function showCheckout() {

    if (cart.length === 0) {
        alert("Your shopping cart is empty!");
        return;
    }

    const checkout = document.getElementById("checkout");
    const summary = document.getElementById("order-summary");

    let totalAmount = 0;

    let summaryHTML = "<h3>Order Summary</h3>";

    cart.forEach(item => {

        const itemTotal = item.product.price * item.quantity;

        totalAmount += itemTotal;

        summaryHTML += `
            <p>
                ${item.product.name} x ${item.quantity}
                = ₹${itemTotal}
            </p>
        `;
    });

    summaryHTML += `<h3>Total: ₹${totalAmount}</h3>`;

    summary.innerHTML = summaryHTML;

    checkout.style.display = "block";

    checkout.scrollIntoView({
        behavior: "smooth"
    });
}
document.getElementById("checkout-form")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const customerName =
        document.getElementById("customer-name").value;

    const customerEmail =
        document.getElementById("customer-email").value;

    const orderId = "SHOP" + Date.now();

    document.getElementById("confirmation-message").innerHTML = `
        Thank you, ${customerName}!<br><br>

        Your order has been confirmed!<br>

        Order ID: ${orderId}<br>

        Email: ${customerEmail}
    `;

    cart = [];

    saveData();

    updateCart();

    document.getElementById("checkout").style.display = "none";

    document.getElementById("order-confirmation").style.display = "block";

    document.getElementById("checkout-form").reset();

    document.getElementById("order-confirmation").scrollIntoView({
        behavior: "smooth"
    });

});