export class DrinkService {
  constructor() {
    this.drinks = null;
    this.guides = null;
  }

  async getDrinks() {
    if (!this.drinks) {
      const res = await fetch('./data/drinks.json');
      this.drinks = await res.json();
    }
    return this.drinks;
  }

  async getGuides() {
    if (!this.guides) {
      const res = await fetch('./data/guides.json');
      this.guides = await res.json();
    }
    return this.guides;
  }
}
