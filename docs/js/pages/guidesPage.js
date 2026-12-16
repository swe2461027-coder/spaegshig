export function renderGuidesPage({ guides, lang, txt }) {
  return `
    <section class="ll-section">
      <div class="ll-container">
        <div class="ll-section__header">
          <div>
            <h1>${txt.t('guidesTitle')}</h1>
            <p class="ll-muted">${txt.t('guidesSubtitle')}</p>
          </div>
        </div>

        <div class="ll-grid ll-grid--3">
          ${guides.map(g => `
            <article class="ll-card">
              <div class="ll-card__media">
                <img src="${g.image}" alt="${g.title[lang]}" loading="lazy" />
              </div>
              <div class="ll-card__body">
                <h3 class="ll-card__title">${g.title[lang]}</h3>
                <p class="ll-card__desc">${g.summary[lang]}</p>
                <div class="ll-card__footer">
                  <button type="button" class="ll-btn ll-btn--primary open-guide-modal" data-guide-id="${g.id}">
                    ${txt.t('readGuide')}
                  </button>
                </div>
              </div>
            </article>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}
