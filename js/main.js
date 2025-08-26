// Toggle do menu mobile
const menuToggle = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Frases aleatórias estilo Dark Souls
const frases = [
  "Prepare-se para morrer",
  "A chama nunca se apaga",
  "Você morreu",
  "A jornada é solitária, mas a chama guia",
  "Bem-vindo, undead!",
  "Você morreu",
  "Fogo aceso",
  "Inimigo derrotado",
  "Nova área descoberta",
  "Um desafio te espera",
  "A chama enfraquece",
  "A esperança é breve",
  "Você pereceu",
  "O abismo te consumiu",
  "O silêncio é tudo o que resta",
  "Seu corpo vira poeira nas sombras",
  "Os ecos da sua derrota ressoam",
  "A escuridão te reclama",
  "Você é esquecido pelo mundo",
  "Mesmo na escuridão, a chama persiste",
  "A morte não é o fim, mas um caminho",
  "A espada quebra, mas a vontade não",
  "Onde a sombra existe, a luz resiste",
  "O sacrifício traz força",
  "Levante-se, pois o destino te espera",
  "A dor é o teste dos fortes"
];

// Mostra frase aleatória no banner
function mostrarFraseAleatoria() {
  const fraseAleatoria = frases[Math.floor(Math.random() * frases.length)];
  const bannerText = document.getElementById("banner-text");
  if (bannerText) bannerText.innerText = fraseAleatoria;
}
mostrarFraseAleatoria(); // chama ao carregar a página

// Contador de fogueiras (localStorage)
let counter = parseInt(localStorage.getItem("fogueiras")) || 0;
counter++;
localStorage.setItem("fogueiras", counter);
const counterEl = document.getElementById("counter");
if (counterEl) counterEl.innerText = counter;

// Sistema de posts (carregar do localStorage)
const postsList = document.getElementById("posts-list");
let posts = JSON.parse(localStorage.getItem("posts")) || [];

function renderPosts() {
  if (!postsList) return;
  postsList.innerHTML = "";
  posts.slice(-3).reverse().forEach(p => {
    const div = document.createElement("div");
    div.classList.add("post");
    div.innerHTML = `
      <p><strong>${p.autor}</strong> - ${p.data}</p>
      <p>${p.texto}</p>
      ${p.imagem ? `<img src="${p.imagem}" width="200"/>` : ""}
    `;
    postsList.appendChild(div);
  });
}
renderPosts();

// Cookies
const cookiesPopup = document.getElementById("cookies-popup");
if (cookiesPopup && !localStorage.getItem("cookiesAccepted")) {
  cookiesPopup.style.display = "block";
}
const acceptBtn = document.getElementById("accept-cookies");
if (acceptBtn) {
  acceptBtn.onclick = () => {
    localStorage.setItem("cookiesAccepted", true);
    cookiesPopup.style.display = "none";
  };
}
