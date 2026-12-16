export function renderCalculationPage({ drinks, lang, txt }) {
  return `
    <section class="ll-section">
      <div class="ll-container ll-calc-wrapper">
        <div class="ll-section__header">
          <div>
            <h1>${txt.t('calcTitle')}</h1>
            <p class="ll-muted">${txt.t('calcDesc')}</p>
          </div>
        </div>

        <div class="ll-calc-grid">
          <div class="ll-panel">
            <div class="ll-field">
              <label class="ll-label" for="calcDrinkSelect">${txt.t('selectDrink')}</label>
              <select id="calcDrinkSelect" class="ll-select">
                ${drinks.map(d => `
                  <option value="${d.id}" data-abv="${d.abv}" data-cal="${d.caloriesPer100ml}">
                    ${d.name[lang]} (${d.abv}% ABV)
                  </option>
                `).join('')}
              </select>
            </div>

            <div class="ll-field">
              <label class="ll-label" for="calcVolumeInput">${txt.t('amountMl')}</label>
              <input type="number" id="calcVolumeInput" class="ll-input" value="100" min="10" max="2000" step="10" />
              <div class="ll-quick-ml">
                <button type="button" class="ll-pill preset-ml" data-ml="45">45 ml (Shot)</button>
                <button type="button" class="ll-pill preset-ml" data-ml="150">150 ml (Glass)</button>
                <button type="button" class="ll-pill preset-ml" data-ml="500">500 ml (Bottle)</button>
                <button type="button" class="ll-pill preset-ml" data-ml="750">750 ml (Full)</button>
              </div>
            </div>

            <div class="ll-field-row">
              <div class="ll-field">
                <label class="ll-label" for="calcWeightInput">${txt.t('bodyWeight')}</label>
                <input type="number" id="calcWeightInput" class="ll-input" value="70" min="35" max="200" />
              </div>

              <div class="ll-field">
                <label class="ll-label" for="calcGenderSelect">${txt.t('gender')}</label>
                <select id="calcGenderSelect" class="ll-select">
                  <option value="0.68">${txt.t('male')}</option>
                  <option value="0.55">${txt.t('female')}</option>
                </select>
              </div>
            </div>
          </div>

          <div class="ll-panel ll-panel--accent">
            <div class="ll-stats-grid">
              <div class="ll-stat-box">
                <span class="ll-stat-box__label">${txt.t('pureAlcohol')}</span>
                <strong class="ll-stat-box__val" id="resAlcohol">0 g</strong>
              </div>
              <div class="ll-stat-box">
                <span class="ll-stat-box__label">${txt.t('totalCalories')}</span>
                <strong class="ll-stat-box__val" id="resCalories">0 kcal</strong>
              </div>
              <div class="ll-stat-box">
                <span class="ll-stat-box__label">${txt.t('estimatedBac')}</span>
                <strong class="ll-stat-box__val" id="resBac">0.000%</strong>
              </div>
              <div class="ll-stat-box">
                <span class="ll-stat-box__label">${txt.t('soberTime')}</span>
                <strong class="ll-stat-box__val" id="resTime">0.0 ${txt.t('hours')}</strong>
              </div>
            </div>

            <div class="ll-notice">
              ${txt.t('responsibleNote')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
