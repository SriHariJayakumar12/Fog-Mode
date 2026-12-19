import React from 'react';
import { ConnectionOption } from '../../types/trip';
import { StatusPills } from './StatusPills';

interface ConnectionCardProps {
  connection: ConnectionOption;
  selected?: boolean;
  onSelect?: (conn: ConnectionOption) => void;
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const ConnectionCard: React.FC<ConnectionCardProps> = ({
  connection,
  selected = false,
  onSelect,
}) => {
  const isMissed = connection.connectionStatus === 'LIKELY_MISSED';

  return (
    <div
      className="card"
      onClick={() => {
        if (connection.selectable && onSelect) onSelect(connection);
      }}
      style={{
        opacity: connection.selectable ? 1 : 0.55,
        cursor: connection.selectable && onSelect ? 'pointer' : 'not-allowed',
        borderColor: selected ? 'var(--accent-primary)' : 'var(--border)',
        borderWidth: selected ? '2px' : '1px',
      }}
    >
      <div className="card-header" style={{ marginBottom: '0.5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {onSelect && (
            <input
              type="radio"
              name="journey2-conn"
              checked={selected}
              disabled={!connection.selectable}
              onChange={() => onSelect(connection)}
            />
          )}
          <div>
            <strong style={{ fontSize: '0.95rem' }}>{connection.trainName}</strong>
            <div className="text-muted" style={{ fontSize: '0.8rem' }}>
              Leaves: <strong>{fmtTime(connection.departure)}</strong> • Plat {connection.departurePlatform}
            </div>
          </div>
        </div>
        <StatusPills connectionStatus={connection.connectionStatus} />
      </div>

      <div style={{ fontSize: '0.84rem' }} className="text-muted">
        Walk: <strong>{connection.walkMinMinutes}–{connection.walkMaxMinutes} min</strong> • Spare:{' '}
        <strong>{connection.spareMinutes} min</strong>
        {isMissed && !connection.selectable && (
          <span style={{ color: 'var(--high-risk)', marginLeft: '0.5rem', fontWeight: 600 }}>
            (Not selectable — likely missed)
          </span>
        )}
      </div>
    </div>
  );
};
