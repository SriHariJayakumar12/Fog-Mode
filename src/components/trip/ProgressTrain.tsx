import React from 'react';
import { Train } from 'lucide-react';
import { Trip } from '../../types/trip';

interface ProgressTrainProps {
  trip: Trip;
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const ProgressTrain: React.FC<ProgressTrainProps> = ({ trip }) => {
  const start = new Date(trip.scheduledDeparture).getTime();
  const totalMs = (trip.durationMinutes + trip.totalDelayMinutes) * 60000;
  const elapsed = Date.now() - start;
  const rawPct = totalMs > 0 ? Math.round((elapsed / totalMs) * 100) : 60;
  const pct = trip.status === 'COMPLETED' ? 100 : Math.max(10, Math.min(95, isNaN(rawPct) ? 60 : rawPct));

  return (
    <div className="card">
      <div className="card-header" style={{ marginBottom: '0.65rem' }}>
        <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
          {trip.fromStation} → {trip.toStation}
          {trip.connectionToStation ? ` → ${trip.connectionToStation}` : ''}
        </div>
        <span className={`badge ${trip.status === 'RUNNING' ? 'badge-sim' : 'badge-safe'}`}>
          Status: {trip.status}
        </span>
      </div>

      <div style={{ position: 'relative', padding: '1rem 0 0.5rem' }}>
        <div
          style={{
            height: '8px',
            background: 'var(--bg-subtle)',
            borderRadius: '999px',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${pct}%`,
              height: '100%',
              background: 'var(--accent-primary)',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            top: '0.2rem',
            left: `calc(${pct}% - 12px)`,
            background: 'var(--bg-surface)',
            border: '2px solid var(--accent-primary)',
            borderRadius: '50%',
            padding: '3px',
            display: 'flex',
          }}
        >
          <Train size={14} color="var(--accent-primary)" />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }} className="text-muted">
        <span>{pct}%</span>
        <span>
          arrives {fmtTime(trip.scheduledArrival)} (+{trip.totalDelayMinutes} min delay)
        </span>
      </div>
    </div>
  );
};
