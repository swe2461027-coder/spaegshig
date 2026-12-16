export function renderDrinkCard(drink, lang, txt) {
  const catName = txt.t('categories')[drink.category] || drink.category;
  const formattedPrice = new Intl.NumberFormat('en-US').format(drink.priceMnt) + ' ₮';
  const abvText = drink.abv > 0 ? `${drink.abv}% ABV` : '0% (Non-Alc)';

  return `
    <article class="ll-card" data-drink-id="${drink.id}">
      <div class="ll-card__media">
        <img src="${drink.image}" alt="${drink.name[lang]}" loading="lazy" />
        <span class="ll-card__badge">${catName}</span>
      </div>
      <div class="ll-card__body">
        <h3 class="ll-card__title">${drink.name[lang]}</h3>
        <p class="ll-card__meta">${abvText} · ${drink.volume} ml · ${drink.origin}</p>
        <p class="ll-card__desc">${drink.description[lang].slice(0, 90)}...</p>
        <div class="ll-card__footer">
          <span class="ll-card__price">${formattedPrice}</span>
          <div class="ll-card__actions">
            <button type="button" class="ll-btn ll-btn--outline open-drink-modal" data-id="${drink.id}">
              ${txt.t('viewDetails')}
            </button>
            <button type="button" class="ll-btn ll-btn--primary add-to-cart" data-id="${drink.id}">
              ${txt.t('addToCart')}
            </button>
          </div>
        </div>
      </div>
    </article>
  `;
}
