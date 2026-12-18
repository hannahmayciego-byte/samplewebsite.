
// SWEET TREATS WEBSITE
// Shopping Cart and Checkout Functions

let cart = [];

// PRODUCT CATEGORY FILTER
const filterButtons = document.querySelectorAll(".filter");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const category = button.dataset.filter;

        productCards.forEach(card => {
            if (category === "all" || card.dataset.category === category) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// ADD PRODUCT TO CART
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", () => {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        addToCart(name, price);

        alert(name + " has been added to your cart!");
    });
});

// ADD ITEM FUNCTION
function addToCart(name, price, details = "") {

    const existingItem = cart.find(item =>
        item.name === name && item.details === details
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1,
            details: details
        });
    }

    updateCart();
}

// CUSTOMIZE PRODUCT
document.getElementById("custom-form").addEventListener("submit", function(event) {

    event.preventDefault();

    const product = document.getElementById("custom-product").value;
    const flavor = document.getElementById("custom-flavor").value;
    const design = document.getElementById("custom-design").value;
    const quantity = Number(document.getElementById("custom-quantity").value);
    const message = document.getElementById("custom-message").value.trim();

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
        alert("Please enter a quantity between 1 and 100.");
        return;
    }

    // Sample customization prices
    const prices = {
        Cake: 550,
        Donuts: 45,
        Cookies: 35,
        Cupcakes: 55
    };

    const price = prices[product];

    const details = "Flavor: " + flavor +
        " | Design: " + design +
        " | Instructions: " + (message || "None");

    const name = "Customized " + product;

    const existingItem = cart.find(item =>
        item.name === name &&
        item.details === details
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: quantity,
            details: details
        });
    }

    updateCart();

    alert("Your customized treat has been added to your cart!");

    this.reset();
    document.getElementById("custom-quantity").value = 1;
});

// UPDATE CART DISPLAY
function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");
    const checkoutTotal = document.getElementById("checkout-total");

    cartItems.innerHTML = "";

    let total = 0;
    let itemCount = 0;

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty. Add some sweet treats! ♡</p>';
    }

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;
        itemCount += item.quantity;

        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";

        const information = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = item.name;

        const details = document.createElement("small");
        details.textContent = item.details
            ? item.details
            : "₱" + item.price.toLocaleString("en-PH") + " each";

        const quantityControl = document.createElement("div");
        quantityControl.className = "quantity-control";

        const minusButton = document.createElement("button");
        minusButton.textContent = "−";
        minusButton.type = "button";
        minusButton.addEventListener("click", () => changeQuantity(index, -1));

        const quantityText = document.createElement("span");
        quantityText.textContent = item.quantity;

        const plusButton = document.createElement("button");
        plusButton.textContent = "+";
        plusButton.type = "button";
        plusButton.addEventListener("click", () => changeQuantity(index, 1));

        quantityControl.append(minusButton, quantityText, plusButton);

        information.append(title, details, quantityControl);

        const rightSide = document.createElement("div");

        const subtotalText = document.createElement("strong");
        subtotalText.textContent = "₱" + subtotal.toLocaleString("en-PH");

        const removeButton = document.createElement("button");
        removeButton.className = "remove-btn";
        removeButton.textContent = "Remove";
        removeButton.type = "button";
        removeButton.addEventListener("click", () => removeItem(index));

        rightSide.append(subtotalText, removeButton);

        itemDiv.append(information, rightSide);

        cartItems.appendChild(itemDiv);
    });

    const formattedTotal = "₱" + total.toLocaleString("en-PH", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    cartTotal.textContent = formattedTotal;
    checkoutTotal.textContent = formattedTotal;
    cartCount.textContent = itemCount;
}

// CHANGE QUANTITY
function changeQuantity(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// REMOVE ITEM
function removeItem(index) {

    cart.splice(index, 1);

    updateCart();
}

// CLEAR CART
document.getElementById("clear-cart").addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is already empty.");
        return;
    }

    if (confirm("Are you sure you want to clear your cart?")) {
        cart = [];
        updateCart();
    }
});

// CHECKOUT
document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty! Please add products first.");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();
    const payment = document.getElementById("payment-method").value;

    if (!name || !email || !phone || !address || !payment) {
        alert("Please complete all checkout information.");
        return;
    }

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    // CREATE ORDER SUMMARY
    let orderDetails = `
        <div class="confirmation-details">
            <p><strong>Customer:</strong> ${escapeHTML(name)}</p>
            <p><strong>Email:</strong> ${escapeHTML(email)}</p>
            <p><strong>Contact:</strong> ${escapeHTML(phone)}</p>
            <p><strong>Address:</strong> ${escapeHTML(address)}</p>
            <p><strong>Payment:</strong> ${escapeHTML(payment)}</p>
            <hr>
            <h3>Order Summary</h3>
    `;

    cart.forEach(item => {
        orderDetails += `
            <p>
                ${escapeHTML(item.name)} × ${item.quantity}
                - ₱${(item.price * item.quantity).toLocaleString("en-PH")}
            </p>
            ${item.details ? `<small>${escapeHTML(item.details)}</small>` : ""}
        `;
    });

    orderDetails += `
            <hr>
            <h3>Total: ₱${total.toLocaleString("en-PH", {
                minimumFractionDigits: 2
            })}</h3>
            <p><strong>Status:</strong> Sample order received</p>
        </div>
    `;

    // SHOW CONFIRMATION
    document.getElementById("confirmation-details").innerHTML = orderDetails;

    document.getElementById("confirmation").classList.remove("hidden");

    document.getElementById("checkout-form").classList.add("hidden");

    document.getElementById("confirmation").scrollIntoView({
        behavior: "smooth"
    });

    // CLEAR CART AFTER SAMPLE ORDER
    cart = [];
    updateCart();
});

// ESCAPE CUSTOMER INPUT
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];
    });
}

// NEW ORDER
document.getElementById("new-order").addEventListener("click", () => {

    document.getElementById("confirmation").classList.add("hidden");

    document.getElementById("checkout-form").classList.remove("hidden");

    document.getElementById("checkout-form").reset();

    document.getElementById("confirmation-details").innerHTML = "";

    document.getElementById("menu").scrollIntoView({
        behavior: "smooth"
    });
});

// INITIAL CART DISPLAY
updateCart();
