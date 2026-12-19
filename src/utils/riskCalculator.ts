import { RiskLevel } from '../types/journey';
import { parseTimeToMinutes } from './timeUtils';

export function calculateConnectionMargin(
  connectingDeparture: string,
  firstTrainEstimatedArrival: string,
  transferDuration: number,
  safetyBuffer: number
): number {
  const td = parseTimeToMinutes(connectingDeparture);
  const ta = parseTimeToMinutes(firstTrainEstimatedArrival);
  return td - ta - transferDuration - safetyBuffer;
}

export function classifyRisk(margin: number): RiskLevel {
  if (margin > 15) return 'SAFE';
  if (margin >= 5) return 'CAUTION';
  if (margin >= 0) return 'HIGH RISK';
  return 'LIKELY MISSED';
}

export function getRiskDescription(risk: RiskLevel): string {
  switch (risk) {
    case 'SAFE':
      return 'More than 15 minutes of buffer remaining after transfer and safety margin.';
    case 'CAUTION':
      return 'Between 5 and 15 minutes of margin. Monitor closely for further delays.';
    case 'HIGH RISK':
      return '0 to 5 minutes of margin. Connection is tight; prepare for alternatives.';
    case 'LIKELY MISSED':
      return 'Negative margin. First train is expected to arrive too late for this connection.';
  }
}
