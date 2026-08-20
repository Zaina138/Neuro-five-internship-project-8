/* =========================================
   CHERRYCART - PRODUCT LISTING & CART
========================================= */


/* =========================================
   1. GLOBAL VARIABLES
========================================= */

const API_URL = "https://fakestoreapi.com/products";

let products = [];
let filteredProducts = [];

let cart = JSON.parse(localStorage.getItem("cherryCart")) || [];


/* =========================================
   2. DOM ELEMENTS
========================================= */

const productsContainer =
    document.getElementById("products-container");

const searchInput =
    document.getElementById("search-input");

const categorySelect =
    document.getElementById("category-select");

const loading =
    document.getElementById("loading");

const emptyState =
    document.getElementById("empty-state");

const productCount =
    document.getElementById("product-count");

const cartCount =
    document.getElementById("cart-count");


/* =========================================
   3. INITIALIZE APP
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    updateCartCount();

    fetchProducts();

});


/* =========================================
   4. FETCH PRODUCTS
========================================= */

async function fetchProducts() {

    try {

        showLoading(true);

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch products.");
        }

        products = await response.json();

        filteredProducts = [...products];

        createCategories();

        displayProducts(filteredProducts);

    } catch (error) {

        console.error("Error:", error);

        showToast(
            "Unable to load products. Please try again.",
            "error"
        );

    } finally {

        showLoading(false);

    }
}


/* =========================================
   5. CREATE CATEGORY OPTIONS
========================================= */

function createCategories() {

    const categories = [
        ...new Set(
            products.map(product => product.category)
        )
    ];

    categories.forEach(category => {

        const option = document.createElement("option");

        option.value = category;

        option.textContent = formatCategory(category);

        categorySelect.appendChild(option);

    });

}


/* =========================================
   6. FORMAT CATEGORY NAME
========================================= */

function formatCategory(category) {

    return category
        .split(" ")
        .map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ");
}


/* =========================================
   7. DISPLAY PRODUCTS
========================================= */

function displayProducts(productsToDisplay) {

    productsContainer.innerHTML = "";

    productCount.textContent =
        `${productsToDisplay.length} ${
            productsToDisplay.length === 1
                ? "product"
                : "products"
        }`;


    if (productsToDisplay.length === 0) {

        emptyState.hidden = false;

        return;

    }

    emptyState.hidden = true;


    productsToDisplay.forEach((product, index) => {

        const card = createCard({

            title: product.title,

            image: product.image,

            content: product.category,

            price: product.price,

            buttonText: "Add to Cart",

            onButtonClick: () => {
                addToCart(product);
            },

            onCardClick: () => {
                openProductDetails(product.id);
            }

        });


        /* Stagger animation */

        card.style.animationDelay =
            `${index * 0.05}s`;


        productsContainer.appendChild(card);

    });

}


/* =========================================
   8. SEARCH PRODUCTS
========================================= */

searchInput.addEventListener("input", () => {

    applyFilters();

});


/* =========================================
   9. CATEGORY FILTER
========================================= */

categorySelect.addEventListener("change", () => {

    applyFilters();

});


/* =========================================
   10. APPLY SEARCH + CATEGORY FILTER
========================================= */

function applyFilters() {

    const searchTerm =
        searchInput.value
            .toLowerCase()
            .trim();

    const selectedCategory =
        categorySelect.value;


    filteredProducts = products.filter(product => {

        const matchesSearch =
            product.title
                .toLowerCase()
                .includes(searchTerm);


        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;


        return matchesSearch && matchesCategory;

    });


    displayProducts(filteredProducts);

}


/* =========================================
   11. ADD TO CART
========================================= */

function addToCart(product) {

    const existingProduct =
        cart.find(item => item.id === product.id);


    if (existingProduct) {

        existingProduct.quantity += 1;

        showToast(
            `${product.title} quantity increased.`,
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
            `${product.title} added to cart.`,
            "success"
        );

    }


    saveCart();

    updateCartCount();

}


/* =========================================
   12. SAVE CART
========================================= */

function saveCart() {

    localStorage.setItem(
        "cherryCart",
        JSON.stringify(cart)
    );

}


/* =========================================
   13. UPDATE CART COUNT
========================================= */

function updateCartCount() {

    const totalItems =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    cartCount.textContent = totalItems;

}


/* =========================================
   14. OPEN PRODUCT DETAIL
========================================= */

function openProductDetails(productId) {

    window.location.href =
        `product.html?id=${productId}`;

}


/* =========================================
   15. LOADING STATE
========================================= */

function showLoading(isLoading) {

    if (isLoading) {

        loading.style.display = "flex";

        productsContainer.style.display = "none";

        emptyState.hidden = true;

    } else {

        loading.style.display = "none";

        productsContainer.style.display = "grid";

    }

}