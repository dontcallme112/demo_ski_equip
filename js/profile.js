const loginSection = document.getElementById("loginSection");
const profileSection = document.getElementById("profileSection");
const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const userNameEl = document.getElementById("userName");
const avatar = document.getElementById("avatar");
const userEmailEl = document.getElementById("userEmail");
const logoutBtn = document.getElementById("logout");

// Модалки
const editDataBtn = document.getElementById("editData");
const addressesBtn = document.getElementById("addresses");
const notificationsBtn = document.getElementById("notifications");
const cardsBtn = document.getElementById("cards");

const editDataModal = document.getElementById("editDataModal");
const addressesModal = document.getElementById("addressesModal");
const notificationsModal = document.getElementById("notificationsModal");
const cardsModal = document.getElementById("cardsModal");

const newNameInput = document.getElementById("newName");
const newEmailInput = document.getElementById("newEmail");
const saveDataBtn = document.getElementById("saveData");

const addressList = document.getElementById("addressList");
const newAddressInput = document.getElementById("newAddress");
const addAddressBtn = document.getElementById("addAddress");

const cardsList = document.getElementById("cardsList");
const newCardInput = document.getElementById("newCard");
const addCardBtn = document.getElementById("addCard");

// Данные пользователя
let currentUser = JSON.parse(localStorage.getItem("currentUserData")) || {name: "", email: "", addresses: [], cards: [], notifications: {email:true,sms:false}};

// Проверка логина
if(currentUser.name){
  showProfile(currentUser.name);
}

// Логин
loginForm.addEventListener("submit", e=>{
  e.preventDefault();
  const username = usernameInput.value.trim();
  if(!username) return;
  currentUser.name = username;
  localStorage.setItem("currentUserData", JSON.stringify(currentUser));
  showProfile(username);
});

// Показ профиля
function showProfile(name){
  loginSection.style.display = "none";
  profileSection.style.display = "block";
  userNameEl.textContent = name;
  avatar.textContent = name[0].toUpperCase();
  userEmailEl.textContent = currentUser.email || "user@example.com";

  renderAddresses();
  renderCards();
}

// Выход
logoutBtn.addEventListener("click", ()=>{
  loginSection.style.display = "block";
  profileSection.style.display = "none";
  usernameInput.value = "";
});

// Открытие модалок
editDataBtn.onclick = ()=>{ editDataModal.style.display="flex"; newNameInput.value=currentUser.name; newEmailInput.value=currentUser.email; }
addressesBtn.onclick = ()=>{ addressesModal.style.display="flex"; }
notificationsBtn.onclick = ()=>{ notificationsModal.style.display="flex"; }
cardsBtn.onclick = ()=>{ cardsModal.style.display="flex"; }

// Закрытие модалок
document.querySelectorAll(".closeModal").forEach(btn=>{
  btn.onclick = ()=>{ btn.closest(".modal").style.display="none"; }
})

// Сохранение данных
saveDataBtn.onclick = ()=>{
  currentUser.name = newNameInput.value.trim();
  currentUser.email = newEmailInput.value.trim();
  localStorage.setItem("currentUserData", JSON.stringify(currentUser));
  showProfile(currentUser.name);
  editDataModal.style.display="none";
}

// Адреса
addAddressBtn.onclick = ()=>{
  const addr = newAddressInput.value.trim();
  if(addr) currentUser.addresses.push(addr);
  localStorage.setItem("currentUserData", JSON.stringify(currentUser));
  newAddressInput.value="";
  renderAddresses();
}

function renderAddresses(){
  addressList.innerHTML="";
  currentUser.addresses.forEach((a,i)=>{
    const div = document.createElement("div");
    div.textContent = `${i+1}. ${a}`;
    addressList.appendChild(div);
  });
}

// Карты
addCardBtn.onclick = ()=>{
  const card = newCardInput.value.trim();
  if(card) currentUser.cards.push(card);
  localStorage.setItem("currentUserData", JSON.stringify(currentUser));
  newCardInput.value="";
  renderCards();
}

function renderCards(){
  cardsList.innerHTML="";
  currentUser.cards.forEach((c,i)=>{
    const div = document.createElement("div");
    div.textContent = `${i+1}. ${c}`;
    cardsList.appendChild(div);
  });
}
