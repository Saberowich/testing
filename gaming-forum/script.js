let posts = JSON.parse(localStorage.getItem("posts")) || [];

function addPost() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;
  const category = document.getElementById("category").value;

  if (!title || !content) return alert("Please fill out all fields");

  const post = {
    title,
    content,
    category,
    date: new Date().toLocaleString()
  };

  posts.unshift(post);
  localStorage.setItem("posts", JSON.stringify(posts));
  renderPosts();

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";
}

function renderPosts() {
  const postList = document.getElementById("postList");
  postList.innerHTML = "";

  posts.forEach(post => {
    const div = document.createElement("div");
    div.className = "post";

    div.innerHTML = `
      <h3>${post.title}</h3>
      <span class="category">${post.category}</span>
      <p>${post.content}</p>
      <small>${post.date}</small>
    `;

    postList.appendChild(div);
  });
}

renderPosts();
