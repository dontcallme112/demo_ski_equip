const catalog = document.getElementById("catalog");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");

// Загружаем товары из localStorage
let storedProducts = JSON.parse(localStorage.getItem("products"));

// Если в localStorage пусто или массив пустой — используем дефолтные из data.js
if (!storedProducts || storedProducts.length === 0) {
  storedProducts = [...products]; // products из data.js
  localStorage.setItem("products", JSON.stringify(storedProducts));
}

// Для фильтров и сортировки
let filteredProducts = [...storedProducts];

// Функция, которая проверяет изменения в localStorage и обновляет каталог


function renderProducts(items) {
  catalog.innerHTML = "";

  if (!items || items.length === 0) {
    catalog.innerHTML = "<p>Товары не найдены</p>";
    return;
  }

  items.forEach(product => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <a href="product.html?id=${product.id}" class="card-link">
        <div class="image-wrap">
            <img src="assets/images/${product.image}" alt="${product.title}">
        </div>
        <h3>${product.title}</h3>
        <p class="brand">${product.brand}</p>
        <p class="price">${product.price.toLocaleString()} тг</p>
      </a>
      <button onclick="addToCart(${product.id})">В корзину</button>
    `;
    catalog.appendChild(card);
  });
}

// Фильтр по категории
categoryFilter.addEventListener("change", () => {
  const value = categoryFilter.value;
  filteredProducts = value === "all"
    ? [...storedProducts]
    : storedProducts.filter(p => p.category === value);

  applySort();
});

// Сортировка по цене
sortPrice.addEventListener("change", applySort);

function applySort() {
  const value = sortPrice.value;
  let sorted = [...filteredProducts];

  if (value === "asc") {
    sorted.sort((a, b) => a.price - b.price);
  } else if (value === "desc") {
    sorted.sort((a, b) => b.price - a.price);
  }

  renderProducts(sorted);
}

// Добавление в корзину
function addToCart(id) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const product = storedProducts.find(p => p.id === id);
  const existing = cart.find(item => item.id === id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Счётчик корзины
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const el = document.getElementById("cartCount");
  if (el) el.textContent = count;
}



// Первый рендер
updateCartCount();
renderProducts(storedProducts);
let lastProducts = JSON.stringify(JSON.parse(localStorage.getItem("products") || "[]"));

setInterval(() => {
  const currentProducts = JSON.stringify(JSON.parse(localStorage.getItem("products") || "[]"));
  if (currentProducts !== lastProducts) {
    lastProducts = currentProducts;
    products = JSON.parse(currentProducts);
    filteredProducts = [...products];
    applySort(); // Перерисовываем с учетом сортировки/фильтрации
  }
}, 1000); // проверка каждую секунду
