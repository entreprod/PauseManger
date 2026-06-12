import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaStar, FaHeart, FaClock, FaMotorcycle } from 'react-icons/fa';
import SmartImage from './SmartImage';
import { useFavorites } from '../context/FavoritesContext';

const priceLabel = (level) => '€'.repeat(level || 1);

export const tagClass = (tag) => {
  const t = (tag || '').toLowerCase();
  if (t.includes('végé') || t.includes('vege')) return 'tag veg';
  if (t.includes('épic') || t.includes('epic') || t.includes('piquant')) return 'tag spicy';
  if (t.includes('popul')) return 'tag pop';
  return 'tag';
};

const RestaurantCard = ({ restaurant, index = 0 }) => {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(restaurant.id);

  return (
    <article
      className="rcard reveal"
      style={{ '--i': 5 + Math.min(index, 14) }}
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
    >
      <div className="rcard-media">
        <SmartImage
          src={restaurant.image}
          alt={restaurant.name}
          emoji={restaurant.emoji}
          wrapperClass="media-inner"
          imgClass="rcard-img"
        />
        <span className="rcard-badge"><FaStar className="star" size={12} /> {restaurant.rating}</span>
      </div>

      <div className="rcard-body">
        <div className="rcard-row">
          <h3 className="rcard-title">{restaurant.name}</h3>
        </div>
        <span className="rcard-cuisine">{restaurant.emoji} {restaurant.cuisine}</span>
        <p className="rcard-desc">{restaurant.description}</p>
        <div className="rcard-meta">
          <span><FaClock size={11} /> {restaurant.deliveryTime}</span>
          <span className="dot" />
          <span><FaMotorcycle size={12} /> {!restaurant.deliveryFee ? 'Gratuit' : `${Number(restaurant.deliveryFee).toFixed(2)}€`}</span>
          <span className="dot" />
          <span>{priceLabel(restaurant.priceLevel)}</span>
          <button
            className={`fav-inline ${fav ? 'active' : ''}`}
            onClick={(e) => { e.stopPropagation(); toggleFavorite(restaurant.id); }}
            aria-label={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            title={fav ? 'Retirer des favoris' : 'Ajouter aux favoris'}
          >
            <FaHeart size={15} />
          </button>
        </div>
        <div className="tag-row">
          {(restaurant.tags || []).map((t) => (
            <span key={t} className={tagClass(t)}>{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
};

export default RestaurantCard;
