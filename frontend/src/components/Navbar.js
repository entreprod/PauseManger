import React, { useContext, useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiDroplet, FiMoon, FiSun, FiCheck, FiHeart, FiUser, FiLogOut, FiClipboard } from 'react-icons/fi';
import { CartContext } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { useFavorites } from '../context/FavoritesContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const Navbar = () => {
  const { getTotalQuantity } = useContext(CartContext);
  const { theme, setTheme, themes } = useTheme();
  const { favorites } = useFavorites();
  const { user, openLogin, logout } = useAuth();
  const { showToast } = useToast();
  const [open, setOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const ref = useRef(null);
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
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
      if (userRef.current && !userRef.current.contains(e.target)) setUserOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const toggleDark = () => {
    if (isDark) {
      setTheme(localStorage.getItem('pausemanger-prev-theme') || 'mandarine');
    } else {
      localStorage.setItem('pausemanger-prev-theme', theme);
      setTheme('sombre');
    }
  };

  const handleLogout = () => {
    logout();
    setUserOpen(false);
    showToast('Déconnecté', '👋');
  };

  return (
    <nav className="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand">
          Pause<span>Manger</span>
        </Link>

        <div className="nav-actions">
          <div className="theme-switcher" ref={ref}>
            <button
              className="icon-btn"
              onClick={() => setOpen((o) => !o)}
              aria-label="Changer le style"
              title="Changer le style"
            >
              <FiDroplet strokeWidth={1.75} />
            </button>
            {open && (
              <div className="theme-menu">
                <div className="theme-menu-title">Teste une couleur ✨</div>
                {themes.map((t) => (
                  <button
                    key={t.id}
                    className={`theme-option ${theme === t.id ? 'active' : ''}`}
                    onClick={() => { setTheme(t.id); setOpen(false); }}
                  >
                    <span className="swatch" style={{ background: t.color }} />
                    <span style={{ flex: 1 }}>{t.emoji} {t.label}</span>
                    {theme === t.id && <FiCheck size={14} />}
                  </button>
                ))}
              </div>
            )}
          </div>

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
            <button className="login-pill" onClick={openLogin}>
              <FiUser /> <span>Se connecter</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
