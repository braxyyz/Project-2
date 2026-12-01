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
    <article class="card">
      <div class="card-header" role="button" data-bs-toggle="collapse" data-bs-target="#project-${project.id}" aria-expanded="false">
        <span class="category"> ${project.category} • ${project.year}</span>
        <h3>${project.title}</h3>
          <div class="ratio ratio-16x9"><img src="images/${project.image}" alt="${project.title}" class="w-100 h-100 object-fit-cover rounded-6"></div>
      </div>
      <div id="project-${project.id}" class="collapse">
          <div class="card-content">
            <p>${project.description}</p>
          <div class="card-meta">
                        <button class="save-btn btn-subtle theme-secondary" data-id="${project.id}">Save
            </button>
          </div>
        </div>
      </div>
    </article>
  </div>
`).join("");

const savedIds = [];
const savedCount = document.querySelector("#savedCount");

gallery.addEventListener("click", event => {
  const btn = event.target.closest(".save-btn");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const isSaved = btn.classList.toggle("is-saved");

  btn.textContent = isSaved ? "Saved" : "Save";
  btn.setAttribute("aria-pressed", isSaved);

  if (isSaved) {
    savedIds.push(id);
  } else {
    savedIds.splice(savedIds.indexOf(id), 1);
  }
  savedCount.textContent = savedIds.length;
});