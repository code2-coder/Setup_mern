import React, { useEffect, useState } from 'react';
import api from './services/api';

/**
 * Root React App Component
 * Displays "Hello World" and a simple status of the backend connectivity
 */
function App() {
  const [status, setStatus] = useState('connecting');

  useEffect(() => {
    api.get('/health')
      .then(() => setStatus('connected'))
      .catch(() => setStatus('disconnected'));
  }, []);

  const getStatusColor = () => {
    if (status === 'connected') return 'var(--color-success)';
    if (status === 'disconnected') return 'var(--color-error)';
    return 'var(--color-warning)';
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: 'var(--color-bg-base)',
      color: 'var(--color-text-title)',
      fontFamily: 'var(--font-heading)',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{
        fontSize: '4rem',
        fontWeight: 800,
        marginBottom: '16px',
        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        letterSpacing: '-0.03em'
      }}>
        Hello World
      </h1>
      
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '0.9rem',
        color: 'var(--color-text-muted)',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid var(--color-border)',
        padding: '8px 16px',
        borderRadius: '20px'
      }}>
        <span>API:</span>
        <span 
          className={`status-dot ${status === 'connected' ? 'online' : status === 'disconnected' ? 'offline' : 'warning'}`}
          style={{ width: '8px', height: '8px' }}
        ></span>
        <span style={{ fontWeight: 600, color: getStatusColor() }}>
          {status.toUpperCase()}
        </span>
      </div>
    </div>
  );
}

export default App;
