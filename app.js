// scripts/app.js

document.addEventListener("DOMContentLoaded", () => {
    loadProducts();
});

async function loadProducts() {
    const productsContainer = document.getElementById("productsContainer");
    const loadingMessage = document.getElementById("loadingMessage");
    const errorMessage = document.getElementById("errorMessage");

    try {
        loadingMessage.style.display = "block";
        errorMessage.style.display = "none";
        productsContainer.innerHTML = "";

        // Usamos axios directamente (ya cargado desde el CDN en index.html)
        const response = await axios.get("https://fakestoreapi.com/products?limit=9");
        const products = response.data;

        products.forEach(p => {
            const productCard = document.createElement("div");
            productCard.classList.add("product-card");
            productCard.innerHTML = `
                <div class="product-image accessory">🛍️</div>
                <div class="product-info">
                    <div class="product-name">${p.title}</div>
                    <div class="product-description">${p.description}</div>
                    <div class="product-price">$${p.price}</div>
                    <div class="product-stock">Stock: ${Math.floor(Math.random() * 20) + 1} unidades</div>
                    <button class="add-to-cart" onclick="event.stopPropagation(); alert('Agregado: ${p.title}')">
                        Agregar al carrito
                    </button>
                </div>
            `;
            productsContainer.appendChild(productCard);
        });

    } catch (err) {
        console.error(err);
        errorMessage.textContent = "No se pudieron cargar los productos 😢";
        errorMessage.style.display = "block";
    } finally {
        loadingMessage.style.display = "none";
    }
}
