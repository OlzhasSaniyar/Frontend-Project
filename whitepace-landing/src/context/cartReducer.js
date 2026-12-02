export const MAX_QUANTITY = 99;

export const cartActions = {
  ADD: 'ADD',
  REMOVE: 'REMOVE',
  SET_QUANTITY: 'SET_QUANTITY',
  CLEAR: 'CLEAR',
};

const limitFor = (item) => Math.min(MAX_QUANTITY, item.stock ?? MAX_QUANTITY);

const clamp = (quantity, item) => Math.max(1, Math.min(quantity, limitFor(item)));

export function toCartProduct(product) {
  return { id: product.id, title: product.title, price: product.price, imageUrl: product.imageUrl, stock: product.stock };
}

export function cartReducer(items, action) {
  switch (action.type) {
    case cartActions.ADD: {
      const { product, quantity = 1 } = action;
      const existing = items.find((i) => i.id === product.id);
      if (!existing) return [...items, { ...toCartProduct(product), quantity: clamp(quantity, product) }];
      return items.map((i) => (i.id === product.id ? { ...i, ...toCartProduct(product), quantity: clamp(i.quantity + quantity, product) } : i));
    }
    case cartActions.REMOVE:
      return items.filter((i) => i.id !== action.id);
    case cartActions.SET_QUANTITY:
      return items.map((i) => (i.id === action.id ? { ...i, quantity: clamp(action.quantity, i) } : i));
    case cartActions.CLEAR:
      return [];
    default:
      return items;
  }
}

export const cartTotals = (items) =>
  items.reduce((acc, i) => ({ count: acc.count + i.quantity, total: acc.total + i.price * i.quantity }), { count: 0, total: 0 });
