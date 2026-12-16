export class TxtService {
  constructor() {
    this.data = null;
    this.lang = localStorage.getItem('liquorland_lang') || 'mn';
  }

  async init() {
    if (!this.data) {
      const res = await fetch('./data/txt.json');
      this.data = await res.json();
    }
    return this.data[this.lang];
  }

  setLang(lang) {
    if (['mn', 'en', 'ko'].includes(lang)) {
      this.lang = lang;
      localStorage.setItem('liquorland_lang', lang);
    }
  }

  getLang() {
    return this.lang;
  }

  t(key) {
    if (!this.data) return key;
    return this.data[this.lang]?.[key] || this.data['en']?.[key] || key;
  }
}
