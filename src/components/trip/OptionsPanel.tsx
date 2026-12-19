import React from 'react';
import { ConnectionOption } from '../../types/trip';
import { StatusPills } from './StatusPills';

interface OptionsPanelProps {
  stationName: string;
  options: ConnectionOption[];
  onSwitch: (journeyId: string) => void;
  loading?: boolean;
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const OptionsPanel: React.FC<OptionsPanelProps> = ({
  stationName,
  options,
  onSwitch,
  loading = false,
}) => {
  if (options.length === 0) return null;

  return (
    <div className="card">
      <h3 className="card-title" style={{ marginBottom: '0.75rem' }}>
        OTHER OPTIONS FROM {stationName.toUpperCase()}
      </h3>
      <div style={{ overflowX: 'auto' }}>
        <table className="data-table">
          <thead>
            <tr>
              <th>Train</th>
              <th>Leaves</th>
              <th>From plat</th>
              <th>Walk</th>
              <th>Spare</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {options.map((opt) => (
              <tr key={opt.journeyId}>
                <td><strong>{opt.trainName}</strong></td>
                <td>{fmtTime(opt.departure)}</td>
                <td>Plat {opt.departurePlatform}</td>
                <td>{opt.walkMinMinutes}–{opt.walkMaxMinutes} min</td>
                <td>{opt.spareMinutes} min</td>
                <td><StatusPills connectionStatus={opt.connectionStatus} /></td>
                <td>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={!opt.selectable || loading}
                    onClick={() => onSwitch(opt.journeyId)}
                  >
                    Switch to this train
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
