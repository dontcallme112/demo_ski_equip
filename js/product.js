const productContainer = document.getElementById("product");

const params = new URLSearchParams(window.location.search);
const id = Number(params.get("id"));

if (!id) {
  productContainer.innerHTML = "<p>Некорректный товар</p>";
  throw new Error("Invalid product id");
}

const product = products.find(p => p.id === id);

if (!product) {
  productContainer.innerHTML = "<p>Товар не найден</p>";
} else {
  productContainer.innerHTML = `
    <div class="product-card">
        <img src="assets/images/${product.image}" alt="${product.title}">
        <div class="info">
            <h2>${product.title}</h2>
            <p class="brand">${product.brand}</p>
            <p>${product.description}</p>
            <p class="price">${product.price.toLocaleString()} тг</p>

            <label>Размер:</label>
            <select id="size">
                ${product.sizes.map(size => `<option value="${size}">${size}</option>`).join("")}
            </select>

            <button id="add">Добавить в корзину</button>
        </div>
    </div>
  `;

  document.getElementById("add").addEventListener("click", () => {
    addToCart(product, document.getElementById("size").value);
  });
}

/* ---------- Похожие товары ---------- */

const relatedContainer = document.createElement("div");
relatedContainer.classList.add("related-products");

relatedContainer.innerHTML = `
  <h3>Похожие товары</h3>
  <div class="cards">
    ${products
      .filter(p => p.id !== id)
      .slice(0, 4)
      .map(p => `
        <div class="card">
          <a href="product.html?id=${p.id}">
            <img src="assets/images/${p.image}" alt="${p.title}">
            <p>${p.title}</p>
          </a>
        </div>
      `).join("")}
  </div>
`;

productContainer.after(relatedContainer);

/* ---------- Корзина ---------- */

function addToCart(product, size) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find(item => item.id === product.id && item.size === size);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, size, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Добавлено в корзину");
  updateCartCount();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const el = document.getElementById("cartCount");
  if (el) el.textContent = count;
}

updateCartCount();

/* ---------- Анимация появления ---------- */

const relatedCards = document.querySelectorAll(".related-products .card");

function isInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight - 50;
}

function checkVisibility() {
  relatedCards.forEach(card => {
    if (isInViewport(card)) {
      card.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", checkVisibility);
window.addEventListener("load", checkVisibility);
checkVisibility();
