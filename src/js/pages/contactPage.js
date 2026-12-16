export function renderContactPage({ txt }) {
  const branches = txt.t('branches') || [];
  const zones = txt.t('deliveryZones') || [];

  return `
    <section class="ll-section">
      <div class="ll-container">
        <div class="ll-section__header">
          <div>
            <h1>${txt.t('contactTitle')}</h1>
            <p class="ll-muted">${txt.t('contactSubtitle')}</p>
          </div>
        </div>

        <h2 class="ll-sub-heading">${txt.t('branchesHeading')}</h2>
        <div class="ll-grid ll-grid--3" style="margin-bottom: 2.5rem;">
          ${branches.map((b, idx) => `
            <div class="ll-panel">
              <span class="ll-card__badge" style="position: static; display: inline-block; margin-bottom: 0.75rem;">
                #${idx + 1}
              </span>
              <h3 style="margin-bottom: 0.65rem;">${b.name}</h3>
              <ul class="ll-info-list" style="margin-bottom: 0;">
                <li><strong>📍</strong> ${b.address}</li>
                <li><strong>🕒</strong> ${b.hours}</li>
                <li><strong>📞</strong> ${b.phone}</li>
              </ul>
            </div>
          `).join('')}
        </div>

        <div class="ll-calc-grid">
          <div class="ll-panel ll-panel--accent">
            <h3 style="margin-bottom: 1rem;">${txt.t('deliveryHeading')}</h3>
            <div class="ll-zone-list">
              ${zones.map(z => `
                <div class="ll-zone-item">
                  <div>
                    <strong>${z.zone}</strong>
                    <div class="ll-muted" style="font-size: 0.84rem;">⏱ ${z.time}</div>
                  </div>
                  <span class="ll-card__price">${z.fee}</span>
                </div>
              `).join('')}
            </div>

            <div class="ll-notice" style="margin-top: 1.25rem;">
              ${txt.t('pickupNote')}
            </div>
          </div>

          <form class="ll-panel" id="contactForm">
            <h3 style="margin-bottom: 1rem;">${txt.t('sendMsg')}</h3>
            <div class="ll-field">
              <label class="ll-label" for="contactName">${txt.t('yourName')}</label>
              <input type="text" id="contactName" class="ll-input" required />
            </div>
            <div class="ll-field">
              <label class="ll-label" for="contactEmail">${txt.t('yourEmail')}</label>
              <input type="text" id="contactEmail" class="ll-input" required />
            </div>
            <div class="ll-field">
              <label class="ll-label" for="deliveryMethod">${txt.t('deliveryMethodLabel')}</label>
              <select id="deliveryMethod" class="ll-select">
                <option value="pickup">${txt.t('pickupOption')}</option>
                <option value="zoneA">${txt.t('deliveryZoneA')}</option>
                <option value="zoneB">${txt.t('deliveryZoneB')}</option>
                <option value="zoneC">${txt.t('deliveryZoneC')}</option>
              </select>
            </div>
            <div class="ll-field">
              <label class="ll-label" for="contactMsg">${txt.t('message')}</label>
              <textarea id="contactMsg" class="ll-textarea" rows="3" required></textarea>
            </div>
            <button type="submit" class="ll-btn ll-btn--primary">${txt.t('sendMsg')}</button>
            <p id="contactFeedback" class="ll-success-msg" hidden>${txt.t('msgSent')}</p>
          </form>
        </div>
      </div>
    </section>
  `;
}
