export function renderAgeGate(txt) {
  return `
    <div class="ll-age-overlay" id="ageGateOverlay" role="dialog" aria-modal="true">
      <div class="ll-age-card">
        <div class="ll-age-badge">21+</div>
        <h2>${txt.t('ageGateTitle')}</h2>
        <p class="ll-muted">${txt.t('ageGateText')}</p>
        <div class="ll-field" style="text-align:left;margin:1.25rem 0">
          <label class="ll-label" for="ageRegister">${txt.t('ageGateRegister')}</label>
          <input type="text" id="ageRegister" class="ll-input" maxlength="16"
            placeholder="${txt.t('ageGatePlaceholder')}" autocomplete="off" />
          <p class="ll-muted" style="font-size:0.8rem;margin-top:0.35rem">${txt.t('ageGateHint')}</p>
        </div>
        <p class="ll-age-privacy">${txt.t('ageGatePrivacy')}</p>
        <button type="button" class="ll-btn ll-btn--primary" id="ageConfirmBtn" style="width:100%">
          ${txt.t('ageGateConfirm')}
        </button>
        <p id="ageGateError" class="ll-age-error" hidden></p>
        <button type="button" class="ll-btn-text" id="ageSoftOnlyBtn" style="margin-top:1rem">
          ${txt.t('ageGateContinueSoft')}
        </button>
      </div>
    </div>
  `;
}