export function renderCartPage({ cart, lang, txt, deliveryFee = 0 }) {
  const safeCart = Array.isArray(cart) ? cart : [];
  const fmt = n => new Intl.NumberFormat('en-US').format(n || 0) + ' ₮';
  const subtotal = safeCart.reduce((s, i) => s + (Number(i.priceMnt) || 0) * (Number(i.qty) || 0), 0);
  const total = subtotal + (Number(deliveryFee) || 0);

  const itemName = (item) => {
    if (!item) return '';
    if (typeof item.name === 'string') return item.name;
    if (item.name && typeof item.name === 'object') {
      return item.name[lang] || item.name.mn || item.name.en || Object.values(item.name)[0] || item.id;
    }
    return item.id || '';
  };

  if (!safeCart.length) {
    return `
      <section class="ll-section">
        <div class="ll-container">
          <h1>${txt.t('cartTitle')}</h1>
          <div class="ll-empty-state">
            <p>${txt.t('cartEmpty')}</p>
            <a href="#/catalog" class="ll-btn ll-btn--primary" style="margin-top:1rem">${txt.t('continueShopping')}</a>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="ll-section">
      <div class="ll-container">
        <div class="ll-section__header">
          <h1>${txt.t('cartTitle')} (${safeCart.reduce((s, i) => s + (i.qty || 0), 0)})</h1>
          <a href="#/catalog" class="ll-link-arrow">${txt.t('continueShopping')} →</a>
        </div>

        <div class="ll-cart-layout">
          <div class="ll-cart-items">
            ${safeCart.map(item => `
              <div class="ll-cart-row" data-id="${item.id}">
                <img src="${item.image || ''}" alt="" class="ll-cart-thumb" onerror="this.style.opacity=0.3" />
                <div class="ll-cart-info">
                  <strong>${itemName(item)}</strong>
                  <div class="ll-muted">${fmt(item.priceMnt)} × ${item.qty || 1}</div>
                </div>
                <div class="ll-cart-qty">
                  <button type="button" class="ll-qty-btn cart-qty-minus" data-id="${item.id}">−</button>
                  <span>${item.qty || 1}</span>
                  <button type="button" class="ll-qty-btn cart-qty-plus" data-id="${item.id}">+</button>
                </div>
                <div class="ll-cart-line-total">${fmt((item.priceMnt || 0) * (item.qty || 0))}</div>
                <button type="button" class="ll-btn-text cart-remove" data-id="${item.id}">${txt.t('remove')}</button>
              </div>
            `).join('')}
          </div>

          <aside class="ll-panel ll-cart-summary">
            <h3>${txt.t('subtotal')}</h3>
            <div class="ll-summary-row">
              <span>${txt.t('subtotal')}</span>
              <strong>${fmt(subtotal)}</strong>
            </div>
            <div class="ll-summary-row">
              <span>${txt.t('deliveryFee')}</span>
              <strong id="cartDeliveryFee">${fmt(deliveryFee)}</strong>
            </div>
            <div class="ll-field" style="margin:1rem 0">
              <label class="ll-label">${txt.t('selectDelivery')}</label>
              <select id="cartDeliverySelect" class="ll-select">
                <option value="0">${txt.t('pickupOption')}</option>
                <option value="10000">${txt.t('deliveryZoneA')}</option>
                <option value="20000">${txt.t('deliveryZoneB')}</option>
                <option value="30000">${txt.t('deliveryZoneC')}</option>
              </select>
            </div>
            <div class="ll-summary-row ll-summary-total">
              <span>${txt.t('total')}</span>
              <strong id="cartTotal">${fmt(total)}</strong>
            </div>
            <a href="#/checkout" class="ll-btn ll-btn--primary" style="width:100%;margin-top:1rem;text-align:center;display:block">
              ${txt.t('checkout')}
            </a>
          </aside>
        </div>
      </div>
    </section>
  `;
}
