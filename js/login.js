// Cadastro
document.getElementById("registerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("newUser").value;
  const pass = document.getElementById("newPass").value;

  localStorage.setItem(user, pass);
  alert("Cadastro realizado com sucesso!");
  window.location.href = "login.html";
});

// Login
document.getElementById("loginForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (localStorage.getItem(user) === pass) {
    alert("Login bem-sucedido!");
    window.location.href = "index.html";
  } else {
    alert("Usuário ou senha incorretos.");
  }
});
