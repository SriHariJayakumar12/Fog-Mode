export type ConnectionStatus = 'ON_TIME' | 'DELAY' | 'LIKELY_MISSED';
export type TripStatus = 'CREATED' | 'RUNNING' | 'COMPLETED';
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
  city?: string;
  platforms: string[];
}

/** Normalized form of the train objects returned by GET /api/trains. */
export interface JourneyOption {
  journeyId: string;
  trainNumber: string;
  trainName: string;
  fromStation: string;
  toStation: string;
  fromStationName: string;
  toStationName: string;
  direct: boolean;
  departure: string; // ISO-8601 instant derived from the timetable's IST HH:mm value
  arrival: string;
  departureTime: string;
  arrivalTime: string;
  travelDate: string;
  durationMinutes: number;
  departurePlatform: string;
  arrivalPlatform: string;
}

/** A train plus the matching platform transfer returned by the backend. */
export interface ConnectionOption {
  journeyId: string;
  trainNumber: string;
  trainName: string;
  fromStation: string;
  toStation: string;
  fromStationName: string;
  toStationName: string;
  departurePlatform: string;
  arrivalPlatform: string;
  departure: string;
  arrival: string;
  durationMinutes: number;
  walkMinMinutes: number;
  walkMaxMinutes: number;
  connectionGapMinutes: number;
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
  userName?: string;
  userPhone?: string;
}

export interface CreateTripRequest {
  userName: string;
  userPhone: string;
  journey1: JourneyOption;
  journey2?: ConnectionOption;
}
