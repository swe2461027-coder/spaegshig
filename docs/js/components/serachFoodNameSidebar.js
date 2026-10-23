export function renderSearchFoodNameSidebar() {
  return `
    <p class="menu-label">
      <span class="icon">🔍</span> Search by food name:
    </p>
    <div class="field">
      <div class="control">
        <input id="foodNameInput" class="input" type="text" placeholder="Food Name" />
      </div>
    </div>
    <button id="foodSearchButton" class="button is-success is-fullwidth">
      Search
    </button>
  `;
}