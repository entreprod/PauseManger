import React, { useState, useMemo } from 'react';
import { FaSearch } from 'react-icons/fa';
import RestaurantCard from '../components/RestaurantCard';
import { useFavorites } from '../context/FavoritesContext';
import { useRestaurants } from '../context/RestaurantsContext';
import { useAuth } from '../context/AuthContext';

const Home = ({ initialFavOnly = false }) => {
  const [query, setQuery] = useState('');
  const [cuisine, setCuisine] = useState('Toutes');
  const [favOnly] = useState(initialFavOnly);
  const { favorites } = useFavorites();
  const { restaurants, cuisines, loading, error } = useRestaurants();
  const { user, openLogin } = useAuth();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = Array.isArray(restaurants) ? restaurants : [];
    return list.filter((r) => {
      if (!r) return false;
      const matchQuery =
        !q ||
        (r.name || '').toLowerCase().includes(q) ||
        (r.cuisine || '').toLowerCase().includes(q) ||
        (r.specialties || []).some((s) => (s || '').toLowerCase().includes(q));
      const matchCuisine = cuisine === 'Toutes' || r.cuisine === cuisine;
      const matchFav = !favOnly || favorites.includes(r.id);
      return matchQuery && matchCuisine && matchFav;
    });
  }, [query, cuisine, favOnly, favorites, restaurants]);

  // Les favoris sont liés au compte : on invite à se connecter sur /favoris.
  if (favOnly && !user) {
    return (
      <div className="container empty-cart fade-up">
        <span className="big">🔒</span>
        <h1>Connecte-toi pour voir tes favoris</h1>
        <p>Tes favoris sont enregistrés sur ton compte.</p>
        <button className="empty-cta" onClick={openLogin}>Se connecter</button>
      </div>
    );
  }

  return (
    <div className={`container${loading ? '' : ' is-ready'}`}>
      <header className="hero">
        <h1 className="hero-title reveal" style={{ '--i': 0 }}>Faim de <em>bons plats</em> ?</h1>
        <p className="hero-sub reveal" style={{ '--i': 1 }}>
          <span style={{ whiteSpace: 'nowrap' }}>Commande tes plats préférés</span>{' '}
          <span style={{ whiteSpace: 'nowrap' }}>et fais-toi livrer en un éclair</span>
        </p>
        <div className="search-wrap reveal" style={{ '--i': 2 }}>
          <FaSearch className="search-icon" />
          <input
            className="search-input"
            type="text"
            placeholder="Cherche un plat, une cuisine…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </header>

      {loading ? null : error ? (
        <div className="empty-state">
          <span className="big">⚠️</span>
          <p>Impossible de charger les restaurants. Réessaie plus tard.</p>
        </div>
      ) : (
        <>
          <div className="filters reveal" style={{ '--i': 3 }}>
            <button className={`chip ${cuisine === 'Toutes' ? 'active' : ''}`} onClick={() => setCuisine('Toutes')}>
              🍽️ Toutes
            </button>
            {cuisines.map((c) => (
              <button key={c} className={`chip ${cuisine === c ? 'active' : ''}`} onClick={() => setCuisine(c)}>
                {c}
              </button>
            ))}
          </div>

          <div className="section-head reveal" style={{ '--i': 4 }}>
            <h2>{favOnly ? '❤️ Tes favoris' : cuisine === 'Toutes' ? 'Tous les restaurants' : cuisine}</h2>
            <span className="count">{filtered.length} resto{filtered.length > 1 ? 's' : ''}</span>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              {favOnly && favorites.length === 0 ? (
                <>
                  <span className="big">❤️</span>
                  <p>Tu n'as pas encore de favoris. Touche le cœur sur un restaurant pour l'ajouter !</p>
                </>
              ) : (
                <>
                  <span className="big">🔍</span>
                  <p>Aucun restaurant ne correspond. Essaie une autre recherche !</p>
                </>
              )}
            </div>
          ) : (
            <div className="restaurant-grid">
              {filtered.map((r, i) => (
                <RestaurantCard key={r.id} restaurant={r} index={i} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Home;
