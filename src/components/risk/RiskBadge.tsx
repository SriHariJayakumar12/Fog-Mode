import React from 'react';
import { RiskLevel } from '../../types/journey';

interface RiskBadgeProps {
  risk: RiskLevel;
}

export const RiskBadge: React.FC<RiskBadgeProps> = ({ risk }) => {
  const cls =
    risk === 'SAFE'
      ? 'badge badge-safe'
      : risk === 'CAUTION'
      ? 'badge badge-caution'
      : risk === 'HIGH RISK'
      ? 'badge badge-high-risk'
      : 'badge badge-missed';

  return <span className={cls}>{risk}</span>;
};
