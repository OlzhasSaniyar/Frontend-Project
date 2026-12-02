import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import PropTypes from 'prop-types';
import { cartActions, cartReducer, cartTotals } from './cartReducer';
import { ordersApi } from '../services/api';
import { readJson } from '../utils/storage';

const CART_KEY = 'cart';

const CartContext = createContext(null);

const readCart = () => {
  const saved = readJson(CART_KEY, []);
  return Array.isArray(saved) ? saved.filter((i) => i && i.id && i.quantity > 0) : [];
};

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, undefined, readCart);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product, quantity = 1) => dispatch({ type: cartActions.ADD, product, quantity }), []);
  const removeItem = useCallback((id) => dispatch({ type: cartActions.REMOVE, id }), []);
  const setQuantity = useCallback((id, quantity) => dispatch({ type: cartActions.SET_QUANTITY, id, quantity }), []);
  const clearCart = useCallback(() => dispatch({ type: cartActions.CLEAR }), []);

  const checkout = useCallback(async () => {
    const order = await ordersApi.create(items.map((i) => ({ productId: i.id, quantity: i.quantity })));
    dispatch({ type: cartActions.CLEAR });
    return order;
  }, [items]);

  const value = useMemo(() => {
    const { count, total } = cartTotals(items);
    return {
      items,
      count,
      total,
      isInCart: (id) => items.some((i) => i.id === id),
      addItem,
      removeItem,
      setQuantity,
      clearCart,
      checkout,
    };
  }, [items, addItem, removeItem, setQuantity, clearCart, checkout]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

CartProvider.propTypes = { children: PropTypes.node };

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart нужно вызывать внутри CartProvider');
  return ctx;
}
