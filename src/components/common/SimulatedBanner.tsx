import React from 'react';
import { Info } from 'lucide-react';

interface SimulatedBannerProps {
  label?: string;
}

export const SimulatedBanner: React.FC<SimulatedBannerProps> = ({
  label = 'DEMO MODE – SIMULATED TRAIN DATA',
}) => {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        padding: '0.3rem 0.65rem',
        borderRadius: '6px',
        background: 'var(--warning-soft)',
        border: '1px solid #FDE68A',
        color: '#92400E',
        fontSize: '0.75rem',
        fontWeight: 600,
      }}
    >
      <Info size={14} />
      <span>{label}</span>
    </div>
  );
};
