/* =========================================
   CHERRYCART UI KIT
   Reusable Button, Card, Modal & Toast
========================================= */


/* =========================================
   1. CREATE BUTTON
========================================= */

function createButton({
    text = "Button",
    variant = "primary",
    onClick = null,
    className = ""
} = {}) {

    const button = document.createElement("button");

    button.type = "button";
    button.textContent = text;

    button.className = `ui-button ui-button-${variant} ${className}`;

    if (onClick) {
        button.addEventListener("click", onClick);
    }

    return button;
}


/* =========================================
   2. CREATE CARD
========================================= */

function createCard({
    title = "",
    image = "",
    content = "",
    price = "",
    buttonText = "",
    onButtonClick = null,
    onCardClick = null
} = {}) {

    const card = document.createElement("article");

    card.className = "ui-card product-card";


    /* Image */

    if (image) {

        const imageContainer = document.createElement("div");

        imageContainer.className = "product-image";

        const img = document.createElement("img");

        img.src = image;
        img.alt = title;

        img.loading = "lazy";

        imageContainer.appendChild(img);

        card.appendChild(imageContainer);
    }


    /* Content */

    const cardContent = document.createElement("div");

    cardContent.className = "product-content";


    if (content) {

        const category = document.createElement("span");

        category.className = "product-category";

        category.textContent = content;

        cardContent.appendChild(category);
    }


    /* Title */

    const heading = document.createElement("h3");

    heading.className = "product-title";

    heading.textContent = title;

    cardContent.appendChild(heading);


    /* Bottom section */

    const bottom = document.createElement("div");

    bottom.className = "product-bottom";


    /* Price */

    if (price !== "") {

        const priceElement = document.createElement("span");

        priceElement.className = "product-price";

        priceElement.textContent = `$${Number(price).toFixed(2)}`;

        bottom.appendChild(priceElement);
    }


    /* Button */

    if (buttonText) {

        const button = createButton({
            text: buttonText,
            variant: "primary",
            onClick: (event) => {

                event.stopPropagation();

                if (onButtonClick) {
                    onButtonClick(event);
                }

            },
            className: "add-cart-button"
        });

        bottom.appendChild(button);
    }


    cardContent.appendChild(bottom);

    card.appendChild(cardContent);


    /* Card click */

    if (onCardClick) {

        card.style.cursor = "pointer";

        card.addEventListener("click", onCardClick);
    }


    return card;
}


/* =========================================
   3. CREATE MODAL
========================================= */

function createModal({
    title = "Confirmation",
    message = "",
    confirmText = "Confirm",
    cancelText = "Cancel",
    onConfirm = null
} = {}) {

    /* Overlay */

    const overlay = document.createElement("div");

    overlay.className = "ui-modal-overlay";


    /* Modal */

    const modal = document.createElement("div");

    modal.className = "ui-modal";


    /* Title */

    const heading = document.createElement("h2");

    heading.textContent = title;


    /* Message */

    const text = document.createElement("p");

    text.textContent = message;


    /* Actions */

    const actions = document.createElement("div");

    actions.className = "ui-modal-actions";


    /* Cancel */

    const cancelButton = createButton({
        text: cancelText,
        variant: "secondary",
        onClick: closeModal
    });


    /* Confirm */

    const confirmButton = createButton({
        text: confirmText,
        variant: "primary",
        onClick: () => {

            if (onConfirm) {
                onConfirm();
            }

            closeModal();

        }
    });


    actions.appendChild(cancelButton);
    actions.appendChild(confirmButton);


    modal.appendChild(heading);
    modal.appendChild(text);
    modal.appendChild(actions);

    overlay.appendChild(modal);


    /* Close function */

    function closeModal() {

        overlay.classList.remove("show");

        setTimeout(() => {

            if (overlay.parentNode) {
                overlay.remove();
            }

        }, 250);
    }


    /* Close when clicking outside */

    overlay.addEventListener("click", (event) => {

        if (event.target === overlay) {
            closeModal();
        }

    });


    /* Add to page */

    document.body.appendChild(overlay);


    /* Show animation */

    requestAnimationFrame(() => {
        overlay.classList.add("show");
    });


    return {
        element: overlay,
        close: closeModal
    };
}


/* =========================================
   4. SHOW TOAST
========================================= */

function showToast(
    message,
    type = "success",
    duration = 2500
) {

    let container =
        document.getElementById("toast-container");


    /* Create container if missing */

    if (!container) {

        container = document.createElement("div");

        container.id = "toast-container";

        container.className = "toast-container";

        document.body.appendChild(container);
    }


    /* Toast */

    const toast = document.createElement("div");

    toast.className = `toast toast-${type}`;


    /* Icon */

    let icon = "✓";

    if (type === "error") {
        icon = "!";
    }

    if (type === "info") {
        icon = "i";
    }


    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span>${message}</span>
    `;


    container.appendChild(toast);


    /* Remove */

    setTimeout(() => {

        toast.style.opacity = "0";

        toast.style.transform = "translateX(30px)";

        setTimeout(() => {

            toast.remove();

        }, 300);

    }, duration);
}


/* =========================================
   5. ADD UI KIT STYLES
========================================= */

const uiStyles = document.createElement("style");

uiStyles.textContent = `

    /* Buttons */

    .ui-button {
        border: none;
        cursor: pointer;
        font-weight: 700;
        transition: all 0.3s ease;
    }

    .ui-button-primary {
        background: #9e1b32;
        color: #ffffff;
        padding: 10px 15px;
        border-radius: 7px;
    }

    .ui-button-primary:hover {
        background: #6f1023;
        transform: translateY(-2px);
    }

    .ui-button-secondary {
        background: #f5e6e9;
        color: #9e1b32;
        padding: 10px 15px;
        border-radius: 7px;
    }

    .ui-button-secondary:hover {
        background: #ead1d6;
    }


    /* Modal */

    .ui-modal-overlay {
        position: fixed;
        inset: 0;

        z-index: 9998;

        display: flex;
        align-items: center;
        justify-content: center;

        padding: 20px;

        background: rgba(36, 33, 36, 0.55);

        opacity: 0;

        transition: opacity 0.25s ease;
    }

    .ui-modal-overlay.show {
        opacity: 1;
    }

    .ui-modal {
        width: min(430px, 100%);

        padding: 30px;

        background: #ffffff;

        border-radius: 16px;

        box-shadow:
            0 25px 70px rgba(0, 0, 0, 0.18);

        transform: translateY(20px) scale(0.96);

        transition: transform 0.25s ease;
    }

    .ui-modal-overlay.show .ui-modal {
        transform: translateY(0) scale(1);
    }

    .ui-modal h2 {
        margin-bottom: 10px;
        color: #242124;
    }

    .ui-modal p {
        margin-bottom: 25px;
        color: #777277;
        line-height: 1.6;
    }

    .ui-modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
    }


    /* Toast */

    .toast {
        display: flex;
        align-items: center;
        gap: 10px;

        padding: 13px 16px;

        background: #242124;
        color: #ffffff;

        border-left: 4px solid #9e1b32;

        border-radius: 8px;

        box-shadow:
            0 10px 30px rgba(0, 0, 0, 0.15);

        transition:
            opacity 0.3s ease,
            transform 0.3s ease;
    }

    .toast-icon {
        width: 22px;
        height: 22px;

        display: grid;
        place-items: center;

        background: #9e1b32;
        color: #ffffff;

        border-radius: 50%;

        font-size: 12px;
        font-weight: bold;
    }

`;

document.head.appendChild(uiStyles);