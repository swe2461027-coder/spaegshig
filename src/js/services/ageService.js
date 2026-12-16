/** Регистр: 2 кирилл үсэг + 8 орон. sessionStorage — таб/сесс бүрд дахин шалгана. */
const LAT_TO_CYR = {
  a:'А',b:'Б',c:'С',d:'Д',e:'Е',f:'Ф',g:'Г',h:'Х',i:'И',j:'Й',k:'К',l:'Л',m:'М',
  n:'Н',o:'О',p:'П',q:'Қ',r:'Р',s:'С',t:'Т',u:'У',v:'В',w:'В',x:'Х',y:'Ү',z:'З',
  A:'А',B:'Б',C:'С',D:'Д',E:'Е',F:'Ф',G:'Г',H:'Х',I:'И',J:'Й',K:'К',L:'Л',M:'М',
  N:'Н',O:'О',P:'П',Q:'Қ',R:'Р',S:'С',T:'Т',U:'У',V:'В',W:'В',X:'Х',Y:'Ү',Z:'З',
  'ө':'Ө','ү':'Ү','ё':'Ё','Ө':'Ө','Ү':'Ү','Ё':'Ё'
};

export class AgeService {
  constructor() {
    this.key = 'liquorland_age';
  }

  getState() {
    try { return JSON.parse(sessionStorage.getItem(this.key) || 'null'); }
    catch { return null; }
  }

  hasDecided() { return this.getState() !== null; }
  isVerified21() { const s = this.getState(); return !!(s && s.verified21); }
  isSoftOnly() { const s = this.getState(); return !!(s && s.softOnly); }

  normalizeRegister(raw) {
    if (!raw) return '';
    let s = String(raw).trim().replace(/\s+/g, '');
    let out = '';
    for (const ch of s) {
      if (/[0-9]/.test(ch)) { out += ch; continue; }
      if (/[А-Яа-яӨөҮүЁё]/.test(ch)) { out += ch.toUpperCase(); continue; }
      if (LAT_TO_CYR[ch]) { out += LAT_TO_CYR[ch]; continue; }
    }
    return out;
  }

  _yearFromYy(yy) {
    const nowY = new Date().getFullYear();
    if (yy <= (nowY % 100)) return 2000 + yy;
    return 1900 + yy;
  }

  _ageFromBirth(fullYear, mm, dd) {
    const today = new Date();
    let age = today.getFullYear() - fullYear;
    if (mm != null && dd != null) {
      const m = today.getMonth() - (mm - 1);
      if (m < 0 || (m === 0 && today.getDate() < dd)) age--;
    }
    return age;
  }

  verifyByRegister(raw) {
    const norm = this.normalizeRegister(raw);
    if (!/^[А-ЯӨҮЁ]{2}\d{8}$/.test(norm)) {
      return { ok: false, reason: 'format' };
    }
    const digits = norm.slice(2);
    const yy = parseInt(digits.slice(0, 2), 10);
    const mm = parseInt(digits.slice(2, 4), 10);
    const dd = parseInt(digits.slice(4, 6), 10);
    const fullYear = this._yearFromYy(yy);

    let age;
    const dateOk = mm >= 1 && mm <= 12 && dd >= 1 && dd <= 31;
    if (dateOk) {
      const birth = new Date(fullYear, mm - 1, dd);
      if (birth.getFullYear() === fullYear && birth.getMonth() === mm - 1 && birth.getDate() === dd) {
        age = this._ageFromBirth(fullYear, mm, dd);
      } else {
        age = this._ageFromBirth(fullYear, null, null);
      }
    } else {
      age = this._ageFromBirth(fullYear, null, null);
    }

    if (age < 0 || age > 120) return { ok: false, reason: 'date' };

    const verified21 = age >= 21;
    const state = { verified21, softOnly: !verified21, register: norm, age, at: Date.now() };
    sessionStorage.setItem(this.key, JSON.stringify(state));
    return { ok: true, verified21, age, register: norm };
  }

  setSoftOnly() {
    sessionStorage.setItem(this.key, JSON.stringify({ verified21: false, softOnly: true, at: Date.now() }));
  }

  requestFullAccess() {
    sessionStorage.removeItem(this.key);
  }

  isAlcoholCategory(cat) {
    return ['whisky', 'cognac', 'wine', 'champagne', 'soju', 'vodka', 'sets'].includes(cat);
  }

  isAlcoholGuide(guide) {
    const id = (guide && guide.id) || '';
    return /whisky|wine|cocktail|highball|spirit|soju|cognac/i.test(id);
  }

  filterDrinks(drinks) {
    if (this.isVerified21()) return drinks;
    if (this.isSoftOnly()) {
      return drinks.filter(d => !this.isAlcoholCategory(d.category) || d.abv === 0);
    }
    return drinks;
  }

  filterGuides(guides) {
    if (this.isVerified21()) return guides;
    if (this.isSoftOnly()) return guides.filter(g => !this.isAlcoholGuide(g));
    return guides;
  }
}