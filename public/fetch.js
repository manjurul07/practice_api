function loadCategoies() {
  fetch("https://openapi.programming-hero.com/api/videos/categories")
    .then((res) => res.json())
    .then((data) => {
      const categoryContainer = document.getElementById("categories");
      data.data.forEach((cat) => {
        const btn = document.createElement("button");
        btn.className = "btn btn-outline";
        btn.textContent = cat.category;
        btn.onclick = () => {
          console.log("Clicked:", cat.category_id);
        };
        categoryContainer.appendChild(btn);
      });
    });
}

loadCategoies();
