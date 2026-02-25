const form = document.getElementById("orderForm");
const totalEl = document.getElementById("orderTotal");

const cart = JSON.parse(localStorage.getItem("cart")) || [];

if (cart.length === 0) {
  totalEl.textContent = "Корзина пуста";
} else {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  totalEl.textContent = `Сумма заказа: ${total.toLocaleString()} ₸`;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const address = document.getElementById("address").value.trim();

  if (!name || !phone || !address) {
    alert("Заполните все поля");
    return;
  }

  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  const order = {
    id: Date.now(),
    customer: { name, phone, address },
    items: cart,
    total: cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
    date: new Date().toLocaleString()
  };

  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  localStorage.removeItem("cart");
  alert("Заказ оформлен!");

  window.location.href = "catalog.html";
});
