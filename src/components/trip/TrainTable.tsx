import React from 'react';
import { JourneyOption } from '../../types/trip';

interface TrainTableProps {
  trains: JourneyOption[];
  selectedId: string;
  onSelect: (train: JourneyOption) => void;
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const TrainTable: React.FC<TrainTableProps> = ({
  trains,
  selectedId,
  onSelect,
}) => {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>Select</th>
            <th>Train</th>
            <th>Departs</th>
            <th>Takes</th>
            <th>Arrives</th>
            <th>Arrival platform</th>
          </tr>
        </thead>
        <tbody>
          {trains.map((t) => {
            const isSelected = t.journeyId === selectedId;
            return (
              <tr
                key={t.journeyId}
                onClick={() => onSelect(t)}
                style={{
                  cursor: 'pointer',
                  background: isSelected ? 'var(--accent-soft)' : 'transparent',
                }}
              >
                <td>
                  <input
                    type="radio"
                    name="journey1-train"
                    checked={isSelected}
                    onChange={() => onSelect(t)}
                  />
                </td>
                <td>
                  <strong>{t.trainName}</strong>
                  {t.direct && (
                    <span className="badge badge-safe" style={{ marginLeft: '0.5rem' }}>
                      Direct
                    </span>
                  )}
                </td>
                <td>{fmtTime(t.departure)}</td>
                <td className="text-muted">{t.durationMinutes} min</td>
                <td><strong>{fmtTime(t.arrival)}</strong></td>
                <td>Platform {t.arrivalPlatform}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
