let cart = [];

function addToCart(name, price) {

    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCart();
}

function updateCart() {

    let cartItems = document.getElementById("cart-items");
    let total = 0;
    let count = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "Your cart is empty!";
    }

    cart.forEach((item, index) => {

        let subtotal = item.price * item.quantity;

        total += subtotal;
        count += item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <b>${item.name}</b><br>
                    ₹${item.price} × ${item.quantity}
                    = ₹${subtotal}
                </div>

                <div>
                    <button onclick="changeQty(${index},1)">
                        +
                    </button>

                    <button onclick="changeQty(${index},-1)">
                        -
                    </button>

                    <button onclick="removeItem(${index})">
                        Remove
                    </button>
                </div>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;

    document.getElementById("cart-count").innerText = count;
}

function changeQty(index, amount) {

    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

function clearCart() {
    cart = [];
    updateCart();
}

function checkout() {

    if (cart.length === 0) {
        alert("Please add products to your cart!");
        return;
    }

    let message = "Hello Sweet Treats Bakery!%0A";
    message += "I want to place an order:%0A%0A";

    let total = 0;

    cart.forEach(item => {

        let subtotal = item.price * item.quantity;
        total += subtotal;

        message +=
          item.name + " x " + item.quantity +
          " = Rs. " + subtotal + "%0A";
    });

    message += "%0ATotal Amount: Rs. " + total;
    message += "%0A%0APlease confirm my order.";

    let phone = "919589712099";

    let url = "https://wa.me/" + phone +
              "?text=" + message;

    window.open(url, "_blank");
}

updateCart();