import React, { createContext, useContext, useEffect, useState } from 'react';

// Source unique des données : l'API backend (/api/restaurants).
// En dev, le proxy CRA renvoie vers le serveur Express (localhost:5000).
// En prod (Vercel), c'est la fonction serverless api/restaurants.js qui répond.
const RestaurantsContext = createContext();

export const RestaurantsProvider = ({ children }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/restaurants')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (active) {
          setRestaurants(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  // Liste des cuisines dérivée des données (pour les filtres de l'accueil).
  const cuisines = [...new Set(restaurants.map((r) => r.cuisine))];

  return (
    <RestaurantsContext.Provider value={{ restaurants, cuisines, loading, error }}>
      {children}
    </RestaurantsContext.Provider>
  );
};

export const useRestaurants = () => useContext(RestaurantsContext);
