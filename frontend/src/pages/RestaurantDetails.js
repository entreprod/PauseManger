import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { FaArrowLeft, FaPlus } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import SmartImage from '../components/SmartImage';
import { tagClass } from '../components/RestaurantCard';
import { useRestaurants } from '../context/RestaurantsContext';

// Vue "carte / menu" dédiée — données servies par l'API (/api/restaurants).
const RestaurantDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const { restaurants, loading } = useRestaurants();
  const restaurant = restaurants.find((r) => r.id === parseInt(id, 10));

  if (loading) {
    return (
      <div className="container empty-state">
        <span className="big">🍽️</span>
        <p>Chargement…</p>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="container empty-state">
        <span className="big">😕</span>
        <p>Restaurant introuvable.</p>
        <Link to="/" className="empty-cta">Retour à l'accueil</Link>
      </div>
    );
  }

  const handleAdd = (item) => {
    addToCart({
      uid: `${restaurant.id}-${item.id}`,
      id: item.id, name: item.name, price: item.price, image: item.image,
      emoji: restaurant.emoji, restaurantId: restaurant.id, restaurantName: restaurant.name,
    });
    showToast(`${item.name} ajouté au panier`, restaurant.emoji);
  };

  return (
    <div className="container">
      <button className="back-btn" onClick={() => navigate(`/restaurant/${restaurant.id}`)}>
        <FaArrowLeft /> Retour au restaurant
      </button>
      <h1 className="page-title">{restaurant.emoji} La carte de {restaurant.name}</h1>
      <div className="menu-list">
        {restaurant.menu.map((item) => (
          <article key={item.id} className="menu-card fade-up">
            <SmartImage src={item.image} alt={item.name} emoji={restaurant.emoji}
              wrapperClass="menu-media" imgClass="menu-img" />
            <div className="menu-info">
              <h3 className="menu-name">{item.name}</h3>
              {item.tag && <span className={tagClass(item.tag)} style={{ alignSelf: 'flex-start' }}>{item.tag}</span>}
              <p className="menu-desc">{item.description}</p>
              <div className="menu-bottom">
                <span className="menu-price">{item.price.toFixed(2)}€</span>
                <button className="menu-add" onClick={() => handleAdd(item)}><FaPlus size={11} /> Ajouter</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default RestaurantDetails;
