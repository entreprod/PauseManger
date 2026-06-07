import React, { useState, useEffect } from 'react';
import { FiX, FiLogIn } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const LoginModal = () => {
  const { loginOpen, closeLogin, login } = useAuth();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Réinitialise le formulaire à chaque ouverture/fermeture.
  useEffect(() => {
    if (!loginOpen) {
      setEmail('');
      setPassword('');
      setError('');
      setLoading(false);
    }
  }, [loginOpen]);

  // Fermeture sur Échap.
  useEffect(() => {
    if (!loginOpen) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') closeLogin(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [loginOpen, closeLogin]);

  if (!loginOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const res = await login(email, password);
    setLoading(false);
    if (res.ok) {
      showToast('Connecté 👋', '🎉');
      closeLogin();
    } else {
      setError(res.error);
    }
  };

  return (
    <div className="modal-overlay" onClick={closeLogin}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="modal-close" onClick={closeLogin} aria-label="Fermer"><FiX /></button>
        <h2 className="modal-title">Connexion</h2>
        <p className="modal-sub">Connecte-toi pour commander et retrouver tes favoris.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="field">
            <label htmlFor="login-email">E-mail</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ton@email.fr"
              autoFocus
              required
            />
          </div>
          <div className="field">
            <label htmlFor="login-password">Mot de passe</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
          {error && <div className="auth-error">{error}</div>}
          <button type="submit" className="auth-btn" disabled={loading}>
            {loading ? 'Connexion…' : <><FiLogIn /> Se connecter</>}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginModal;
