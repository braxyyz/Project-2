const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});
const gallery = document.querySelector("#gallery");

gallery.innerHTML = projectportfolio.map(project => `
  <div class="col-12 md:col-6 lg:col-4">
    <section class="card h-100">
      <img src="images/${project.image}" class="card-img-top" alt="${project.title}">
      <div class="card-body">
        <span class="badge theme-secondary mb-2"> ${project.category} </span>
        <h4 class="card-title"> ${project.title} </h4>
        <p class="card-text"> ${project.description}</p>
        <a href="detail.html?id=${project.id}" class="btn-solid theme-primary"> View Project </a>
      </div>
    </section>
  </div>
`).join("");