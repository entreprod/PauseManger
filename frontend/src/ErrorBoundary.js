import React, { Component } from 'react';
import safeStorage from './utils/safeStorage';

// Styles en ligne : garantis même si la feuille de styles n'a pas chargé.
const S = {
  wrap: {
    minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center',
    justifyContent: 'center', textAlign: 'center', padding: '2rem 1.2rem',
    fontFamily: "'Fredoka', system-ui, sans-serif", background: '#fff6f3', color: '#2a211c',
  },
  emoji: { fontSize: '3rem', marginBottom: '0.6rem' },
  title: { fontSize: '1.5rem', margin: '0 0 0.4rem', fontWeight: 700 },
  sub: { color: '#8a7d75', margin: '0 0 1.4rem', maxWidth: 340, lineHeight: 1.5 },
  actions: { display: 'flex', gap: '0.7rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '1.4rem' },
  btn: {
    padding: '0.7rem 1.4rem', borderRadius: '999px', border: 'none', background: '#ff5436',
    color: '#fff', fontWeight: 700, fontSize: '1rem', cursor: 'pointer',
  },
  ghost: {
    padding: '0.7rem 1.4rem', borderRadius: '999px', border: '2px solid #ff5436',
    background: 'transparent', color: '#ff5436', fontWeight: 700, fontSize: '1rem', cursor: 'pointer',
  },
  details: {
    width: '100%', maxWidth: 520, background: '#fff', border: '1px solid #f0e2db',
    borderRadius: 12, padding: '0.9rem', textAlign: 'left',
  },
  pre: {
    margin: '0.4rem 0 0', whiteSpace: 'pre-wrap', wordBreak: 'break-word',
    fontFamily: 'ui-monospace, Menlo, monospace', fontSize: '0.72rem', color: '#b3261e',
    maxHeight: '40vh', overflow: 'auto',
  },
};

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null, info: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({ error, info: errorInfo });
  }

  handleReload = () => {
    window.location.reload();
  };

  // Repli ultime : purge les données locales potentiellement corrompues.
  handleReset = () => {
    safeStorage.keys()
      .filter((k) => k.startsWith('pausemanger-'))
      .forEach((k) => safeStorage.remove(k));
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      const { error, info } = this.state;
      const msg = error && (error.stack || error.message || String(error));
      const stack = info && info.componentStack;
      return (
        <div style={S.wrap}>
          <div style={S.emoji} aria-hidden="true">😕</div>
          <h1 style={S.title}>Oups, un problème est survenu</h1>
          <p style={S.sub}>Recharge la page pour continuer. Si le souci persiste, réinitialise l'application.</p>
          <div style={S.actions}>
            <button style={S.btn} onClick={this.handleReload}>Recharger la page</button>
            <button style={S.ghost} onClick={this.handleReset}>Réinitialiser l'app</button>
          </div>
          {/* Détails de débogage (temporaire) — pour identifier la cause exacte. */}
          <div style={S.details}>
            <strong style={{ fontSize: '0.8rem' }}>Détail technique</strong>
            <pre style={S.pre}>{msg || 'Erreur inconnue'}{stack ? `\n— Composant —${stack}` : ''}</pre>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
