import { renderNavbar } from '../components/navbar.js';
import { renderFooter } from '../components/footer.js';
import { renderInfoModal } from '../components/infoModal.js';

export function renderPageLayout({ txt, currentLang, theme, currentPath, contentHtml, cartCount = 0 }) {
  return `
    <div class="ll-app">
      ${renderNavbar({ txt, currentLang, theme, currentPath, cartCount })}
      <main class="ll-main">
        ${contentHtml}
      </main>
      ${renderFooter({ txt })}
      ${renderInfoModal()}
    </div>
  `;
}
