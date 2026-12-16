import { renderDrinkCard } from '../components/drinkCard.js';

export function renderOverviewPage({ drinks, lang, txt }) {
  // Show a balanced showcase: 1 whisky, 1 water/soda, 1 juice, 1 party set
  const featuredIds = ['jack-daniels', 'bonaqua-still', 'coca-cola-classic', 'lays-classic-chips', 'set-chinggis-party'];
  const featured = featuredIds
    .map(id => drinks.find(d => d.id === id))
    .filter(Boolean);

  return `
    <section class="ll-hero">
      <div class="ll-hero__bg" style="background-image: url('./img/ui/hero.jpg');"></div>
      <div class="ll-hero__overlay"></div>
      <div class="ll-container ll-hero__content">
        <span class="ll-hero__eyebrow">SPIRITS · WATERS · SOFT DRINKS · PARTY SETS</span>
        <h1 class="ll-hero__title">${txt.t('heroTitle')}</h1>
        <p class="ll-hero__subtitle">${txt.t('heroSubtitle')}</p>
        <div class="ll-hero__actions">
          <a href="#/catalog" class="ll-btn ll-btn--primary">${txt.t('exploreBtn')}</a>
          <a href="#/contact" class="ll-btn ll-btn--glass">${txt.t('navContact')}</a>
        </div>
      </div>
    </section>

    <section class="ll-section">
      <div class="ll-container">
        <div class="ll-section__header">
          <h2>${txt.t('featuredTitle')}</h2>
          <a href="#/catalog" class="ll-link-arrow">${txt.t('exploreBtn')} →</a>
        </div>
        <div class="ll-grid">
          ${featured.map(d => renderDrinkCard(d, lang, txt)).join('')}
        </div>
      </div>
    </section>
  `;
}
