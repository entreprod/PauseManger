import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiChevronDown, FiClock, FiMapPin, FiRotateCcw } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrdersContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import SmartImage from '../components/SmartImage';

const statusClass = (s) => {
  const t = (s || '').toLowerCase();
  if (t.includes('livr')) return 'ostatus done';
  if (t.includes('route')) return 'ostatus route';
  return 'ostatus prep';
};

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit',
  });

const Orders = () => {
  const { user, openLogin } = useAuth();
  const { orders } = useOrders();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [openId, setOpenId] = useState(null);

  if (!user) {
    return (
      <div className="container empty-cart fade-up">
        <span className="big">🔒</span>
        <h1>Connecte-toi pour voir tes commandes</h1>
        <p>Ton historique de commandes est lié à ton compte.</p>
        <button className="empty-cta" onClick={openLogin}>Se connecter</button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="container empty-cart fade-up">
        <span className="big">🧾</span>
        <h1>Aucune commande pour l'instant</h1>
        <p>Tes commandes apparaîtront ici après ton premier achat.</p>
        <Link to="/" className="empty-cta">Découvrir les restaurants</Link>
      </div>
    );
  }

  const reorder = (order) => {
    order.items.forEach((it) => {
      for (let i = 0; i < it.quantity; i += 1) addToCart(it);
    });
    showToast('Articles rajoutés au panier', '🛒');
    navigate('/cart');
  };

  return (
    <div className="container fade-up">
      <h1 className="page-title">Mes commandes 🧾</h1>
      <div className="orders-list">
        {orders.map((o) => {
          const open = openId === o.id;
          const items = Array.isArray(o.items) ? o.items : [];
          const count = items.reduce((s, i) => s + (i.quantity || 0), 0);
          return (
            <article key={o.id} className="ocard">
              <button className="ocard-head" onClick={() => setOpenId(open ? null : o.id)}>
                <div className="ocard-main">
                  <span className="ocard-id">#{o.id}</span>
                  <span className="ocard-date"><FiClock size={12} /> {formatDate(o.createdAt)}</span>
                </div>
                <div className="ocard-right">
                  <span className={statusClass(o.status)}>{o.status}</span>
                  <span className="ocard-total">{Number(o.total || 0).toFixed(2)}€</span>
                  <FiChevronDown className={`ocard-chev ${open ? 'up' : ''}`} />
                </div>
              </button>
              <div className="ocard-summary">
                {count} article{count > 1 ? 's' : ''} · {items[0]?.restaurantName}
              </div>

              {open && (
                <div className="ocard-detail">
                  {items.map((it) => (
                    <div key={it.uid} className="oitem">
                      <SmartImage src={it.image} alt={it.name} emoji={it.emoji} wrapperClass="oitem-media" imgClass="oitem-img" />
                      <div className="oitem-info">
                        <span className="oitem-name">{it.name}</span>
                        <span className="oitem-resto">{it.emoji} {it.restaurantName}</span>
                      </div>
                      <span className="oitem-qty">×{it.quantity}</span>
                      <span className="oitem-price">{Number((it.price || 0) * (it.quantity || 0)).toFixed(2)}€</span>
                    </div>
                  ))}

                  {o.address && (
                    <div className="ocard-address"><FiMapPin size={13} /> {o.address}</div>
                  )}

                  <div className="ocard-lines">
                    <div className="oline"><span>Sous-total</span><span>{Number(o.subtotal || 0).toFixed(2)}€</span></div>
                    <div className="oline"><span>Livraison</span><span>{!o.deliveryFee ? 'Gratuite' : `${Number(o.deliveryFee).toFixed(2)}€`}</span></div>
                    <div className="oline total"><span>Total</span><span>{Number(o.total || 0).toFixed(2)}€</span></div>
                  </div>

                  <button className="reorder-btn" onClick={() => reorder(o)}>
                    <FiRotateCcw size={14} /> Commander à nouveau
                  </button>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;
