let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const total = document.getElementById("total");

function displayCart() {
    cartItems.innerHTML = "";

    let totalPrice = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<h3>Your Cart is Empty</h3>";
        total.innerHTML = "Total: ₹0";
        return;
    }

    cart.forEach((item, index) => {
        totalPrice += item.price;

        cartItems.innerHTML += `
            <div class="card">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    total.innerHTML = "Total: ₹" + totalPrice;
}

function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("🎉 Order Placed Successfully!");

    localStorage.removeItem("cart");
    cart = [];
    displayCart();
}

displayCart();