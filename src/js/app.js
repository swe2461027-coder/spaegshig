import { TxtService } from './services/txtService.js';
import { DrinkService } from './services/drinkService.js';
import { CartService } from './services/cartService.js';
import { AgeService } from './services/ageService.js';
import { renderAgeGate } from './components/ageGate.js';
import { Router } from './router.js';
import { renderPageLayout } from './layouts/pageLayout.js';
import { renderOverviewPage } from './pages/overviewPage.js';
import { renderCatalogPage } from './pages/catalogPage.js';
import { renderCalculationPage } from './pages/calculationPage.js';
import { renderGuidesPage } from './pages/guidesPage.js';
import { renderContactPage } from './pages/contactPage.js';
import { renderCartPage } from './pages/cartPage.js';
import { renderCheckoutPage } from './pages/checkoutPage.js';
import { renderOrdersPage } from './pages/ordersPage.js';
import { renderNotFoundPage } from './pages/notFoundPage.js';

class LiquorlandApp {
  constructor() {
    this.txt = new TxtService();
    this.drinkService = new DrinkService();
    this.cartService = new CartService();
    this.ageService = new AgeService();
    this.theme = localStorage.getItem('liquorland_theme') || 'dark';
    this.drinks = [];
    this.guides = [];
    this.catalogState = { category: 'all', search: '' };
    this.deliveryFee = parseInt(sessionStorage.getItem('liquorland_delivery_fee') || '0', 10) || 0;
    this.checkoutOrderId = null;
    this.currentPage = 'overview';
    this.currentPath = '/';
    this._searchTimer = null;
  }

  async init() {
    this.applyTheme(this.theme);
    await this.txt.init();
    this.drinks = await this.drinkService.getDrinks();
    this.guides = await this.drinkService.getGuides();

    this.router = new Router((pageName, path) => {
      this.currentPage = pageName;
      this.currentPath = path;
      // new checkout visit → fresh order id
      if (pageName === 'checkout') {
        if (!this.checkoutOrderId) {
          this.checkoutOrderId = 'LL' + Date.now().toString().slice(-8);
        }
      } else {
        this.checkoutOrderId = null;
      }
      this.render();
    });

    this.router.handleRoute();
  }

  applyTheme(theme) {
    this.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('liquorland_theme', theme);
  }

  setDeliveryFee(fee) {
    this.deliveryFee = fee;
    sessionStorage.setItem('liquorland_delivery_fee', String(fee));
  }

  render() {
    const lang = this.txt.getLang();
    const cart = this.cartService.getCart();
    const cartCount = this.cartService.getCount();
    const visibleDrinks = this.ageService.filterDrinks(this.drinks);
    const softOnly = this.ageService.isSoftOnly() && !this.ageService.isVerified21();
    let contentHtml = '';

    // Soft-mode banner + unlock button
    let softBanner = '';
    if (softOnly) {
      softBanner = `<div class="ll-soft-banner"><span>${this.txt.t('softModeBanner')}</span>
        <button type="button" class="ll-btn ll-btn--outline" id="unlockAlcoholBtn">${this.txt.t('unlockAlcohol')}</button></div>`;
    }

    switch (this.currentPage) {
      case 'overview':
        contentHtml = softBanner + renderOverviewPage({ drinks: visibleDrinks, lang, txt: this.txt });
        break;
      case 'catalog':
        contentHtml = softBanner + renderCatalogPage({
          drinks: visibleDrinks,
          lang,
          txt: this.txt,
          selectedCategory: this.catalogState.category,
          searchQuery: this.catalogState.search
        });
        break;
      case 'calculator':
        contentHtml = softBanner + renderCalculationPage({ drinks: visibleDrinks, lang, txt: this.txt });
        break;
      case 'guides':
        contentHtml = softBanner + renderGuidesPage({
          guides: this.ageService.filterGuides(this.guides),
          lang,
          txt: this.txt
        });
        break;
      case 'contact':
        contentHtml = renderContactPage({ txt: this.txt });
        break;
      case 'cart':
        contentHtml = renderCartPage({
          cart,
          lang,
          txt: this.txt,
          deliveryFee: this.deliveryFee
        });
        break;
      case 'checkout':
        // Guard: empty cart → cart page message via checkout empty state
        contentHtml = renderCheckoutPage({
          cart,
          lang,
          txt: this.txt,
          deliveryFee: this.deliveryFee,
          orderId: this.checkoutOrderId || ('LL' + Date.now().toString().slice(-8))
        });
        break;
      case 'orders':
        contentHtml = renderOrdersPage({
          orders: this.cartService.getOrders(),
          lang,
          txt: this.txt,
          cartCount
        });
        break;
      default:
        contentHtml = renderNotFoundPage({ txt: this.txt });
    }

    const root = document.getElementById('app');
    root.innerHTML = renderPageLayout({
      txt: this.txt,
      currentLang: lang,
      theme: this.theme,
      currentPath: this.currentPath,
      contentHtml,
      cartCount
    });

    
    if (!this.ageService.hasDecided()) {
      root.insertAdjacentHTML('beforeend', renderAgeGate(this.txt));
    }

    this.bindEvents();
  }

  updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    const count = this.cartService.getCount();
    if (!badge) return;
    if (count > 0) {
      badge.hidden = false;
      badge.textContent = String(count);
    } else {
      badge.hidden = true;
      badge.textContent = '0';
    }
  }

  bindEvents() {

    // Age gate — registration number
    const ageConfirm = document.getElementById('ageConfirmBtn');
    if (ageConfirm) {
      ageConfirm.addEventListener('click', () => {
        const raw = document.getElementById('ageRegister')?.value || '';
        const res = this.ageService.verifyByRegister(raw);
        const err = document.getElementById('ageGateError');
        if (!res.ok) {
          if (err) {
            err.hidden = false;
            err.textContent = res.reason === 'date'
              ? this.txt.t('ageGateDateError')
              : this.txt.t('ageGateFormatError');
          }
          return;
        }
        if (!res.verified21 && err) {
          err.hidden = false;
          err.textContent = this.txt.t('ageGateUnder') + ' (' + res.age + ')';
          setTimeout(() => this.render(), 900);
          return;
        }
        this.render();
      });
      document.getElementById('ageRegister')?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') ageConfirm.click();
      });
    }
    document.getElementById('ageSoftOnlyBtn')?.addEventListener('click', () => {
      this.ageService.setSoftOnly();
      this.render();
    });
    document.getElementById('unlockAlcoholBtn')?.addEventListener('click', () => {
      this.ageService.requestFullAccess();
      this.render();
    });

    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        this.applyTheme(this.theme === 'dark' ? 'light' : 'dark');
        this.render();
      });
    }

    document.querySelectorAll('.ll-lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.txt.setLang(btn.dataset.lang);
        this.render();
      });
    });

    const burger = document.getElementById('navBurger');
    const menu = document.getElementById('navMenu');
    if (burger && menu) {
      burger.addEventListener('click', () => menu.classList.toggle('is-open'));
    }

    // Force cart navigation (href + click)
    document.querySelectorAll('.ll-cart-link, a[href="#/cart"]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        this.router.navigate('/cart');
      });
    });
    document.querySelectorAll('a[href="#/checkout"]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (!this.cartService.getCount()) {
          this.router.navigate('/cart');
          return;
        }
        this.router.navigate('/checkout');
      });
    });

    // Category filters — only elements with data-cat
    document.querySelectorAll('[data-cat]').forEach(pill => {
      pill.addEventListener('click', () => {
        this.catalogState.category = pill.dataset.cat || 'all';
        this.catalogState.search = '';
        if (this.currentPage !== 'catalog') {
          this.router.navigate('/catalog');
        } else {
          this.render();
        }
      });
    });

    // Live search with debounce (IME-friendly for MN/KO)
    const searchInput = document.getElementById('catalogSearchInput');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const value = e.target.value;
        clearTimeout(this._searchTimer);
        this._searchTimer = setTimeout(() => {
          this.catalogState.search = value;
          this.render();
          const again = document.getElementById('catalogSearchInput');
          if (again) {
            again.focus();
            const len = again.value.length;
            try { again.setSelectionRange(len, len); } catch (_) {}
          }
        }, 180);
      });
    }

    // Calculator
    this.bindCalculator();

    // Add to cart
    document.querySelectorAll('.add-to-cart').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const id = btn.dataset.id;
        const drink = this.drinks.find(d => d.id === id);
        if (!drink) return;
        if (this.ageService.isAlcoholCategory(drink.category) && drink.abv > 0 && !this.ageService.isVerified21()) {
          alert(this.txt.t('ageRequired'));
          if (!this.ageService.hasDecided()) this.render();
          return;
        }
        this.cartService.addItem(drink);
        this.updateCartBadge();
        const prev = btn.textContent;
        btn.textContent = this.txt.t('addedToCart');
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = prev;
          btn.disabled = false;
        }, 1000);
      });
    });

    // Product details modal
    document.querySelectorAll('.open-drink-modal').forEach(btn => {
      btn.addEventListener('click', () => {
        const drink = this.drinks.find(d => d.id === btn.dataset.id);
        if (drink) this.openDrinkModal(drink);
      });
    });

    // Guide detail modal
    document.querySelectorAll('.open-guide-modal').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.guideId;
        const guide = this.guides.find(g => g.id === id);
        if (guide) this.openGuideModal(guide);
      });
    });

    // Cart qty / remove
    document.querySelectorAll('.cart-qty-plus').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const item = this.cartService.getCart().find(i => i.id === id);
        if (item) this.cartService.updateQty(id, item.qty + 1);
        this.render();
      });
    });
    document.querySelectorAll('.cart-qty-minus').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const item = this.cartService.getCart().find(i => i.id === id);
        if (item) this.cartService.updateQty(id, item.qty - 1);
        this.render();
      });
    });
    document.querySelectorAll('.cart-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        this.cartService.removeItem(btn.dataset.id);
        this.render();
      });
    });

    // Delivery fee on cart
    const delSelect = document.getElementById('cartDeliverySelect');
    if (delSelect) {
      delSelect.value = String(this.deliveryFee);
      delSelect.addEventListener('change', () => {
        this.setDeliveryFee(parseInt(delSelect.value, 10) || 0);
        this.render();
      });
    }

    // Confirm payment (demo)
    const payBtn = document.getElementById('confirmPayBtn');
    if (payBtn) {
      payBtn.addEventListener('click', () => {
        const orderId = payBtn.dataset.orderId;
        const total = parseInt(payBtn.dataset.total, 10);
        const fee = parseInt(payBtn.dataset.fee, 10) || 0;
        const cart = this.cartService.getCart();
        if (!cart.length) {
          this.router.navigate('/cart');
          return;
        }

        const order = {
          id: orderId,
          date: new Date().toLocaleString(),
          items: cart.map(i => ({
            id: i.id,
            name: i.name,
            priceMnt: i.priceMnt,
            qty: i.qty,
            image: i.image
          })),
          deliveryFee: fee,
          total,
          status: 'paid'
        };
        this.cartService.addOrder(order);
        this.cartService.clear();
        this.setDeliveryFee(0);
        this.checkoutOrderId = null;
        this.updateCartBadge();

        const success = document.getElementById('paySuccess');
        const idEl = document.getElementById('successOrderId');
        if (success) {
          success.hidden = false;
          if (idEl) idEl.textContent = orderId;
        }
        payBtn.disabled = true;
        payBtn.textContent = '✓ ' + this.txt.t('orderSuccess');
      });
    }

    // Modal close (button + backdrop)
    const modal = document.getElementById('llModal');
    if (modal) {
      modal.querySelector('.ll-modal__close')?.addEventListener('click', () => this.closeModal());
      document.getElementById('llModalBackdrop')?.addEventListener('click', () => this.closeModal());
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.closeModal();
      });
    }

    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const feedback = document.getElementById('contactFeedback');
        if (feedback) feedback.hidden = false;
        contactForm.reset();
      });
    }
  }

  bindCalculator() {
    const drinkSelect = document.getElementById('calcDrinkSelect');
    const volumeInput = document.getElementById('calcVolumeInput');
    const weightInput = document.getElementById('calcWeightInput');
    const genderSelect = document.getElementById('calcGenderSelect');
    if (!drinkSelect || !volumeInput) return;

    const run = () => {
      const opt = drinkSelect.selectedOptions[0];
      if (!opt) return;
      const abv = parseFloat(opt.dataset.abv) || 0;
      const calPer100 = parseFloat(opt.dataset.cal) || 0;
      const volume = Math.max(0, parseFloat(volumeInput.value) || 0);
      const weight = Math.max(30, parseFloat(weightInput?.value) || 70);
      const r = parseFloat(genderSelect?.value) || 0.68;

      // Этанолын нягт ≈ 0.789 g/ml → цэвэр спирт (г)
      const alcoholG = volume * (abv / 100) * 0.789;
      // Илчлэг: өгөгдлийн kcal/100ml (спирт ~7 ккал/г, ундааны бусад илчлэг)
      const caloriesFromData = (volume / 100) * calPer100;
      const caloriesFromAlcohol = alcoholG * 7;
      // Спирттэй ундаанд өгөгдөл байхгүй бол спиртийн илчлэгийг ашиглана
      const calories = calPer100 > 0 ? caloriesFromData : caloriesFromAlcohol;
      // Widmark: BAC% ≈ alcohol_g / (r × weight_kg × 10)
      const bac = weight > 0 ? alcoholG / (r * weight * 10) : 0;
      // Метаболизм ~0.015% BAC / цаг (дундаж)
      const hours = bac > 0 ? bac / 0.015 : 0;
      // Стандарт ундаа (1 SD ≈ 14 г спирт, US)
      const stdDrinks = alcoholG / 14;

      const elA = document.getElementById('resAlcohol');
      const elC = document.getElementById('resCalories');
      const elB = document.getElementById('resBac');
      const elT = document.getElementById('resTime');
      if (elA) elA.textContent = alcoholG.toFixed(1) + ' g' + (stdDrinks > 0.05 ? ' (~' + stdDrinks.toFixed(1) + ' SD)' : '');
      if (elC) elC.textContent = Math.round(calories) + ' kcal';
      if (elB) elB.textContent = bac.toFixed(3) + '%';
      if (elT) elT.textContent = hours.toFixed(1) + ' ' + this.txt.t('hours');
    };

    drinkSelect.addEventListener('change', run);
    volumeInput.addEventListener('input', run);
    weightInput?.addEventListener('input', run);
    genderSelect?.addEventListener('change', run);

    document.querySelectorAll('.preset-ml').forEach(btn => {
      btn.addEventListener('click', () => {
        volumeInput.value = btn.dataset.ml;
        run();
      });
    });

    run();
  }


  openGuideModal(guide) {
    const lang = this.txt.getLang();
    const modal = document.getElementById('llModal');
    const content = document.getElementById('llModalContent');
    if (!modal || !content) return;

    const raw = (guide.content && (guide.content[lang] || guide.content.mn)) || '';
    const body = raw
      .split(/\n+/)
      .map(p => p.trim())
      .filter(Boolean)
      .map(p => `<p>${p}</p>`)
      .join('');

    content.innerHTML = `
      <div class="ll-modal-guide">
        <img src="${guide.image}" alt="${guide.title[lang]}" />
        <h2 style="margin-top:1rem">${guide.title[lang]}</h2>
        <p class="ll-muted" style="margin:0.5rem 0 1rem">${guide.summary[lang]}</p>
        <div class="ll-guide-body">${body}</div>
      </div>
    `;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
  }

  openDrinkModal(drink) {
    const lang = this.txt.getLang();
    const modal = document.getElementById('llModal');
    const content = document.getElementById('llModalContent');
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="ll-modal-drink">
        <img src="${drink.image}" alt="${drink.name[lang]}" />
        <h2>${drink.name[lang]}</h2>
        <p class="ll-muted">${drink.abv}% ABV · ${drink.volume} ml · ${drink.origin}</p>
        <p style="margin:1rem 0">${drink.description[lang]}</p>
        <p><strong>${this.txt.t('tastingLabel')}:</strong> ${drink.tastingNotes[lang]}</p>
        <p class="ll-card__price" style="margin:1rem 0">${new Intl.NumberFormat('en-US').format(drink.priceMnt)} ₮</p>
        <button type="button" class="ll-btn ll-btn--primary add-to-cart-modal" data-id="${drink.id}">
          ${this.txt.t('addToCart')}
        </button>
      </div>
    `;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');

    content.querySelector('.add-to-cart-modal')?.addEventListener('click', () => {
      this.cartService.addItem(drink);
      this.closeModal();
      this.updateCartBadge();
    });
  }

  closeModal() {
    const modal = document.getElementById('llModal');
    if (modal) {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    }
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new LiquorlandApp();
  app.init();
});
