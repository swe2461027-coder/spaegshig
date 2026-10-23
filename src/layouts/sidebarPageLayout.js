export function renderSidebarPageLayout({
  pageId = "page",
  pageTitle = "",
  sidebarContent = "",
  mainContent = "",
} = {}) {
  const sidebarId = `${pageId}-sidebar`;
  const closeButtonId = `${pageId}-sidebar-close`;

  const renderedMainContent = `
    ${pageTitle ? `<h1 class="app-title">${pageTitle}</h1><div class="app-line"></div>` : ""}
    ${mainContent}
  `;

  return `
    <section id="${pageId}" class="section">
      <div class="container">
        <div class="app-shell">
          <aside id="${sidebarId}" class="app-sidebar">
            <div class="app-sidebar-mobile-head">
              <button id="${closeButtonId}" class="button is-light is-small">✕</button>
            </div>

            <nav class="menu">
              ${sidebarContent}
            </nav>
          </aside>

          <main class="app-main-content">
            ${renderedMainContent}
          </main>
        </div>
      </div>
    </section>
  `;
}