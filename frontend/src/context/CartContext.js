import React, { createContext, useContext, useState, useEffect } from 'react';
import safeStorage from '../utils/safeStorage';

export const CartContext = createContext();

const STORAGE_KEY = 'pausemanger-cart';

export const CartProvider = ({ children }) => {
  // Panier persistant (survit au rafraîchissement)
  const [cart, setCart] = useState(() => {
    try {
      const saved = safeStorage.get(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    safeStorage.set(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  // product doit contenir un `uid` unique (ex: `${restaurantId}-${itemId}`)
  const addToCart = (product) => {
    const uid = product.uid;
    setCart((prev) => {
      const existing = prev.find((item) => item.uid === uid);
      if (existing) {
        return prev.map((item) =>
          item.uid === uid ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (uid) => setCart((prev) => prev.filter((item) => item.uid !== uid));

  const updateQuantity = (uid, newQuantity) => {
    if (newQuantity < 1) return removeFromCart(uid);
    setCart((prev) => prev.map((item) => (item.uid === uid ? { ...item, quantity: newQuantity } : item)));
  };

  const getTotal = () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const getTotalQuantity = () => cart.reduce((sum, item) => sum + item.quantity, 0);
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, updateQuantity, getTotal, getTotalQuantity, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart doit être utilisé à l'intérieur d'un CartProvider");
  return context;
};
