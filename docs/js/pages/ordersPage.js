export function renderOrdersPage({ orders, lang, txt, cartCount = 0 }) {
  const fmt = n => new Intl.NumberFormat('en-US').format(n || 0) + ' ₮';
  const list = Array.isArray(orders) ? orders : [];

  const itemName = (item) => {
    if (!item) return '';
    if (typeof item.name === 'string') return item.name;
    if (item.name && typeof item.name === 'object') {
      return item.name[lang] || item.name.mn || item.name.en || item.id;
    }
    return item.id || '';
  };

  return `
    <section class="ll-section">
      <div class="ll-container">
        <div class="ll-section__header">
          <h1>${txt.t('ordersTitle')}</h1>
          <a href="#/catalog" class="ll-link-arrow">${txt.t('continueShopping')} →</a>
        </div>

        ${!list.length ? `
          <div class="ll-empty-state">
            <p>${txt.t('noOrders')}</p>
            ${cartCount > 0 ? `
              <p class="ll-muted" style="margin-top:0.75rem">
                Сагсанд ${cartCount} бараа байна. Төлбөр төлж захиалга үүсгэнэ үү.
              </p>
              <a href="#/cart" class="ll-btn ll-btn--primary" style="margin-top:1rem">🛒 ${txt.t('navCart')}</a>
            ` : `
              <a href="#/catalog" class="ll-btn ll-btn--primary" style="margin-top:1rem">${txt.t('continueShopping')}</a>
            `}
          </div>
        ` : `
          <div class="ll-orders-list">
            ${list.map(o => `
              <div class="ll-panel ll-order-card">
                <div class="ll-order-header">
                  <div>
                    <strong>${txt.t('orderNumber')}: ${o.id}</strong>
                    <div class="ll-muted">${txt.t('orderDate')}: ${o.date || ''}</div>
                  </div>
                  <span class="ll-badge-paid">${txt.t('statusPaid')}</span>
                </div>
                <ul class="ll-checkout-list">
                  ${(o.items || []).map(i => `
                    <li>
                      <span>${itemName(i)} × ${i.qty || 1}</span>
                      <strong>${fmt((i.priceMnt || 0) * (i.qty || 0))}</strong>
                    </li>
                  `).join('')}
                </ul>
                <div class="ll-summary-row ll-summary-total" style="margin-top:0.75rem">
                  <span>${txt.t('total')}</span>
                  <strong>${fmt(o.total)}</strong>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    </section>
  `;
}
