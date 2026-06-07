import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrdersContext';
import SmartImage from '../components/SmartImage';
import Payment from '../components/Payment';

const FREE_DELIVERY_FROM = 25;
const DELIVERY_FEE = 2.5;

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotal, getTotalQuantity, clearCart } = useCart();
  const { showToast } = useToast();
  const { user, openLogin } = useAuth();
  const { addOrder } = useOrders();
  const navigate = useNavigate();
  const [showPayment, setShowPayment] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [orderNo] = useState(() => Math.floor(100000 + Math.random() * 900000));

  const subtotal = getTotal();
  const deliveryFee = subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  const total = subtotal + deliveryFee;

  // Commander exige d'être connecté (favoris + commande sont liés au compte).
  const handleCheckout = () => {
    if (!user) {
      showToast('Connecte-toi pour commander', '🔒');
      openLogin();
      return;
    }
    setShowPayment(true);
  };

  const handleSuccess = (address) => {
    addOrder({
      id: `PM-${orderNo}`,
      userEmail: user.email,
      items: cart.map((i) => ({
        uid: i.uid,
        name: i.name,
        price: i.price,
        emoji: i.emoji,
        restaurantName: i.restaurantName,
        image: i.image,
        quantity: i.quantity,
      })),
      subtotal,
      deliveryFee,
      total,
      address,
      status: 'En préparation',
      createdAt: new Date().toISOString(),
    });
    clearCart();
    setShowPayment(false);
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="confirm-overlay">
        <div className="confirm-card">
          <div className="confirm-emoji">🎉</div>
          <h2>Commande confirmée !</h2>
          <p>Merci pour ta commande <b>#PM-{orderNo}</b>.<br />Ton repas arrive bientôt 🛵💨</p>
          <div className="confirm-actions">
            <button onClick={() => navigate('/commandes')}>Voir mes commandes</button>
            <button className="ghost" onClick={() => navigate('/')}>Retour à l'accueil</button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="container empty-cart fade-up">
        <span className="big">🛒</span>
        <h1>Ton panier est vide</h1>
        <p>Ajoute de bons plats pour commencer ta commande.</p>
        <Link to="/" className="empty-cta">Découvrir les restaurants</Link>
      </div>
    );
  }

  return (
    <div className="container fade-up">
      <h1 className="page-title">Ton panier 🛒</h1>
      <div className="cart-grid">
        <div className="cart-list">
          {cart.map((item) => (
            <article key={item.uid} className="citem">
              <SmartImage src={item.image} alt={item.name} emoji={item.emoji}
                wrapperClass="citem-media" imgClass="citem-img" />
              <div className="citem-info">
                <span className="citem-name">{item.name}</span>
                <span className="citem-resto">{item.emoji} {item.restaurantName}</span>
                <span className="citem-price">{item.price.toFixed(2)}€</span>
                <div className="citem-controls">
                  <div className="stepper">
                    <button className="stepper-btn" onClick={() => updateQuantity(item.uid, item.quantity - 1)} aria-label="Moins"><FaMinus size={10} /></button>
                    <span className="q">{item.quantity}</span>
                    <button className="stepper-btn" onClick={() => updateQuantity(item.uid, item.quantity + 1)} aria-label="Plus"><FaPlus size={10} /></button>
                  </div>
                  <button className="remove" onClick={() => { removeFromCart(item.uid); showToast(`${item.name} retiré`, '🗑️'); }}>
                    <FaTrash size={11} /> Supprimer
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="order-summary">
          <h2>Résumé</h2>
          <div className="os-line"><span>Sous-total ({getTotalQuantity()} article{getTotalQuantity() > 1 ? 's' : ''})</span><span>{subtotal.toFixed(2)}€</span></div>
          <div className="os-line">
            <span>Livraison</span>
            <span>{deliveryFee === 0 ? 'Gratuite 🎉' : `${deliveryFee.toFixed(2)}€`}</span>
          </div>
          {deliveryFee > 0 && (
            <div className="os-line" style={{ fontSize: '0.82rem' }}>
              <span>Plus que {(FREE_DELIVERY_FROM - subtotal).toFixed(2)}€ pour la livraison gratuite</span>
            </div>
          )}
          <div className="os-total"><span>Total</span><span>{total.toFixed(2)}€</span></div>
          {!showPayment ? (
            <button className="checkout-btn" onClick={handleCheckout}>Commander • {total.toFixed(2)}€</button>
          ) : (
            <Payment total={total} onSuccess={handleSuccess} />
          )}
        </aside>
      </div>
    </div>
  );
};

export default Cart;
