export function renderPageLayout({
  id = "",
  title = "",
  content = "",
  sectionClass = "section",
  containerClass = "container",
<<<<<<< HEAD
  titleClass = "is-size-4-mobile is-size-3-tablet is-size-2-desktop has-text-weight-semibold has-text-centered txt-h",
=======
  titleClass = "app-title",
>>>>>>> 2979520 (ajil2)
}) {
  return `
    <section ${id ? `id="${id}"` : ""} class="${sectionClass}">
      <div class="${containerClass}">
<<<<<<< HEAD
        ${title ? `<h1 class="${titleClass}">${title}</h1>` : ""}
=======
        ${title ? `<h1 class="${titleClass}">${title}</h1> <div class="app-line"></div>` : ""}
>>>>>>> 2979520 (ajil2)
        ${content}
      </div>
    </section>
  `;
}