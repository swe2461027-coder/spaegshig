export function renderInfoModal() {
  return `
    <div class="ll-modal" id="llModal" aria-hidden="true">
      <div class="ll-modal__backdrop" id="llModalBackdrop"></div>
      <div class="ll-modal__dialog" role="dialog" aria-modal="true">
        <button type="button" class="ll-modal__close" id="llModalClose" aria-label="Close">✕</button>
        <div class="ll-modal__content" id="llModalContent"></div>
      </div>
    </div>
  `;
}
