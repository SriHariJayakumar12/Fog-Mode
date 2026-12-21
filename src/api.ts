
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

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '');
const ACTIVE_TRIP_KEY = 'fogmode_active_trip_id_v5';
let stationCache: Station[] = [];

type BackendStation = { code: string; name: string; city?: string };
type BackendTrain = {
  trainNumber: string;
  trainName: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  departurePlatform: string;
  arrivalPlatform: string;
  days?: string[];
};
type BackendTransfer = {
  stationCode: string;
  fromPlatform: string;
  toPlatform: string;
  minWalkMinutes: number;
  maxWalkMinutes: number;
};
type BackendTrip = {
  tripId: string;
  userPhone?: string;
  userName?: string;
  fromStation: string;
  toStation: string;
  trainName: string;
  scheduledDeparture: string;
  scheduledArrival: string;
  startedAt?: string | null;
  durationMinutes: number;
  connectionStation?: string | null;
  connectionTrainName?: string | null;
  connectionToStation?: string | null;
  connectionDeparture?: string | null;
  fromPlatform?: string | null;
  toPlatform?: string | null;
  walkMinMinutes?: number;
  walkMaxMinutes?: number;
  totalDelayMinutes?: number;
  lastUpdateAt?: string;
  pendingPrompt?: PendingPromptType;
  spareMinutes?: number;
  riskState?: string;
  status?: string;
};

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...(options.headers || {}),
    },
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => '');
    throw new Error(detail || `Backend request failed (${response.status} ${response.statusText})`);
  }

  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

function stationLabel(code: string): string {
  return stationCache.find((station) => station.id === code)?.name || code;
}

function addDays(date: string, days: number): string {
  const value = new Date(`${date}T12:00:00+05:30`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

function weekdayCode(date: string): string {
  return ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'][
    new Date(`${date}T12:00:00+05:30`).getUTCDay()
  ];
}

function timetableInstant(date: string, time: string, notBefore?: string): string {
  const [hours, minutes] = time.split(':').map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) {
    throw new Error(`Invalid timetable time: ${time}`);
  }

  let day = date;
  let instant = new Date(`${day}T${time}:00+05:30`);
  if (notBefore && instant.getTime() <= new Date(notBefore).getTime()) {
    day = addDays(day, 1);
    instant = new Date(`${day}T${time}:00+05:30`);
  }
  return instant.toISOString();
}

function durationMinutes(start: string, end: string): number {
  return Math.max(0, Math.round((new Date(end).getTime() - new Date(start).getTime()) / 60000));
}

function mapTrain(train: BackendTrain, date: string): JourneyOption {
  const departure = timetableInstant(date, train.departure);
  const arrival = timetableInstant(date, train.arrival, departure);
  return {
    journeyId: train.trainNumber,
    trainNumber: train.trainNumber,
    trainName: train.trainName,
    fromStation: train.from,
    toStation: train.to,
    fromStationName: stationLabel(train.from),
    toStationName: stationLabel(train.to),
    direct: true,
    departure,
    arrival,
    departureTime: train.departure,
    arrivalTime: train.arrival,
    travelDate: date,
    durationMinutes: durationMinutes(departure, arrival),
    departurePlatform: train.departurePlatform,
    arrivalPlatform: train.arrivalPlatform,
  };
}

function mapBackendTrip(raw: BackendTrip): Trip {
  const risk = (raw.riskState || '').toUpperCase().replace(/[ -]/g, '_');
  let connectionStatus: ConnectionStatus | null = null;

  if (raw.connectionTrainName) {
    if (risk.includes('MISSED')) connectionStatus = 'LIKELY_MISSED';
    else if (risk.includes('WATCH') || risk.includes('DELAY') || risk.includes('RISK') || risk.includes('CAUTION')) connectionStatus = 'DELAY';
    else connectionStatus = 'ON_TIME';
  }

  const backendStatus = (raw.status || '').toUpperCase();

  return {
    tripId: raw.tripId,
    status: backendStatus === 'COMPLETED'
      ? 'COMPLETED'
      : backendStatus === 'CREATED'
        ? 'CREATED'
        : 'RUNNING',
    fromStation: stationLabel(raw.fromStation),
    toStation: stationLabel(raw.toStation),
    trainName: raw.trainName,
    scheduledDeparture: raw.scheduledDeparture,
    scheduledArrival: raw.scheduledArrival,
    durationMinutes: raw.durationMinutes,
    connectionStation: raw.connectionStation ? stationLabel(raw.connectionStation) : null,
    connectionTrainName: raw.connectionTrainName || null,
    connectionToStation: raw.connectionToStation ? stationLabel(raw.connectionToStation) : null,
    connectionDeparture: raw.connectionDeparture || null,
    fromPlatform: raw.fromPlatform || null,
    toPlatform: raw.toPlatform || null,
    walkMinMinutes: raw.walkMinMinutes ?? null,
    walkMaxMinutes: raw.walkMaxMinutes ?? null,
    totalDelayMinutes: raw.totalDelayMinutes ?? 0,
    spareMinutes: raw.spareMinutes ?? null,
    lastUpdateAt: raw.lastUpdateAt || new Date().toISOString(),
    connectionStatus,
    pendingPrompt: raw.pendingPrompt || null,
    userName: raw.userName,
    userPhone: raw.userPhone,
  };
}

function formatRiskFromTransfer(gap: number, walkMin: number, walkMax: number): ConnectionStatus {
  if (gap < walkMin) return 'LIKELY_MISSED';
  if (gap < walkMax) return 'DELAY';
  return 'ON_TIME';
}

export const api = {
  async getStations(): Promise<Station[]> {
    const raw = await request<BackendStation[]>('/api/stations');
    stationCache = raw.map((station) => ({
      id: station.code,
      name: station.name,
      city: station.city,
      platforms: [],
    }));
    return stationCache;
  },

  async getJourneys(from: string, to: string, travelDate: string): Promise<JourneyOption[]> {
    const params = new URLSearchParams({ from, to });
    const raw = await request<BackendTrain[]>(`/api/trains?${params.toString()}`);
    const day = weekdayCode(travelDate);
    return raw
      .filter((train) => !train.days?.length || train.days.includes(day))
      .map((train) => mapTrain(train, travelDate))
      .sort((a, b) => a.departure.localeCompare(b.departure));
  },

  async getConnections(
    station: string,
    arrivalPlatform: string,
    arrivalTime: string,
    to: string,
    travelDate: string
  ): Promise<ConnectionOption[]> {
    const trainParams = new URLSearchParams({ from: station, to });
    const trains = await request<BackendTrain[]>(`/api/trains?${trainParams.toString()}`);
    const arrivalMs = new Date(arrivalTime).getTime();
    const serviceDay = weekdayCode(travelDate);
    const results: ConnectionOption[] = [];

    for (const train of trains.filter((item) => !item.days?.length || item.days.includes(serviceDay))) {
      const transferParams = new URLSearchParams({
        station,
        fromPlatform: arrivalPlatform,
        toPlatform: train.departurePlatform,
      });
      const transfers = await request<BackendTransfer[]>(`/api/transfers?${transferParams.toString()}`);
      if (!transfers.length) continue;

      const transfer = transfers[0];
      const departure = timetableInstant(travelDate, train.departure, arrivalTime);
      const arrival = timetableInstant(travelDate, train.arrival, departure);
      const gap = Math.round((new Date(departure).getTime() - arrivalMs) / 60000);
      if (gap < 0) continue;

      const walkMin = Number(transfer.minWalkMinutes);
      const walkMax = Number(transfer.maxWalkMinutes);
      const spare = gap - walkMax;

      results.push({
        journeyId: train.trainNumber,
        trainNumber: train.trainNumber,
        trainName: train.trainName,
        fromStation: train.from,
        toStation: train.to,
        fromStationName: stationLabel(train.from),
        toStationName: stationLabel(train.to),
        departurePlatform: train.departurePlatform,
        arrivalPlatform: train.arrivalPlatform,
        departure,
        arrival,
        durationMinutes: durationMinutes(departure, arrival),
        walkMinMinutes: walkMin,
        walkMaxMinutes: walkMax,
        connectionGapMinutes: gap,
        spareMinutes: spare,
        connectionStatus: formatRiskFromTransfer(gap, walkMin, walkMax),
        selectable: gap >= walkMin,
      });
    }

    return results.sort((a, b) => a.departure.localeCompare(b.departure));
  },

  async createTrip(payload: CreateTripRequest): Promise<Trip> {
    const first = payload.journey1;
    const second = payload.journey2;

    const body = {
      userName: payload.userName.trim(),
      userPhone: payload.userPhone.trim(),
      fromStation: first.fromStation,
      toStation: first.toStation,
      trainName: first.trainName,
      scheduledDeparture: first.departure,
      scheduledArrival: first.arrival,
      durationMinutes: first.durationMinutes,
      connectionStation: second ? first.toStation : null,
      connectionTrainName: second?.trainName ?? null,
      connectionToStation: second?.toStation ?? null,
      connectionDeparture: second?.departure ?? null,
      fromPlatform: second ? first.arrivalPlatform : null,
      toPlatform: second?.departurePlatform ?? null,
      walkMinMinutes: second?.walkMinMinutes ?? 0,
      walkMaxMinutes: second?.walkMaxMinutes ?? 0,
    };

    const created = await request<BackendTrip>('/api/trips', {
      method: 'POST',
      body: JSON.stringify(body),
    });

    localStorage.setItem(ACTIVE_TRIP_KEY, created.tripId);
    return mapBackendTrip(created);
  },

  async startTrip(id: string): Promise<Trip> {
    const started = await request<BackendTrip>(
      `/api/trips/${encodeURIComponent(id)}/start`,
      { method: 'POST' }
    );
    return mapBackendTrip(started);
  },

  async getActiveTrip(): Promise<Trip | null> {
    const id = localStorage.getItem(ACTIVE_TRIP_KEY);
    if (!id) return null;
    try {
      return await this.getTrip(id);
    } catch {
      localStorage.removeItem(ACTIVE_TRIP_KEY);
      return null;
    }
  },

  async getTrip(id: string): Promise<Trip> {
    if (!stationCache.length) {
      try { await this.getStations(); } catch { /* Keep station codes visible if the lookup is unavailable. */ }
    }
    const raw = await request<BackendTrip>(`/api/trips/${encodeURIComponent(id)}`);
    return mapBackendTrip(raw);
  },

  async reportDelay(id: string, _reason: DelayReason, minutes: number): Promise<Trip> {
    const params = new URLSearchParams({ minutes: String(minutes) });
    const raw = await request<BackendTrip>(`/api/trips/${encodeURIComponent(id)}/delay?${params.toString()}`, {
      method: 'POST',
    });
    return mapBackendTrip(raw);
  },

  async submitCheckIn(_id: string, _prompt: PendingPromptType, _answer: string): Promise<Trip> {
    throw new Error('Check-in is not available: the current Spring Boot backend does not expose a check-in endpoint yet.');
  },

  async switchConnection(_id: string, _journeyId: string): Promise<Trip> {
    throw new Error('Switching connections is not available: the current Spring Boot backend does not expose a switch endpoint yet.');
  },

  async confirmArrived(_id: string): Promise<Trip> {
    throw new Error('Arrival confirmation is not available: the current Spring Boot backend does not expose an arrival endpoint yet.');
  },
};
