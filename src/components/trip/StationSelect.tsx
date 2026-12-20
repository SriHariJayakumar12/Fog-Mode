import React from 'react';
import { Station } from '../../types/trip';

interface StationSelectProps {
  label: string;
  stations: Station[];
  value: string;
  onChange: (id: string) => void;
  disabled?: boolean;
  excludeId?: string;
}

export const StationSelect: React.FC<StationSelectProps> = ({
  label,
  stations,
  value,
  onChange,
  disabled = false,
  excludeId,
}) => {
  return (
    <div className="form-group">
      <label className="form-label">{label}</label>
      <select
        className="form-input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        <option value="">Select station...</option>
        {stations.map((s) => (
          <option key={s.id} value={s.id} disabled={s.id === excludeId}>
            {s.name}{s.city ? ` · ${s.city}` : ''} ({s.id})
          </option>
        ))}
      </select>
    </div>
  );
};
