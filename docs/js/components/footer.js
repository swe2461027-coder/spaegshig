import { CONFIG } from '../config.js';

export function renderFooter({ txt }) {
  return `
    <footer class="ll-footer">
      <div class="ll-container">
        <div class="ll-footer__top">
          <div class="ll-footer__brand">
            <div class="ll-footer__brand-row">
              <span class="ll-logo-mark" aria-hidden="true">L</span>
              <strong>${txt.t('brandName')}</strong>
            </div>
            <p class="ll-footer__tagline">${txt.t('tagline')}</p>
          </div>
          <div class="ll-footer__warning">
            <span class="ll-badge-21">21+</span>
            <p>${txt.t('footerWarning')}</p>
          </div>
        </div>
        <div class="ll-footer__bottom">
          <p>${txt.t('footerRights')}</p>
        </div>
      </div>
    </footer>
  `;
}
