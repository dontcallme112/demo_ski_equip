const form = document.getElementById("loginForm");

form?.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === "admin" && password === "admin") {
    localStorage.setItem("user", JSON.stringify({
      name: "admin",
      role: "admin"
    }));
    window.location.href = "admin.html";
  } else {
    localStorage.setItem("user", JSON.stringify({
      name: username,
      role: "user"
    }));
    window.location.href = "catalog.html";
  }
});
