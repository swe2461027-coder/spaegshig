export function renderCheckoutPage({ cart, lang, txt, deliveryFee = 0, orderId }) {
  const subtotal = cart.reduce((s, i) => s + i.priceMnt * i.qty, 0);
  const total = subtotal + deliveryFee;
  const fmt = n => new Intl.NumberFormat('en-US').format(n) + ' ₮';
  const oid = orderId || ('LL' + Date.now().toString().slice(-8));

  const qrPayload = encodeURIComponent(`LIQUORLAND|DEMO|${oid}|${total}MNT`);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${qrPayload}`;

  if (!cart.length) {
    return `
      <section class="ll-section">
        <div class="ll-container">
          <h1>${txt.t('checkoutTitle')}</h1>
          <div class="ll-empty-state">
            <p>${txt.t('cartEmpty')}</p>
            <a href="#/catalog" class="ll-btn ll-btn--primary">${txt.t('continueShopping')}</a>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="ll-section">
      <div class="ll-container">
        <div class="ll-section__header">
          <h1>${txt.t('checkoutTitle')}</h1>
          <a href="#/cart" class="ll-link-arrow">← ${txt.t('backToCart')}</a>
        </div>

        <div class="ll-checkout-steps">
          <div class="ll-step is-done">1. ${txt.t('navCart')}</div>
          <div class="ll-step is-active">2. ${txt.t('payByQR')}</div>
          <div class="ll-step">3. ${txt.t('orderSuccess')}</div>
        </div>

        <div class="ll-checkout-grid">
          <div class="ll-panel">
            <h3 style="margin-bottom:1rem">${txt.t('items')}</h3>
            <ul class="ll-checkout-list">
              ${cart.map(i => `
                <li>
                  <span>${i.name[lang] || i.name.mn} × ${i.qty}</span>
                  <strong>${fmt(i.priceMnt * i.qty)}</strong>
                </li>
              `).join('')}
            </ul>
            <div class="ll-summary-row" style="margin-top:1rem">
              <span>${txt.t('subtotal')}</span>
              <strong>${fmt(subtotal)}</strong>
            </div>
            <div class="ll-summary-row">
              <span>${txt.t('deliveryFee')}</span>
              <strong>${fmt(deliveryFee)}</strong>
            </div>
            <div class="ll-summary-row ll-summary-total">
              <span>${txt.t('total')}</span>
              <strong>${fmt(total)}</strong>
            </div>
          </div>

          <div class="ll-panel ll-panel--accent ll-qr-panel">
            <h3 style="margin-bottom:0.35rem">${txt.t('payByQR')}</h3>
            <p class="ll-muted" style="margin-bottom:1rem">${txt.t('scanQR')}</p>

            <div class="ll-qr-wrap">
              <img src="${qrUrl}" alt="Demo QR" width="240" height="240" />
            </div>

            <div class="ll-qr-amount">
              <span>${txt.t('total')}</span>
              <strong>${fmt(total)}</strong>
            </div>

            <p class="ll-notice" style="margin-top:1rem; text-align:left; font-size:0.88rem">
              ${txt.t('qrNote')}
            </p>

            <ol class="ll-pay-steps">
              <li>QR кодыг банкны апп-аар уншуулна (демо — мөнгө гардаггүй)</li>
              <li>Доорх товчийг дарж захиалгаа баталгаажуулна</li>
              <li>«Захиалгын түүх» цэснээс харна</li>
            </ol>

            <button type="button" class="ll-btn ll-btn--primary" id="confirmPayBtn"
              data-order-id="${oid}" data-total="${total}" data-fee="${deliveryFee}"
              style="width:100%;margin-top:1rem;font-size:1.05rem;padding:0.85rem">
              ✓ ${txt.t('confirmPayment')}
            </button>

            <div id="paySuccess" class="ll-success-box" hidden>
              <p><strong>${txt.t('orderSuccess')}</strong></p>
              <p>${txt.t('orderNumber')}: <code id="successOrderId"></code></p>
              <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-top:0.75rem;justify-content:center">
                <a href="#/orders" class="ll-btn ll-btn--primary">${txt.t('viewOrders')}</a>
                <a href="#/catalog" class="ll-btn ll-btn--outline">${txt.t('continueShopping')}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
