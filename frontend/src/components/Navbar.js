import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiMoon, FiSun, FiHeart, FiUser, FiLogOut, FiClipboard } from 'react-icons/fi';
import { CartContext } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Navbar = () => {
  const { getTotalQuantity } = useContext(CartContext);
  const { theme, setTheme } = useTheme();
  const { favorites } = useFavorites();
  const { user, openLogin, logout } = useAuth();
  const { showToast } = useToast();
  const [userOpen, setUserOpen] = useState(false);
  const userRef = useRef(null);
  const count = getTotalQuantity();
  const favCount = favorites.length;
  const isDark = theme === 'sombre';

  const firstName = user ? user.name.split(' ')[0] : '';
  const initials = user
    ? user.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '';

  useEffect(() => {
    const onClick = (e) => {
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const toggleDark = () => setTheme(isDark ? 'corail' : 'sombre');

  const handleLogout = () => {
    logout();
    setUserOpen(false);
    showToast('Déconnecté', '👋');
  };

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand" aria-label="PauseManger — accueil">
          <svg className="brand-mark" viewBox="0 0 50 52" width="24" height="25" aria-hidden="true" focusable="false">
            <defs>
              <linearGradient id="pm-mark" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ff9d7e" />
                <stop offset="1" stopColor="#d63a1e" />
              </linearGradient>
            </defs>
            <rect x="3" y="2" width="16" height="48" rx="8" fill="url(#pm-mark)" />
            <rect x="31" y="2" width="16" height="48" rx="8" fill="url(#pm-mark)" />
          </svg>
          Pause<span>Manger</span>
        </Link>

        <div className="nav-actions">
          <button
            className="icon-btn"
            onClick={toggleDark}
            aria-label={isDark ? 'Mode clair' : 'Mode sombre'}
            title={isDark ? 'Mode clair' : 'Mode sombre'}
          >
            {isDark ? <FiSun strokeWidth={1.75} /> : <FiMoon strokeWidth={1.75} />}
          </button>

          <Link to="/favoris" className="icon-btn" aria-label="Mes favoris" title="Mes favoris">
            <FiHeart strokeWidth={1.75} />
            {favCount > 0 && <span className="cart-badge">{favCount}</span>}
          </Link>

          <Link to="/cart" className="icon-btn" aria-label="Panier">
            <FiShoppingBag strokeWidth={1.75} />
            {count > 0 && <span className="cart-badge">{count}</span>}
          </Link>

          {user ? (
            <div className="user-switcher" ref={userRef}>
              <button className="user-btn" onClick={() => setUserOpen((o) => !o)} aria-label="Mon compte" title="Mon compte">
                <span className="user-avatar">{initials}</span>
                <span className="user-name">{firstName}</span>
              </button>
              {userOpen && (
                <div className="user-menu">
                  <div className="user-menu-head">
                    <span className="user-avatar lg">{initials}</span>
                    <div>
                      <div className="um-name">{user.name}</div>
                      <div className="um-email">{user.email}</div>
                    </div>
                  </div>
                  <Link to="/commandes" className="user-menu-item" onClick={() => setUserOpen(false)}>
                    <FiClipboard /> Mes commandes
                  </Link>
                  <button className="user-menu-item danger" onClick={handleLogout}>
                    <FiLogOut /> Déconnexion
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button className="icon-btn login-icon" onClick={openLogin} aria-label="Se connecter" title="Se connecter">
              <FiUser strokeWidth={1.75} />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
