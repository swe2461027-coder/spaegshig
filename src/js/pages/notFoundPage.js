export function renderNotFoundPage({ txt }) {
  return `
    <section class="ll-section">
      <div class="ll-container ll-empty-state">
        <h1>404</h1>
        <p>${txt.t('noResults')}</p>
        <a href="#/" class="ll-btn ll-btn--primary">${txt.t('navOverview')}</a>
      </div>
    </section>
  `;
}
