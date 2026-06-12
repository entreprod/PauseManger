import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { FaArrowLeft, FaStar, FaClock, FaMotorcycle, FaPlus, FaMapMarkerAlt } from 'react-icons/fa';
import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import SmartImage from '../components/SmartImage';
import { tagClass } from '../components/RestaurantCard';
import { useRestaurants } from '../context/RestaurantsContext';
import 'leaflet/dist/leaflet.css';

const Restaurant = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { cart, addToCart, getTotalQuantity, getTotal } = useCart();
  const { showToast } = useToast();
  const { restaurants, loading } = useRestaurants();
  const [showDetails, setShowDetails] = useState(false);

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
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      emoji: restaurant.emoji,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
    });
    showToast(`${item.name} ajouté au panier`, restaurant.emoji);
  };

  return (
    <div className="container resto-reveal">
      <button className="back-btn" onClick={() => navigate('/')}>
        <FaArrowLeft /> Retour aux restaurants
      </button>

      <section className="resto-hero">
        <SmartImage
          src={restaurant.image}
          alt={restaurant.name}
          emoji={restaurant.emoji}
          wrapperClass="resto-hero-media"
          imgClass="resto-hero-img"
        />
        <div className="resto-hero-info">
          <h1 className="resto-name">{restaurant.name}</h1>
          <div className="resto-meta">
            <span className="meta-pill"><FaStar className="star" size={12} /> {restaurant.rating} <span style={{ opacity: 0.6 }}>({restaurant.reviews})</span></span>
            <span className="meta-pill"><FaClock size={12} /> {restaurant.deliveryTime}</span>
            <span className="meta-pill"><FaMotorcycle size={13} /> {restaurant.deliveryFee === 0 ? 'Gratuit' : `${restaurant.deliveryFee.toFixed(2)}€`}</span>
          </div>
          <p className="resto-desc">{restaurant.description}</p>
          <div className="spec-row">
            {restaurant.specialties.map((s) => <span key={s} className="tag pop">{s}</span>)}
          </div>
          <button className="detail-toggle" onClick={() => setShowDetails((s) => !s)}>
            <FaMapMarkerAlt /> {showDetails ? "Masquer l'adresse & la carte" : "Voir l'adresse & la carte"}
          </button>

          {showDetails && (
            <div className="resto-details">
              <div>
                <h4>📍 Adresse</h4>
                <p className="resto-desc" style={{ marginBottom: '1rem' }}>{restaurant.address}</p>
                <h4>🕐 Horaires</h4>
                <ul className="hours-list">
                  {restaurant.hours.map((h, i) => <li key={i}>{h}</li>)}
                </ul>
              </div>
              <div className="map-box">
                <MapContainer center={restaurant.mapCoordinates} zoom={13} className="leaflet-map">
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="&copy; OpenStreetMap" />
                  <Marker position={restaurant.mapCoordinates} />
                </MapContainer>
              </div>
            </div>
          )}
        </div>
      </section>

      <div className="menu-layout">
        <div>
          <h2 className="section-head" style={{ display: 'block' }}>Notre menu 🍴</h2>
          <div className="menu-list">
            {restaurant.menu.map((item) => (
              <article key={item.id} className="menu-card fade-up">
                <SmartImage
                  src={item.image}
                  alt={item.name}
                  emoji={restaurant.emoji}
                  wrapperClass="menu-media"
                  imgClass="menu-img"
                />
                <div className="menu-info">
                  <div className="rcard-row">
                    <h3 className="menu-name">{item.name}</h3>
                  </div>
                  {item.tag && <span className={tagClass(item.tag)} style={{ alignSelf: 'flex-start' }}>{item.tag}</span>}
                  <p className="menu-desc">{item.description}</p>
                  <div className="menu-bottom">
                    <span className="menu-price">{item.price.toFixed(2)}€</span>
                    <button className="menu-add" onClick={() => handleAdd(item)}>
                      <FaPlus size={11} /> Ajouter
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <aside className="summary">
          <h3>🛒 Mon panier</h3>
          {cart.length === 0 ? (
            <div className="summary-empty">
              <span className="big">🛒</span>
              Ton panier est vide.<br />Ajoute un plat délicieux !
            </div>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.uid} className="summary-line">
                  <span className="ql">{item.quantity}× {item.name}</span>
                  <span>{(item.price * item.quantity).toFixed(2)}€</span>
                </div>
              ))}
              <div className="summary-total">
                <span>Total ({getTotalQuantity()})</span>
                <span>{getTotal().toFixed(2)}€</span>
              </div>
              <button className="go-cart-btn" onClick={() => navigate('/cart')}>
                Voir le panier
              </button>
            </>
          )}
        </aside>
      </div>
    </div>
  );
};

export default Restaurant;
