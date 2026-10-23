<<<<<<< HEAD
import { getNutritions } from "../services/nutritionService.js";

export async function renderSearchPage() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <div class="box">
      <h2 class="title is-4">Search</h2>
      <p>Loading data...</p>
    </div>
  `;
=======
import { renderSidebarPageLayout } from "../layouts/sidebarPageLayout.js";
import { renderSearchSidebar } from "../js/components/searchSettingsSidebar.js";
import { getNutritions } from "../services/nutritionService.js";

const GROUPS = {
  proximates: {
    title: "Proximates",
    columns: [
      { key: "energy", label: "Energy (kcal)" },
      { key: "water", label: "Water (g)" },
      { key: "protein", label: "Protein (g)" },
      { key: "fat", label: "Fat (g)" },
      { key: "ash", label: "Ash (g)" },
      { key: "carbohydrate", label: "Carbohydrate (g)" },
    ],
  },
  minerals: {
    title: "Minerals",
    columns: [
      { key: "calcium", label: "Calcium (mg)" },
      { key: "iron", label: "Iron (mg)" },
      { key: "phosphorus", label: "Phosphorus (mg)" },
      { key: "potassium", label: "Potassium (mg)" },
      { key: "sodium", label: "Sodium (mg)" },
    ],
  },
  vitamins: {
    title: "Vitamins",
    columns: [
      { key: "vitamin_c", label: "Vitamin C (mg)" },
      { key: "vitamin_a", label: "Vitamin A (µg)" },
    ],
  },
};

function renderTable(group, foods) {
  const head = group.columns.map((c) => `<th>${c.label}</th>`).join("");
  const rows = foods
    .map(
      (f) => `
      <tr>
        <td>${f.food_name}</td>
        ${group.columns.map((c) => `<td>${f[c.key] ?? "-"}</td>`).join("")}
      </tr>`
    )
    .join("");

  return `
    <h3 class="title is-5 mt-5">${group.title}</h3>
    <div class="table-container">
      <table class="table is-bordered is-striped is-fullwidth">
        <thead><tr><th>Food name</th>${head}</tr></thead>
        <tbody>${rows || `<tr><td colspan="${group.columns.length + 1}">Илэрц олдсонгүй</td></tr>`}</tbody>
      </table>
    </div>`;
}

export async function renderSearchPage() {
  const app = document.getElementById("app");
  app.innerHTML = `<div class="box"><p>Loading data...</p></div>`;
>>>>>>> 2979520 (ajil2)

  try {
    const nutritions = await getNutritions();

<<<<<<< HEAD
    app.innerHTML = `
      <div class="box">
        <h2 class="title is-4">Search</h2>
        <p class="mb-4">Loaded foods: <strong>${nutritions.length}</strong></p>

        <ul>
          ${nutritions
            .map(
              (item) => `
                <li>
                  <strong>${item.food_name}</strong>
                  (${item.food_code})
                </li>
              `,
            )
            .join("")}
        </ul>
      </div>
    `;
  } catch (error) {
    app.innerHTML = `
      <div class="box">
        <h2 class="title is-4">Search</h2>
        <p class="has-text-danger">Failed to load nutrition data.</p>
      </div>
    `;

    console.error(error);
  }
}
=======
    app.innerHTML = renderSidebarPageLayout({
      pageId: "search",
      pageTitle: "Food Composition Database",
      sidebarContent: renderSearchSidebar(),
      mainContent: `<div id="searchResults"></div>`,
    });

    const results = document.getElementById("searchResults");
    const input = document.getElementById("foodNameInput");
    const button = document.getElementById("foodSearchButton");
    const checkboxes = document.querySelectorAll("[data-group]");

    function update() {
      const q = input.value.toLowerCase().trim();
      const foods = nutritions.filter((f) =>
        f.food_name.toLowerCase().includes(q)
      );

      const selected = [...checkboxes]
        .filter((c) => c.checked)
        .map((c) => c.dataset.group);

      results.innerHTML = selected
        .map((g) => renderTable(GROUPS[g], foods))
        .join("");
    }

    button.addEventListener("click", update);
    input.addEventListener("keydown", (e) => e.key === "Enter" && update());
    checkboxes.forEach((c) => c.addEventListener("change", update));
    update();
  } catch (error) {
    console.error(error);
    app.innerHTML = `<div class="box"><p class="has-text-danger">Өгөгдөл ачаалахад алдаа гарлаа.</p></div>`;
  }
}
>>>>>>> 2979520 (ajil2)
