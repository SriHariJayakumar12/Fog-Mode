import React from 'react';

export const SplashScreen: React.FC = () => {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#0F2942',
        color: '#FFFFFF',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '1.5rem',
        textAlign: 'center',
      }}
    >
      <img
        src="/icon.svg"
        alt="Fog Mode Logo"
        style={{ width: '76px', height: '76px', marginBottom: '1rem' }}
      />
      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, letterSpacing: '0.06em' }}>
        FOG MODE
      </h1>
      <p style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.72)', marginTop: '0.35rem' }}>
        Initializing railway connection monitor...
      </p>
      <div
        style={{
          width: '180px',
          height: '4px',
          background: 'rgba(255,255,255,0.16)',
          borderRadius: '999px',
          overflow: 'hidden',
          marginTop: '1.25rem',
        }}
      >
        <div
          style={{
            width: '65%',
            height: '100%',
            background: '#38BDF8',
            borderRadius: '999px',
          }}
        />
      </div>
    </div>
  );
};
