import {
  ConnectionOption,
  ConnectionStatus,
  CreateTripRequest,
  DelayReason,
  JourneyOption,
  PendingPromptType,
  Station,
  Trip,
} from './types/trip';

export const MOCK_MODE = true;
const API_BASE = import.meta.env.VITE_API_BASE_URL || '';
const ACTIVE_TRIP_KEY = 'fogmode_active_trip_v4';

const MOCK_STATIONS: Station[] = [
  { id: 'MAS', name: 'Chennai Central', platforms: ['1', '2'] },
  { id: 'SLM', name: 'Salem Junction', platforms: ['1', '2', '3', '4'] },
  { id: 'CBE', name: 'Coimbatore Junction', platforms: ['1', '2', '4'] },
];

const MOCK_JOURNEYS: JourneyOption[] = [
  {
    journeyId: 'J-MAS-SLM-1',
    trainName: 'Chennai-Salem Express',
    fromStation: 'MAS',
    toStation: 'SLM',
    direct: false,
    departure: '2026-12-19T04:40:00Z',
    arrival: '2026-12-19T04:45:00Z',
    durationMinutes: 5,
    arrivalPlatform: '1',
  },
  {
    journeyId: 'J-MAS-SLM-2',
    trainName: 'Salem Intercity',
    fromStation: 'MAS',
    toStation: 'SLM',
    direct: false,
    departure: '2026-12-19T04:50:00Z',
    arrival: '2026-12-19T04:56:00Z',
    durationMinutes: 6,
    arrivalPlatform: '2',
  },
];

const MOCK_CONNECTIONS: ConnectionOption[] = [
  {
    journeyId: 'J-SLM-CBE-1',
    trainName: 'Salem-CBE Passenger',
    departurePlatform: '4',
    departure: '2026-12-19T04:54:00Z',
    arrival: '2026-12-19T04:58:00Z',
    durationMinutes: 4,
    walkMinMinutes: 3,
    walkMaxMinutes: 5,
    spareMinutes: 9,
    connectionStatus: 'ON_TIME',
    selectable: true,
  },
  {
    journeyId: 'J-SLM-CBE-2',
    trainName: 'Kovai Express',
    departurePlatform: '2',
    departure: '2026-12-19T05:00:00Z',
    arrival: '2026-12-19T05:04:00Z',
    durationMinutes: 4,
    walkMinMinutes: 8,
    walkMaxMinutes: 12,
    spareMinutes: 15,
    connectionStatus: 'ON_TIME',
    selectable: true,
  },
  {
    journeyId: 'J-SLM-CBE-3',
    trainName: 'Fast Pass',
    departurePlatform: '3',
    departure: '2026-12-19T04:49:00Z',
    arrival: '2026-12-19T04:53:00Z',
    durationMinutes: 4,
    walkMinMinutes: 4,
    walkMaxMinutes: 6,
    spareMinutes: 4,
    connectionStatus: 'LIKELY_MISSED',
    selectable: false,
  },
];

function stationName(id: string): string {
  return MOCK_STATIONS.find((s) => s.id === id)?.name || id;
}

function computeMockBackendStatus(
  spare: number,
  walkMin: number,
  walkMax: number
): ConnectionStatus {
  if (spare >= walkMax) return 'ON_TIME';
  if (spare >= walkMin) return 'DELAY';
  return 'LIKELY_MISSED';
}

function loadMockTrip(): Trip | null {
  try {
    const raw = localStorage.getItem(ACTIVE_TRIP_KEY);
    return raw ? (JSON.parse(raw) as Trip) : null;
  } catch {
    return null;
  }
}

function saveMockTrip(trip: Trip): Trip {
  localStorage.setItem(ACTIVE_TRIP_KEY, JSON.stringify(trip));
  return trip;
}

export const api = {
  async getStations(): Promise<Station[]> {
    if (!MOCK_MODE) {
      const res = await fetch(`${API_BASE}/api/stations`);
      return res.json();
    }
    return MOCK_STATIONS;
  },

  async getJourneys(from: string, to: string): Promise<JourneyOption[]> {
    if (!MOCK_MODE) {
      const res = await fetch(`${API_BASE}/api/journeys?from=${from}&to=${to}`);
      return res.json();
    }
    return MOCK_JOURNEYS.map((j) => ({
      ...j,
      fromStation: from,
      toStation: to,
    }));
  },

  async getConnections(
    station: string,
    arrivalPlatform: string,
    arrivalTime: string,
    to: string
  ): Promise<ConnectionOption[]> {
    if (!MOCK_MODE) {
      const res = await fetch(
        `${API_BASE}/api/connections?station=${station}&arrivalPlatform=${arrivalPlatform}&arrivalTime=${encodeURIComponent(
          arrivalTime
        )}&to=${to}`
      );
      return res.json();
    }
    return [...MOCK_CONNECTIONS].sort(
      (a, b) => new Date(a.departure).getTime() - new Date(b.departure).getTime()
    );
  },

  async createTrip(payload: CreateTripRequest): Promise<Trip> {
    if (!MOCK_MODE) {
      const res = await fetch(`${API_BASE}/api/trips`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      return res.json();
    }

    const j1 =
      MOCK_JOURNEYS.find((j) => j.journeyId === payload.journey1Id) ||
      MOCK_JOURNEYS[0];
    const j2 = payload.journey2Id
      ? MOCK_CONNECTIONS.find((c) => c.journeyId === payload.journey2Id)
      : undefined;

    const trip: Trip = {
      tripId: `TRP-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'RUNNING',
      fromStation: stationName(j1.fromStation),
      toStation: stationName(j1.toStation),
      trainName: j1.trainName,
      scheduledDeparture: j1.departure,
      scheduledArrival: j1.arrival,
      durationMinutes: j1.durationMinutes,
      connectionStation: j2 ? stationName(j1.toStation) : null,
      connectionTrainName: j2 ? j2.trainName : null,
      connectionToStation: j2 ? 'Coimbatore Junction' : null,
      connectionDeparture: j2 ? j2.departure : null,
      fromPlatform: j2 ? j1.arrivalPlatform : null,
      toPlatform: j2 ? j2.departurePlatform : null,
      walkMinMinutes: j2 ? j2.walkMinMinutes : null,
      walkMaxMinutes: j2 ? j2.walkMaxMinutes : null,
      totalDelayMinutes: 0,
      spareMinutes: j2 ? j2.spareMinutes : null,
      lastUpdateAt: new Date().toISOString(),
      connectionStatus: j2 ? j2.connectionStatus : null,
      pendingPrompt: null,
    };

    return saveMockTrip(trip);
  },

  async getActiveTrip(): Promise<Trip | null> {
    return loadMockTrip();
  },

  async getTrip(id: string): Promise<Trip> {
    if (!MOCK_MODE) {
      const res = await fetch(`${API_BASE}/api/trips/${id}`);
      return res.json();
    }
    const trip = loadMockTrip();
    if (!trip || trip.tripId !== id) throw new Error('Trip not found');
    return trip;
  },

  async reportDelay(
    id: string,
    reason: DelayReason,
    minutes: number
  ): Promise<Trip> {
    if (!MOCK_MODE) {
      const res = await fetch(`${API_BASE}/api/trips/${id}/delay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason, minutes }),
      });
      return res.json();
    }
    const trip = loadMockTrip();
    if (!trip) throw new Error('Trip not found');

    const totalDelayMinutes = trip.totalDelayMinutes + minutes;
    let spareMinutes = trip.spareMinutes;
    let connectionStatus = trip.connectionStatus;

    if (
      trip.connectionStation &&
      trip.spareMinutes !== null &&
      trip.walkMinMinutes !== null &&
      trip.walkMaxMinutes !== null
    ) {
      spareMinutes = trip.spareMinutes - minutes;
      connectionStatus = computeMockBackendStatus(
        spareMinutes,
        trip.walkMinMinutes,
        trip.walkMaxMinutes
      );
    }

    const updated: Trip = {
      ...trip,
      totalDelayMinutes,
      spareMinutes,
      connectionStatus,
      pendingPrompt: totalDelayMinutes > 0 ? 'MIDWAY_CHECK' : trip.pendingPrompt,
      lastUpdateAt: new Date().toISOString(),
    };
    return saveMockTrip(updated);
  },

  async submitCheckIn(
    id: string,
    prompt: PendingPromptType,
    answer: string
  ): Promise<Trip> {
    if (!MOCK_MODE) {
      const res = await fetch(`${API_BASE}/api/trips/${id}/checkin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, answer }),
      });
      return res.json();
    }
    const trip = loadMockTrip();
    if (!trip) throw new Error('Trip not found');
    return saveMockTrip({
      ...trip,
      pendingPrompt: null,
      lastUpdateAt: new Date().toISOString(),
    });
  },

  async switchConnection(id: string, journeyId: string): Promise<Trip> {
    if (!MOCK_MODE) {
      const res = await fetch(`${API_BASE}/api/trips/${id}/switch`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ journeyId }),
      });
      return res.json();
    }
    const trip = loadMockTrip();
    if (!trip) throw new Error('Trip not found');
    const next = MOCK_CONNECTIONS.find((c) => c.journeyId === journeyId);
    if (!next) throw new Error('Connection not found');

    const spare = next.spareMinutes - trip.totalDelayMinutes;
    const status = computeMockBackendStatus(
      spare,
      next.walkMinMinutes,
      next.walkMaxMinutes
    );

    return saveMockTrip({
      ...trip,
      connectionTrainName: next.trainName,
      connectionDeparture: next.departure,
      toPlatform: next.departurePlatform,
      walkMinMinutes: next.walkMinMinutes,
      walkMaxMinutes: next.walkMaxMinutes,
      spareMinutes: spare,
      connectionStatus: status,
      lastUpdateAt: new Date().toISOString(),
    });
  },

  async confirmArrived(id: string): Promise<Trip> {
    if (!MOCK_MODE) {
      const res = await fetch(`${API_BASE}/api/trips/${id}/arrived`, {
        method: 'POST',
      });
      return res.json();
    }
    const trip = loadMockTrip();
    if (!trip) throw new Error('Trip not found');
    return saveMockTrip({
      ...trip,
      status: 'COMPLETED',
      pendingPrompt: null,
      lastUpdateAt: new Date().toISOString(),
    });
  },
};
