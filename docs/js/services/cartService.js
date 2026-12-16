export class CartService {
  constructor() {
    this.storageKey = 'liquorland_cart';
    this.ordersKey = 'liquorland_orders';
  }

  getCart() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey) || '[]');
    } catch {
      return [];
    }
  }

  saveCart(items) {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }

  addItem(drink, qty = 1) {
    const cart = this.getCart();
    const existing = cart.find(i => i.id === drink.id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({
        id: drink.id,
        name: drink.name,
        priceMnt: drink.priceMnt,
        image: drink.image,
        qty
      });
    }
    this.saveCart(cart);
    return cart;
  }

  updateQty(id, qty) {
    let cart = this.getCart();
    if (qty <= 0) {
      cart = cart.filter(i => i.id !== id);
    } else {
      const item = cart.find(i => i.id === id);
      if (item) item.qty = qty;
    }
    this.saveCart(cart);
    return cart;
  }

  removeItem(id) {
    const cart = this.getCart().filter(i => i.id !== id);
    this.saveCart(cart);
    return cart;
  }

  clear() {
    this.saveCart([]);
  }

  getCount() {
    return this.getCart().reduce((s, i) => s + i.qty, 0);
  }

  getSubtotal() {
    return this.getCart().reduce((s, i) => s + i.priceMnt * i.qty, 0);
  }

  getOrders() {
    try {
      return JSON.parse(localStorage.getItem(this.ordersKey) || '[]');
    } catch {
      return [];
    }
  }

  addOrder(order) {
    const orders = this.getOrders();
    orders.unshift(order);
    localStorage.setItem(this.ordersKey, JSON.stringify(orders.slice(0, 50)));
  }
}
