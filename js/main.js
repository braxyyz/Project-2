
// DARK MODE TOGGLE
const themeBtn = document.querySelector("#themeBtn");

if (themeBtn) {

  themeBtn.addEventListener("click", () => {
    const root = document.documentElement;
    const goDark =
      root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute(
      "data-bs-theme", goDark ? "dark" : "light"
    );

    themeBtn.textContent =
      goDark ? "LIGHT MODE" : "DARK MODE";
    themeBtn.setAttribute("aria-pressed", goDark);

  });

}

// CARDS FROM THE ARRAY
function cardHTML(project) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <div class="card-body d-flex flex-column">
          <h4 class="card-title">${project.category} • ${project.year}</h4>
          <div class="ratio ratio-16x9"><img src="images/${project.image}" alt="${project.alt}" class="w-100 h-100 object-fit-cover rounded-6"></div>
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
if (gallery) {
  gallery.innerHTML = projectportfolio.map(cardHTML).join("");
}


// SAVED COUNT 
const savedIds = [];
const savedCount = document.querySelector("#savedCount");

if (gallery && savedCount) {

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
      const index = savedIds.indexOf(id);

      if (index !== -1) {
        savedIds.splice(index, 1);
      }
    }

    savedCount.textContent = savedIds.length;

  });

}

// READ MORE BUTTON
const content = document.querySelector("#readMoreContent");
const btn = document.querySelector("#readMoreBtn");

if (content && btn) {
  content.addEventListener("shown.bs.collapse", () => {
    btn.textContent = "Show Less";
  });
  content.addEventListener("hidden.bs.collapse", () => {
    btn.textContent = "Read More";
  });

}
// CHARACTER COUNT
const commentBox = document.querySelector("#exampleFormControlTextarea2");
const charCount = document.querySelector("#charCount");

if (commentBox && charCount) {
  commentBox.addEventListener("input", () => {
    charCount.textContent = `${commentBox.value.length} / 1000 characters`;
  });

}