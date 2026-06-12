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
          // Toujours un tableau : si l'API renvoie une forme inattendue, on ne
          // laisse jamais .map() planter toute l'app.
          setRestaurants(Array.isArray(data) ? data : []);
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
  const cuisines = [...new Set((Array.isArray(restaurants) ? restaurants : []).map((r) => r.cuisine).filter(Boolean))];

  return (
    <RestaurantsContext.Provider value={{ restaurants, cuisines, loading, error }}>
      {children}
    </RestaurantsContext.Provider>
  );
};

export const useRestaurants = () => useContext(RestaurantsContext);
