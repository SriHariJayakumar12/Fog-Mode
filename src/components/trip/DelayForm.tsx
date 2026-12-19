import React, { useState } from 'react';
import { DelayReason } from '../../types/trip';

interface DelayFormProps {
  onReportDelay: (reason: DelayReason, minutes: number) => void;
  loading?: boolean;
}

const REASONS: DelayReason[] = [
  'SIGNAL',
  'TRACK_WORK',
  'CROSSING',
  'TECHNICAL',
  'WEATHER',
  'OTHER',
];

export const DelayForm: React.FC<DelayFormProps> = ({
  onReportDelay,
  loading = false,
}) => {
  const [reason, setReason] = useState<DelayReason>('SIGNAL');
  const [minutes, setMinutes] = useState<number>(5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (minutes <= 0) return;
    onReportDelay(reason, minutes);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3 className="card-title" style={{ marginBottom: '0.65rem' }}>Report a Delay</h3>
      <div style={{ display: 'flex', gap: '0.65rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <select
          className="form-input"
          value={reason}
          onChange={(e) => setReason(e.target.value as DelayReason)}
        >
          {REASONS.map((r) => (
            <option key={r} value={r}>
              {r.replace('_', ' ')}
            </option>
          ))}
        </select>

        <input
          type="number"
          min={1}
          max={180}
          className="form-input"
          value={minutes}
          onChange={(e) => setMinutes(Number(e.target.value))}
          style={{ width: '90px' }}
        />
        <span className="text-muted">min</span>

        <button type="submit" className="btn btn-primary btn-sm" disabled={loading}>
          {loading ? 'Reporting...' : 'Submit Delay'}
        </button>
      </div>
    </form>
  );
};
