import { renderDrinkCard } from '../components/drinkCard.js';

export function renderCatalogPage({ drinks, lang, txt, selectedCategory = 'all', searchQuery = '' }) {
  const categories = txt.t('categories');
  const filtered = drinks.filter(d => {
    const matchesCat = selectedCategory === 'all' || d.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery = !q ||
      d.name[lang].toLowerCase().includes(q) ||
      d.description[lang].toLowerCase().includes(q) ||
      d.origin.toLowerCase().includes(q) ||
      d.tastingNotes[lang].toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  return `
    <section class="ll-section">
      <div class="ll-container">
        <div class="ll-catalog-header">
          <h1>${txt.t('navCatalog')}</h1>
          <div class="ll-search-box">
            <input
              type="search"
              id="catalogSearchInput"
              class="ll-input"
              placeholder="${txt.t('searchPlaceholder')}"
              value="${searchQuery}"
            />
          </div>
        </div>

        <div class="ll-filter-pills" id="categoryPills">
          <button type="button" class="ll-pill ${selectedCategory === 'all' ? 'is-active' : ''}" data-cat="all">
            ${txt.t('allCategories')}
          </button>
          ${Object.entries(categories).map(([key, label]) => `
            <button type="button" class="ll-pill ${selectedCategory === key ? 'is-active' : ''}" data-cat="${key}">
              ${label}
            </button>
          `).join('')}
        </div>

        ${filtered.length > 0 ? `
          <div class="ll-grid">
            ${filtered.map(d => renderDrinkCard(d, lang, txt)).join('')}
          </div>
        ` : `
          <div class="ll-empty-state">
            <p>${txt.t('noResults')}</p>
          </div>
        `}
      </div>
    </section>
  `;
}
