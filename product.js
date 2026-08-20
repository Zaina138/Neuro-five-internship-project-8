/* =========================================
   CHERRYCART - PRODUCT DETAIL PAGE
========================================= */

const PRODUCT_API =
    "https://fakestoreapi.com/products";

let cart =
    JSON.parse(localStorage.getItem("cherryCart")) || [];


/* =========================================
   DOM ELEMENTS
========================================= */

const productDetail =
    document.getElementById("product-detail");

const loading =
    document.getElementById("loading");

const cartCount =
    document.getElementById("cart-count");


/* =========================================
   INITIALIZE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    updateCartCount();

    loadProduct();

});


/* =========================================
   GET PRODUCT ID FROM URL
========================================= */

function getProductId() {

    const params =
        new URLSearchParams(window.location.search);

    return params.get("id");

}


/* =========================================
   LOAD PRODUCT
========================================= */

async function loadProduct() {

    const productId = getProductId();


    if (!productId) {

        showError("Product not found.");

        return;

    }


    try {

        showLoading(true);


        const response =
            await fetch(
                `${PRODUCT_API}/${productId}`
            );


        if (!response.ok) {
            throw new Error(
                "Unable to load product."
            );
        }


        const product =
            await response.json();


        displayProduct(product);


    } catch (error) {

        console.error(error);

        showError(
            "Something went wrong while loading the product."
        );

    } finally {

        showLoading(false);

    }

}


/* =========================================
   DISPLAY PRODUCT
========================================= */

function displayProduct(product) {

    productDetail.innerHTML = `

        <div class="product-detail-image">

            <img
                src="${product.image}"
                alt="${escapeHTML(product.title)}"
            >

        </div>


        <div class="product-detail-info">

            <p class="detail-category">
                ${escapeHTML(product.category)}
            </p>


            <h1>
                ${escapeHTML(product.title)}
            </h1>


            <p class="detail-price">
                $${Number(product.price).toFixed(2)}
            </p>


            <div class="detail-rating">

                ⭐ ${product.rating.rate}

                <span>
                    (${product.rating.count} reviews)
                </span>

            </div>


            <p class="detail-description">
                ${escapeHTML(product.description)}
            </p>


            <button
                class="add-cart-button detail-add-button"
                id="detail-add-cart"
            >
                Add to Cart
            </button>

        </div>

    `;


    const addButton =
        document.getElementById(
            "detail-add-cart"
        );


    addButton.addEventListener(
        "click",
        () => addToCart(product)
    );

}


/* =========================================
   ADD TO CART
========================================= */

function addToCart(product) {

    const existingProduct =
        cart.find(
            item => item.id === product.id
        );


    if (existingProduct) {

        existingProduct.quantity += 1;

        showToast(
            "Product quantity increased.",
            "success"
        );

    } else {

        cart.push({

            id: product.id,

            title: product.title,

            price: product.price,

            image: product.image,

            category: product.category,

            quantity: 1

        });


        showToast(
            "Product added to cart.",
            "success"
        );

    }


    saveCart();

    updateCartCount();

}


/* =========================================
   SAVE CART
========================================= */

function saveCart() {

    localStorage.setItem(
        "cherryCart",
        JSON.stringify(cart)
    );

}


/* =========================================
   UPDATE CART COUNT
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
   LOADING
========================================= */

function showLoading(isLoading) {

    if (isLoading) {

        loading.style.display = "flex";

        productDetail.style.display =
            "none";

    } else {

        loading.style.display = "none";

        productDetail.style.display =
            "grid";

    }

}


/* =========================================
   ERROR
========================================= */

function showError(message) {

    productDetail.style.display = "block";

    productDetail.innerHTML = `

        <div class="empty-state">

            <div class="empty-icon">
                !
            </div>

            <h3>
                ${message}
            </h3>

            <p>
                Please return to the shop
                and try again.
            </p>

            <a
                href="index.html"
                class="hero-button"
            >
                Back to Shop
            </a>

        </div>

    `;

}


/* =========================================
   SIMPLE HTML ESCAPE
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
   TOAST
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


    toast.innerHTML = `
        <span class="toast-icon">✓</span>
        <span>${message}</span>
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