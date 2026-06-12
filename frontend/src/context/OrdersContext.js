import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';
import safeStorage from '../utils/safeStorage';

const OrdersContext = createContext();
const keyFor = (email) => `pausemanger-orders:${email}`;

export const OrdersProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [seedOrders, setSeedOrders] = useState([]);   // commandes d'exemple (API)
  const [localOrders, setLocalOrders] = useState([]); // commandes créées en session (client)
  const [loading, setLoading] = useState(false);

  // Au login : charge les commandes locales (localStorage) + les exemples (API, filtrées par le JWT).
  useEffect(() => {
    if (!user || !token) {
      setSeedOrders([]);
      setLocalOrders([]);
      return;
    }

    try {
      const saved = safeStorage.get(keyFor(user.email));
      setLocalOrders(saved ? JSON.parse(saved) : []);
    } catch {
      setLocalOrders([]);
    }

    let cancelled = false;
    setLoading(true);
    fetch('/api/orders', { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => { if (!cancelled) setSeedOrders(Array.isArray(data) ? data : []); })
      .catch(() => { if (!cancelled) setSeedOrders([]); })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, [user, token]);

  const addOrder = useCallback((order) => {
    if (!user) return;
    setLocalOrders((prev) => {
      const next = [order, ...prev];
      safeStorage.set(keyFor(user.email), JSON.stringify(next));
      return next;
    });
  }, [user]);

  // Fusion : commandes locales (récentes) + exemples, triées par date décroissante.
  const orders = [...localOrders, ...seedOrders].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

  return (
    <OrdersContext.Provider value={{ orders, addOrder, loading }}>
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => useContext(OrdersContext);
