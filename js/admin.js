const addForm = document.getElementById("addForm");
const productsList = document.getElementById("productsList");

let storedProducts = JSON.parse(localStorage.getItem("products")) || [...products];

function renderProducts() {
  productsList.innerHTML = "";

  storedProducts.forEach((p, index) => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h4>${p.title} (${p.category})</h4>
      <p>${p.brand} — ${p.price.toLocaleString()} ₸</p>
      <button onclick="editProduct(${index})">Редактировать</button>
      <button onclick="deleteProduct(${index})">Удалить</button>
    `;
    productsList.appendChild(div);
  });
}

function saveProducts() {
  localStorage.setItem("products", JSON.stringify(storedProducts));
  renderProducts();
}

// Добавление нового товара
addForm.addEventListener("submit", e => {
  e.preventDefault();

  const newProduct = {
    id: Date.now(),
    title: document.getElementById("title").value,
    category: document.getElementById("category").value,
    brand: document.getElementById("brand").value,
    price: Number(document.getElementById("price").value),
    sizes: document.getElementById("sizes").value.split(",").map(s => s.trim()),
    image: document.getElementById("image").value,
    description: document.getElementById("description").value,
    rating: 4.5
  };

  storedProducts.push(newProduct);
  saveProducts();
  addForm.reset();
});

// Удаление товара
function deleteProduct(index) {
  if (confirm("Удалить товар?")) {
    storedProducts.splice(index, 1);
    saveProducts();
  }
}

// Редактирование товара
function editProduct(index) {
  const p = storedProducts[index];

  const newTitle = prompt("Название:", p.title);
  const newPrice = prompt("Цена:", p.price);
  if (newTitle && newPrice) {
    p.title = newTitle;
    p.price = Number(newPrice);
    saveProducts();
  }
}

// первый рендер
renderProducts();
