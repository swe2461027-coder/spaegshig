import { CONFIG } from '../config.js';

export function renderNavbar({ txt, currentLang, theme, currentPath, cartCount = 0 }) {
  const navItems = [
    { path: '/', label: txt.t('navOverview') },
    { path: '/catalog', label: txt.t('navCatalog') },
    { path: '/calculator', label: txt.t('navCalculator') },
    { path: '/guides', label: txt.t('navGuides') },
    { path: '/contact', label: txt.t('navContact') },
    { path: '/orders', label: txt.t('navOrders') }
  ];

  return `
    <nav class="ll-navbar" role="navigation" aria-label="main navigation">
      <div class="ll-container ll-navbar__inner">
        <a href="#/" class="ll-navbar__brand">
          <span class="ll-logo-mark" aria-hidden="true">L</span>
          <span class="ll-navbar__logo-text">${txt.t('brandName')}</span>
        </a>

        <button class="ll-navbar__burger" id="navBurger" aria-label="menu">
          <span></span><span></span><span></span>
        </button>

        <div class="ll-navbar__menu" id="navMenu">
          <div class="ll-navbar__links">
            ${navItems.map(item => `
              <a href="#${item.path}" class="ll-navbar__link ${currentPath === item.path ? 'is-active' : ''}">
                ${item.label}
              </a>
            `).join('')}
          </div>

          <div class="ll-navbar__controls">
            <a href="#/cart" class="ll-cart-link ${currentPath === '/cart' ? 'is-active' : ''}" title="${txt.t('navCart')}">
              <span class="ll-cart-icon">🛒</span>
              <span class="ll-cart-label">${txt.t('navCart')}</span>
              <span class="ll-cart-badge" id="cartBadge" ${cartCount ? '' : 'hidden'}>${cartCount}</span>
            </a>
            <div class="ll-lang-switcher" role="group" aria-label="Language switcher">
              ${CONFIG.supportedLangs.map(l => `
                <button
                  type="button"
                  class="ll-lang-btn ${currentLang === l.code ? 'is-active' : ''}"
                  data-lang="${l.code}"
                  title="${l.fullName}">
                  ${l.label}
                </button>
              `).join('')}
            </div>

            <button type="button" class="ll-theme-btn" id="themeToggle" title="${theme === 'dark' ? txt.t('lightMode') : txt.t('darkMode')}">
              ${theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  `;
}
