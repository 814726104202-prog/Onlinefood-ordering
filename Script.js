
const foods = [
    {
        id: 1,
        name: "Classic Chicken Burger",
        category: "Burger",
        price: 149,
        rating: 4.8,
        badge: "Popular",
        description: "Juicy chicken patty with fresh vegetables and sauce.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700"
    },
    {
        id: 2,
        name: "Cheese Pizza",
        category: "Pizza",
        price: 249,
        rating: 4.9,
        badge: "Best Seller",
        description: "Delicious cheese pizza with fresh toppings.",
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=700"
    },
    {
        id: 3,
        name: "Crispy Chicken",
        category: "Chicken",
        price: 199,
        rating: 4.7,
        badge: "Special",
        description: "Crispy fried chicken with amazing flavour.",
        image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=700"
    },
    {
        id: 4,
        name: "Chocolate Cake",
        category: "Dessert",
        price: 129,
        rating: 4.8,
        badge: "Sweet",
        description: "Rich chocolate cake for dessert lovers.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700"
    },
    {
        id: 5,
        name: "Veg Burger",
        category: "Burger",
        price: 99,
        rating: 4.5,
        badge: "Veg",
        description: "Fresh vegetable burger with creamy sauce.",
        image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=700"
    },
    {
        id: 6,
        name: "Pepperoni Pizza",
        category: "Pizza",
        price: 299,
        rating: 4.9,
        badge: "Hot",
        description: "Classic pizza with delicious pepperoni toppings.",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=700"
    },
    {
        id: 7,
        name: "Chicken Nuggets",
        category: "Chicken",
        price: 159,
        rating: 4.6,
        badge: "Crispy",
        description: "Golden crispy chicken nuggets with dip.",
        image: "https://images.unsplash.com/photo-1562967914-608f82629710?w=700"
    },
    {
        id: 8,
        name: "Ice Cream",
        category: "Dessert",
        price: 89,
        rating: 4.7,
        badge: "Sweet",
        description: "Creamy and refreshing ice cream.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=700"
    },
    {
        id: 9,
        name: "Fresh Orange Juice",
        category: "Drinks",
        price: 79,
        rating: 4.5,
        badge: "Fresh",
        description: "Freshly prepared refreshing orange juice.",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700"
    }
];

let cart = [];
let selectedCategory = "All";

/* DISPLAY FOOD MENU */

function displayFoods(foodList) {

    const foodGrid = document.getElementById("foodGrid");

    foodGrid.innerHTML = "";

    if (foodList.length === 0) {
        foodGrid.innerHTML = `
            <div class="no-results">
                😕 No food items found!
            </div>
        `;
        return;
    }

    foodList.forEach(food => {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <div class="food-image">

                <img
                    src="${food.image}"
                    alt="${food.name}"
                    onerror="this.src='https://placehold.co/600x400?text=Food'"
                >

                <span class="food-badge">
                    ${food.badge}
                </span>

            </div>

            <div class="food-details">

                <h3>${food.name}</h3>

                <p class="food-description">
                    ${food.description}
                </p>

                <div class="food-rating">
                    ⭐ ${food.rating} / 5
                </div>

                <div class="food-bottom">

                    <span class="food-price">
                        ₹${food.price}
                    </span>

                    <button
                        class="add-btn"
                        onclick="addToCart(${food.id})"
                        title="Add to Cart"
                    >
                        +
                    </button>

                </div>

            </div>
        `;

        foodGrid.appendChild(card);

    });
}

/* ADD TO CART */

function addToCart(id) {

    const food = foods.find(item => item.id === id);

    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    updateCart();

    openCart();
}

/* UPDATE CART */

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                🛒 Your cart is empty!
                <br><br>
                Add some delicious food.
            </p>
        `;

    }

    cart.forEach(item => {

        total += item.price * item.quantity;

        count += item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <img
                src="${item.image}"
                alt="${item.name}"
            >

            <div class="cart-item-info">

                <h4>${item.name}</h4>

                <p>₹${item.price}</p>

                <div class="quantity-controls">

                    <button onclick="changeQuantity(${item.id}, -1)">
                        -
                    </button>

                    <span>${item.quantity}</span>

                    <button onclick="changeQuantity(${item.id}, 1)">
                        +
                    </button>

                </div>

            </div>

            <button
                class="remove-btn"
                onclick="removeItem(${item.id})"
                title="Remove item"
            >
                ✕
            </button>
        `;

        cartItems.appendChild(cartItem);

    });

    cartCount.textContent = count;

    cartTotal.textContent = total;
}

/* CHANGE QUANTITY */

function changeQuantity(id, change) {

    const item = cart.find(food => food.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeItem(id);
        return;
    }

    updateCart();
}

/* REMOVE ITEM */

function removeItem(id) {

    cart = cart.filter(item => item.id !== id);

    updateCart();
}

/* OPEN CART */

function openCart() {

    document.getElementById("cartSidebar")
        .classList.add("open");

    document.getElementById("cartOverlay")
        .classList.add("show");
}

/* CLOSE CART */

function closeCart() {

    document.getElementById("cartSidebar")
        .classList.remove("open");

    document.getElementById("cartOverlay")
        .classList.remove("show");
}

/* SEARCH FOOD */

document.getElementById("searchInput")
    .addEventListener("input", function () {

        const searchText = this.value.toLowerCase();

        const filteredFoods = foods.filter(food => {

            const matchesSearch =
                food.name.toLowerCase().includes(searchText) ||
                food.category.toLowerCase().includes(searchText);

            const matchesCategory =
                selectedCategory === "All" ||
                food.category === selectedCategory;

            return matchesSearch && matchesCategory;

        });

        displayFoods(filteredFoods);

    });

/* CATEGORY FILTER */

document.querySelectorAll(".category-btn")
    .forEach(button => {

        button.addEventListener("click", function () {

            document.querySelectorAll(".category-btn")
                .forEach(btn => btn.classList.remove("active"));

            this.classList.add("active");

            selectedCategory = this.dataset.category;

            const searchText = document
                .getElementById("searchInput")
                .value.toLowerCase();

            const filteredFoods = foods.filter(food => {

                const matchesCategory =
                    selectedCategory === "All" ||
                    food.category === selectedCategory;

                const matchesSearch =
                    food.name.toLowerCase().includes(searchText) ||
                    food.category.toLowerCase().includes(searchText);

                return matchesCategory && matchesSearch;

            });

            displayFoods(filteredFoods);

        });

    });

/* CHECKOUT */

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    closeCart();

    document.getElementById("checkoutModal")
        .classList.add("show");
}

/* CLOSE CHECKOUT */

function closeCheckout() {

    document.getElementById("checkoutModal")
        .classList.remove("show");
}

/* PLACE ORDER */

document.getElementById("checkoutForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        const name = document
            .getElementById("customerName")
            .value;

        const phone = document
            .getElementById("customerPhone")
            .value;

        const address = document
            .getElementById("customerAddress")
            .value;

        const payment = document
            .getElementById("paymentMethod")
            .value;

        const total = cart.reduce(function (sum, item) {
            return sum + item.price * item.quantity;
        }, 0);

        const orderId = "FD" + Math.floor(100000 + Math.random() * 900000);

        console.log("Order Details:", {
            orderId,
            name,
            phone,
            address,
            payment,
            cart,
            total
        });

        closeCheckout();

        document.getElementById("orderNumber")
            .textContent = "Order ID: " + orderId;

        document.getElementById("successModal")
            .classList.add("show");

        cart = [];

        updateCart();

        this.reset();

    });

/* CLOSE SUCCESS */

function closeSuccess() {

    document.getElementById("successModal")
        .classList.remove("show");
}

/* INITIALIZE WEBSITE */

displayFoods(foods);

updateCart();
