
// DARK MODE TOGGLE
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  const root = document.documentElement;
  const goDark = root.getAttribute("data-bs-theme") !== "dark";
  root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
  themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", goDark);
});

// CARDS FROM THE ARRAY
function cardHTML(project) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">
          <h4 class="card-title">${project.category} • ${project.year}</h4>
          <div class="ratio ratio-16x9"><img src="images/${project.image}" alt="${project.title}" class="w-100 h-100 object-fit-cover rounded-6"></div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <button type="button" class="theme-secondary btn-outline filter-btn mt-auto save-btn"\
                  data-id="${project.id}" aria-pressed="false"> Save </button>
        </div>
      </div>
    </div>
  `;
}
const gallery = document.querySelector("#gallery");
gallery.innerHTML = projectportfolio.map(cardHTML).join("");


// SAVED COUNT 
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