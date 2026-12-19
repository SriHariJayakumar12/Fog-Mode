export type ConnectionStatus = 'ON_TIME' | 'DELAY' | 'LIKELY_MISSED';
export type TripStatus = 'RUNNING' | 'COMPLETED';
export type PendingPromptType = 'DEPARTURE_CHECK' | 'MIDWAY_CHECK' | 'ARRIVAL_CHECK' | null;
export type DelayReason =
  | 'SIGNAL'
  | 'TRACK_WORK'
  | 'CROSSING'
  | 'TECHNICAL'
  | 'WEATHER'
  | 'OTHER';

export interface Station {
  id: string;
  name: string;
  platforms: string[];
}

export interface JourneyOption {
  journeyId: string;
  trainName: string;
  fromStation: string;
  toStation: string;
  direct: boolean;
  departure: string; // ISO-8601 UTC
  arrival: string;   // ISO-8601 UTC
  durationMinutes: number;
  arrivalPlatform: string;
}

export interface ConnectionOption {
  journeyId: string;
  trainName: string;
  departurePlatform: string;
  departure: string; // ISO-8601 UTC
  arrival: string;   // ISO-8601 UTC
  durationMinutes: number;
  walkMinMinutes: number;
  walkMaxMinutes: number;
  spareMinutes: number;
  connectionStatus: ConnectionStatus;
  selectable: boolean;
}

export interface Trip {
  tripId: string;
  status: TripStatus;
  fromStation: string;
  toStation: string;
  trainName: string;
  scheduledDeparture: string;
  scheduledArrival: string;
  durationMinutes: number;
  connectionStation: string | null;
  connectionTrainName: string | null;
  connectionToStation: string | null;
  connectionDeparture: string | null;
  fromPlatform: string | null;
  toPlatform: string | null;
  walkMinMinutes: number | null;
  walkMaxMinutes: number | null;
  totalDelayMinutes: number;
  spareMinutes: number | null;
  lastUpdateAt: string;
  connectionStatus: ConnectionStatus | null;
  pendingPrompt: PendingPromptType;
}

export interface CreateTripRequest {
  journey1Id: string;
  journey2Id?: string;
}
