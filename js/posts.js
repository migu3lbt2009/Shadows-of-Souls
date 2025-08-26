// Função para carregar posts salvos
function loadPosts() {
  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  let postsContainer = document.getElementById("postsContainer");
  postsContainer.innerHTML = "";

  posts.forEach(post => {
    let postElement = document.createElement("div");
    postElement.classList.add("post");

    let imgHtml = post.image ? `<img src="${post.image}" alt="Imagem do post" class="post-image">` : "";

    postElement.innerHTML = `
      <p>${post.text}</p>
      ${imgHtml}
      <span class="post-meta">por ${post.author} - ${post.date}</span>
    `;
    postsContainer.appendChild(postElement);
  });
}

// Função para adicionar um novo post
function addPost() {
  let postText = document.getElementById("postText").value;
  let postImageInput = document.getElementById("postImage");
  let imageFile = postImageInput.files[0];

  if (postText.trim() === "" && !imageFile) return;

  // Converter imagem em base64 se existir
  if (imageFile) {
    let reader = new FileReader();
    reader.onload = function (e) {
      savePost(postText, e.target.result);
    };
    reader.readAsDataURL(imageFile);
  } else {
    savePost(postText, null);
  }

  document.getElementById("postText").value = "";
  postImageInput.value = "";
}

function savePost(text, image) {
  let newPost = {
    text: text,
    image: image,
    author: "Usuário Anônimo", // depois conecta com login
    date: new Date().toLocaleString("pt-BR")
  };

  let posts = JSON.parse(localStorage.getItem("posts")) || [];
  posts.unshift(newPost);
  localStorage.setItem("posts", JSON.stringify(posts));

  loadPosts();
}

// Carregar posts ao abrir a página
window.onload = loadPosts;
