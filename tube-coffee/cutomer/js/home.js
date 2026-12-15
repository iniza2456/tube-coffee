// Member 1 owns the behavior for homepage, shared navigation, staff sign-in, and dashboard.
// Use document.body.dataset.page to identify the current page.
// Import readStore and writeStore from "./storage.js" when this page needs shared data.
import { readStore , writeStore } from "./storage.js"; 

const currentPage = document.body.dataset.page ;

function initHome() {
    displayNewDrinks();
    updateCartCount();
}


function displayNewDrinks(){
    const products = readStore("products");
    const container = document.getElementById("newDrinks");

    if(!container){
        return ;
    }

    products
        .filter(product => product.active)
        .forEach(product => {

            const card = document.createElement("article");

            card.className = "drink-card";

            card.innerHTML = `
                <div class="drink-thumb">
                    <img src="${product.image}" alt="${product.name}">
                </div>

                <div class="drink-body">

                    <div class="drink-meta">
                        <h3>${product.name}</h3>

                        <span class="drink-price">
                            $${(product.priceCents / 100).toFixed(2)}
                        </span>
                    </div>

                    <p>${product.description}</p>

                    <div class="drink-actions">

                        <a href="html/drink.html?id=${product.id}" class="btn-detail">
                            View detail
                        </a>

                        <button 
                            type="button"
                            class="btn-cart"
                            data-id="${product.id}">
                            Add to cart
                        </button>

                    </div>
                </div>
            `;

            container.appendChild(card);
        });
}

//add product to card
 

function addCart(id) {
    const products = readStore("products");
    const cart = readStore("cart");

    const product = products.find(item => item.id === id);

    if (!product || !product.active) return;

    const existingItem = cart.items.find(
        item => item.productId === id
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.items.push({
            productId: product.id,
            quantity: 1
        });
    }

    writeStore("cart", cart);

    updateCartCount();

    alert(`${product.name} added to your bag!`);
}


function updateCartCount() {
    const cart = readStore("cart");

    const total = cart.items.reduce(
        (sum, item) => sum + item.quantity,
        0
    );

    const cartLink = document.querySelector(
        '.site-nav a[href="html/cart.html"]'
    );

    if (cartLink) {
        cartLink.textContent = `Bag (${total})`;
    }
}
document.addEventListener("click", function(event) {
    const button = event.target.closest(".btn-cart");

    if (!button) return;

    addCart(button.dataset.id);
});
if (currentPage === "index") {
    initHome();
}