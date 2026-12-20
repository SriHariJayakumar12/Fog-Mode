import React from 'react';
import { ConnectionOption } from '../../types/trip';
import { StatusPills } from './StatusPills';

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const ConnectionCard: React.FC<{ connection: ConnectionOption; selected?: boolean; onSelect?: (conn: ConnectionOption) => void }> = ({ connection, selected = false, onSelect }) => (
  <div className="card" onClick={() => { if (connection.selectable && onSelect) onSelect(connection); }} style={{ opacity: connection.selectable ? 1 : 0.6, cursor: connection.selectable && onSelect ? 'pointer' : 'not-allowed', borderColor: selected ? 'var(--accent-primary)' : 'var(--border)', borderWidth: selected ? '2px' : '1px' }}>
    <div className="card-header" style={{ marginBottom: '0.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
        {onSelect && <input type="radio" name="journey2-conn" checked={selected} disabled={!connection.selectable} onChange={() => onSelect(connection)} />}
        <div>
          <strong style={{ fontSize: '0.95rem' }}>{connection.trainName}</strong>
          <div className="text-muted" style={{ fontSize: '0.8rem' }}>{connection.trainNumber} · {connection.fromStationName} → {connection.toStationName}</div>
          <div className="text-muted" style={{ fontSize: '0.8rem' }}>Departs {fmtTime(connection.departure)} · Platform {connection.departurePlatform}</div>
        </div>
      </div>
      <StatusPills connectionStatus={connection.connectionStatus} />
    </div>
    <div className="text-muted" style={{ fontSize: '0.84rem' }}>
      Connection window: <strong>{connection.connectionGapMinutes} min</strong> · Transfer walk: <strong>{connection.walkMinMinutes}–{connection.walkMaxMinutes} min</strong> · Buffer after maximum walk: <strong>{connection.spareMinutes} min</strong>
      {!connection.selectable && <span style={{ color: 'var(--high-risk)', marginLeft: '0.5rem', fontWeight: 600 }}>Not selectable — departure is too close for the minimum transfer time.</span>}
    </div>
  </div>
);
