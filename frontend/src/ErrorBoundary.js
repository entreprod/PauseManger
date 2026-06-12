import React, { Component } from 'react';

// Styles en ligne : garantis même si la feuille de styles n'a pas chargé.
const S = {
  wrap: {
    minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', textAlign: 'center', padding: '2rem',
    fontFamily: "'Fredoka', system-ui, sans-serif", background: '#fff6f3', color: '#2a211c',
  },
  emoji: { fontSize: '3rem', marginBottom: '0.6rem' },
  title: { fontSize: '1.5rem', margin: '0 0 0.4rem', fontWeight: 700 },
  sub: { color: '#8a7d75', margin: '0 0 1.6rem', maxWidth: 320, lineHeight: 1.5 },
  actions: { display: 'flex', gap: '0.7rem', flexWrap: 'wrap', justifyContent: 'center' },
  btn: {
    padding: '0.7rem 1.4rem', borderRadius: '999px', border: 'none', background: '#ff5436',
    color: '#fff', fontWeight: 700, fontSize: '1rem', cursor: 'pointer',
  },
  ghost: {
    padding: '0.7rem 1.4rem', borderRadius: '999px', border: '2px solid #ff5436',
    background: 'transparent', color: '#ff5436', fontWeight: 700, fontSize: '1rem', cursor: 'pointer',
  },
};

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReload = () => {
    window.location.reload();
  };

  // Repli ultime : purge les données locales potentiellement corrompues
  // (panier/favoris/commandes/session/thème) puis revient à l'accueil.
  handleReset = () => {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith('pausemanger-'))
        .forEach((k) => localStorage.removeItem(k));
    } catch (e) {
      /* ignore */
    }
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={S.wrap}>
          <div style={S.emoji} aria-hidden="true">😕</div>
          <h1 style={S.title}>Oups, un problème est survenu</h1>
          <p style={S.sub}>Recharge la page pour continuer. Si le souci persiste, réinitialise l'application.</p>
          <div style={S.actions}>
            <button style={S.btn} onClick={this.handleReload}>Recharger la page</button>
            <button style={S.ghost} onClick={this.handleReset}>Réinitialiser l'app</button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
