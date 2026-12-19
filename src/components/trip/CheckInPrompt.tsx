import React from 'react';
import { PendingPromptType } from '../../types/trip';

interface CheckInPromptProps {
  prompt: PendingPromptType;
  onYes: () => void;
  onDelayed: () => void;
  loading?: boolean;
}

export const CheckInPrompt: React.FC<CheckInPromptProps> = ({
  prompt,
  onYes,
  onDelayed,
  loading = false,
}) => {
  if (!prompt) return null;

  return (
    <div className="card" style={{ borderLeft: '4px solid var(--warning)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <div className="text-muted" style={{ fontSize: '0.72rem', fontWeight: 700 }}>
            CHECK-IN ({prompt})
          </div>
          <strong style={{ fontSize: '0.95rem' }}>Is your train on time?</strong>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={loading}
            onClick={onYes}
          >
            Yes
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={loading}
            onClick={onDelayed}
          >
            Delayed
          </button>
        </div>
      </div>
    </div>
  );
};
