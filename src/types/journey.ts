import { TrainSegment } from './train';

export type RiskLevel = 'SAFE' | 'CAUTION' | 'HIGH RISK' | 'LIKELY MISSED';
export type DataSourceType = 'SIMULATED' | 'LIVE';

export interface Journey {
  journeyId: string;
  passengerEmail: string;
  firstTrain: TrainSegment;
  connectingTrain: TrainSegment;
  transferStation: string;
  transferDuration: number; // minutes
  safetyBuffer: number;     // minutes
  delayMinutes: number;
  baseArrivalFirstTrain: string; // HH:mm
  connectionMargin: number;      // minutes
  riskStatus: RiskLevel;
  confidence: {
    source: DataSourceType;
    freshness: 'Fresh' | 'Stale';
    estimateAvailable: boolean;
    lastUpdatedAt: string;
  };
  status: 'ACTIVE' | 'COMPLETED';
}

export interface CreateJourneyPayload {
  firstTrainNumber: string;
  firstTrainName: string;
  sourceStation: string;
  transferStation: string;
  firstTrainDeparture: string;
  firstTrainEstimatedArrival: string;
  connectingTrainNumber: string;
  connectingTrainName: string;
  destinationStation: string;
  connectingTrainDeparture: string;
  transferDuration: number;
  safetyBuffer: number;
  passengerEmail: string;
}
