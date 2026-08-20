# Neuro-five-internship-project-8
A responsive e-commerce product store built with HTML, CSS &amp; JavaScript featuring API products, search, category filtering, reusable UI components, shopping cart, localStorage persistence, product details and checkout.
# 🍒 CherryCart

A modern and responsive e-commerce product store built with **HTML, CSS, and Vanilla JavaScript**.

CherryCart fetches real product data from the **Fake Store API** and provides a complete shopping experience with product browsing, search, category filtering, product details, cart management, localStorage persistence, and a checkout summary.

The project uses a **Smoke White + Cherry Red** visual theme to create a clean, elegant, and modern shopping interface.


## ✨ Features

- 🛍️ Product listing fetched from a public API
- 🔎 Search products by name
- 🏷️ Filter products by category
- 📦 Product detail page
- 🛒 Add products to cart
- ➕ Increase product quantity
- ➖ Decrease product quantity
- 🗑️ Remove products from cart
- 💰 Live subtotal and total calculation
- 🚚 Dynamic shipping calculation
- 💾 Cart persistence using localStorage
- 🔔 Toast notifications
- 🧩 Reusable UI components
- 📱 Fully responsive design
- ✨ Smooth animations and hover transitions
- 💳 Checkout summary without real payment processing


## 🎨 Design

CherryCart uses a minimal and elegant color palette:

| Color | Usage |
|------|------|
| `#F5F5F3` | Smoke White background |
| `#9E1B32` | Cherry Red primary accent |
| `#6F1023` | Dark Cherry hover state |
| `#FFFFFF` | Cards and content areas |
| `#242124` | Main text |

The design focuses on clean spacing, readable typography, subtle shadows, rounded cards, and smooth interactions.


## 🧩 Reusable UI Components

The project reuses the UI kit created in the previous project instead of rebuilding components from scratch.

The reusable components include:

- **Button**
- **Card**
- **Modal**
- **Toast Notification**

These components are implemented in:

```text
js/ui.js
