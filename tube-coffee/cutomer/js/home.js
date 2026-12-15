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

    container.replaceChildren();

    products
        .filter(product => product.active)
        .forEach(product => {
            const card = document.createElement("article");
            card.className = "drink-card";

            const thumb = document.createElement("div");
            thumb.className = "drink-thumb";
            if (product.image) {
                const img = document.createElement("img");
                img.src = product.image;
                img.alt = product.name;
                thumb.appendChild(img);
            }

            const body = document.createElement("div");
            body.className = "drink-body";

            const meta = document.createElement("div");
            meta.className = "drink-meta";

            const title = document.createElement("h3");
            title.textContent = product.name;

            const price = document.createElement("span");
            price.className = "drink-price";
            price.textContent = `$${(product.priceCents / 100).toFixed(2)}`;

            meta.append(title, price);

            const desc = document.createElement("p");
            desc.textContent = product.description;

            const actions = document.createElement("div");
            actions.className = "drink-actions";

            const detailLink = document.createElement("a");
            detailLink.href = `html/drink.html?id=${encodeURIComponent(product.id)}`;
            detailLink.className = "btn-detail";
            detailLink.textContent = "View detail";

            const cartBtn = document.createElement("button");
            cartBtn.type = "button";
            cartBtn.className = "btn-cart";
            cartBtn.dataset.id = product.id;
            cartBtn.textContent = "Add to cart";

            actions.append(detailLink, cartBtn);
            body.append(meta, desc, actions);
            card.append(thumb, body);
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