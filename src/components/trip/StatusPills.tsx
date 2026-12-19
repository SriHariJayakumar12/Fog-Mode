import React from 'react';
import { ConnectionStatus } from '../../types/trip';

interface StatusPillsProps {
  connectionStatus?: ConnectionStatus | null;
}

const PILLS: { key: ConnectionStatus; label: string; activeBg: string; activeColor: string }[] = [
  { key: 'ON_TIME', label: 'ON TIME', activeBg: 'var(--success)', activeColor: '#FFFFFF' },
  { key: 'DELAY', label: 'DELAY', activeBg: 'var(--warning)', activeColor: '#FFFFFF' },
  { key: 'LIKELY_MISSED', label: 'LIKELY MISSED', activeBg: 'var(--high-risk)', activeColor: '#FFFFFF' },
];

export const StatusPills: React.FC<StatusPillsProps> = ({ connectionStatus }) => {
  if (!connectionStatus) return null;

  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
      {PILLS.map((p) => {
        const isActive = p.key === connectionStatus;
        return (
          <span
            key={p.key}
            className="badge"
            style={{
              background: isActive ? p.activeBg : 'transparent',
              color: isActive ? p.activeColor : 'var(--text-secondary)',
              border: isActive ? `1px solid ${p.activeBg}` : '1px solid var(--border)',
              fontWeight: 700,
            }}
          >
            {p.label}
          </span>
        );
      })}
    </div>
  );
};
