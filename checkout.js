/* =========================================
   CHERRYCART - CART & CHECKOUT
========================================= */


/* =========================================
   1. CART DATA
========================================= */

let cart =
    JSON.parse(localStorage.getItem("cherryCart")) || [];


/* =========================================
   2. DOM ELEMENTS
========================================= */

const cartItems =
    document.getElementById("cart-items");

const emptyCart =
    document.getElementById("empty-cart");

const subtotalElement =
    document.getElementById("subtotal");

const shippingElement =
    document.getElementById("shipping");

const totalElement =
    document.getElementById("total");

const placeOrderButton =
    document.getElementById("place-order");

const cartCount =
    document.getElementById("cart-count");


/* =========================================
   3. INITIALIZE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    renderCart();

    updateCartCount();

});


/* =========================================
   4. RENDER CART
========================================= */

function renderCart() {

    cartItems.innerHTML = "";


    /* Empty cart */

    if (cart.length === 0) {

        cartItems.style.display = "none";

        emptyCart.hidden = false;

        updateSummary();

        return;
    }


    cartItems.style.display = "flex";

    emptyCart.hidden = true;


    cart.forEach((item, index) => {

        const cartItem =
            createCartItem(item, index);


        cartItems.appendChild(cartItem);

    });


    updateSummary();

}


/* =========================================
   5. CREATE CART ITEM
========================================= */

function createCartItem(item, index) {

    const cartItem =
        document.createElement("div");

    cartItem.className = "cart-item";


    cartItem.innerHTML = `

        <div class="cart-item-image">

            <img
                src="${item.image}"
                alt="${escapeHTML(item.title)}"
            >

        </div>


        <div class="cart-item-info">

            <h3>
                ${escapeHTML(item.title)}
            </h3>

            <p>
                $${Number(item.price).toFixed(2)}
            </p>


            <div class="quantity-control">

                <button
                    type="button"
                    class="quantity-minus"
                    data-index="${index}"
                >
                    −
                </button>


                <span>
                    ${item.quantity}
                </span>


                <button
                    type="button"
                    class="quantity-plus"
                    data-index="${index}"
                >
                    +
                </button>

            </div>

        </div>


        <button
            type="button"
            class="remove-button"
            data-index="${index}"
        >
            Remove
        </button>

    `;


    /* Quantity minus */

    const minusButton =
        cartItem.querySelector(
            ".quantity-minus"
        );

    minusButton.addEventListener(
        "click",
        () => decreaseQuantity(index)
    );


    /* Quantity plus */

    const plusButton =
        cartItem.querySelector(
            ".quantity-plus"
        );

    plusButton.addEventListener(
        "click",
        () => increaseQuantity(index)
    );


    /* Remove */

    const removeButton =
        cartItem.querySelector(
            ".remove-button"
        );

    removeButton.addEventListener(
        "click",
        () => removeItem(index)
    );


    return cartItem;

}


/* =========================================
   6. INCREASE QUANTITY
========================================= */

function increaseQuantity(index) {

    cart[index].quantity += 1;

    saveCart();

    renderCart();

    updateCartCount();

}


/* =========================================
   7. DECREASE QUANTITY
========================================= */

function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity -= 1;

    } else {

        removeItem(index);

        return;
    }


    saveCart();

    renderCart();

    updateCartCount();

}


/* =========================================
   8. REMOVE ITEM
========================================= */

function removeItem(index) {

    const removedProduct =
        cart[index];


    cart.splice(index, 1);


    saveCart();

    renderCart();

    updateCartCount();


    showToast(
        `${removedProduct.title} removed from cart.`,
        "success"
    );

}


/* =========================================
   9. UPDATE ORDER SUMMARY
========================================= */

function updateSummary() {

    const subtotal =
        cart.reduce(
            (total, item) =>
                total +
                Number(item.price) *
                item.quantity,
            0
        );


    /* Free shipping over $100 */

    const shipping =
        subtotal === 0
            ? 0
            : subtotal >= 100
                ? 0
                : 10;


    const total =
        subtotal + shipping;


    subtotalElement.textContent =
        `$${subtotal.toFixed(2)}`;


    shippingElement.textContent =
        shipping === 0 && subtotal > 0
            ? "FREE"
            : `$${shipping.toFixed(2)}`;


    totalElement.textContent =
        `$${total.toFixed(2)}`;


    /* Disable order button if empty */

    placeOrderButton.disabled =
        cart.length === 0;

}


/* =========================================
   10. UPDATE CART COUNT
========================================= */

function updateCartCount() {

    const totalItems =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    cartCount.textContent =
        totalItems;

}


/* =========================================
   11. SAVE CART
========================================= */

function saveCart() {

    localStorage.setItem(
        "cherryCart",
        JSON.stringify(cart)
    );

}


/* =========================================
   12. PLACE ORDER
========================================= */

placeOrderButton.addEventListener(
    "click",
    () => {

        if (cart.length === 0) {

            showToast(
                "Your cart is empty.",
                "error"
            );

            return;
        }


        /* Show success message */

        showToast(
            "Order placed successfully! ❤️",
            "success",
            3000
        );


        /* Clear cart */

        cart = [];

        saveCart();

        renderCart();

        updateCartCount();

    }
);


/* =========================================
   13. ESCAPE HTML
========================================= */

function escapeHTML(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================
   14. TOAST
========================================= */

function showToast(
    message,
    type = "success",
    duration = 2500
) {

    let container =
        document.getElementById(
            "toast-container"
        );


    if (!container) {

        container =
            document.createElement("div");

        container.id =
            "toast-container";

        container.className =
            "toast-container";

        document.body.appendChild(
            container
        );

    }


    const toast =
        document.createElement("div");

    toast.className =
        `toast toast-${type}`;


    const icon =
        type === "error"
            ? "!"
            : "✓";


    toast.innerHTML = `
        <span class="toast-icon">
            ${icon}
        </span>

        <span>
            ${message}
        </span>
    `;


    container.appendChild(toast);


    setTimeout(() => {

        toast.style.opacity = "0";

        toast.style.transform =
            "translateX(30px)";


        setTimeout(() => {

            toast.remove();

        }, 300);

    }, duration);

}