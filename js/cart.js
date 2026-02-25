const cartContainer = document.getElementById("cart");
const totalEl = document.getElementById("total");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
    cartContainer.innerHTML = "";

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p style='padding:40px; text-align:center;'>Корзина пуста</p>";
        totalEl.textContent = "";
        return;
    }

    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
        <h3>${item.title}</h3>
        <p>${item.price.toLocaleString()} тг</p>
        <input type="number" min="1" value="${item.quantity}" onchange="changeQty(${item.id}, this.value)">
        <button onclick="removeItem(${item.id})">Удалить</button>
        `;

        cartContainer.appendChild(div);
    });

    totalEl.textContent = `Итого: ${total.toLocaleString()} тг`;
}

function changeQty(id, qty) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.quantity = Number(qty);
    save();
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== id);
    save();
}

function save() {
    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const el = document.getElementById("cartCount");
  if (el) el.textContent = count;
}

updateCartCount();
renderCart();

