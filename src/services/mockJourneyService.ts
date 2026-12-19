import { CreateJourneyPayload, Journey, RiskLevel } from '../types/journey';
import { JourneyNotification } from '../types/notification';
import { AlternativeTrain } from '../types/train';
import { INITIAL_MOCK_JOURNEYS, INITIAL_MOCK_NOTIFICATIONS } from '../data/mockJourneys';
import { MOCK_ALTERNATIVE_TIMETABLE } from '../data/mockTimetable';
import { calculateConnectionMargin, classifyRisk } from '../utils/riskCalculator';
import { addMinutesToTime, nowIstTimestamp } from '../utils/timeUtils';

const JOURNEYS_KEY = 'fogmode_journeys_v2';
const NOTIFS_KEY = 'fogmode_notifications_v2';

function readJourneys(): Journey[] {
  try {
    const raw = localStorage.getItem(JOURNEYS_KEY);
    if (raw) return JSON.parse(raw) as Journey[];
  } catch {
    // ignore
  }
  localStorage.setItem(JOURNEYS_KEY, JSON.stringify(INITIAL_MOCK_JOURNEYS));
  return INITIAL_MOCK_JOURNEYS;
}

function writeJourneys(journeys: Journey[]) {
  localStorage.setItem(JOURNEYS_KEY, JSON.stringify(journeys));
}

function readNotifications(): JourneyNotification[] {
  try {
    const raw = localStorage.getItem(NOTIFS_KEY);
    if (raw) return JSON.parse(raw) as JourneyNotification[];
  } catch {
    // ignore
  }
  localStorage.setItem(NOTIFS_KEY, JSON.stringify(INITIAL_MOCK_NOTIFICATIONS));
  return INITIAL_MOCK_NOTIFICATIONS;
}

function writeNotifications(notifs: JourneyNotification[]) {
  localStorage.setItem(NOTIFS_KEY, JSON.stringify(notifs));
}

function maybeAddTransitionNotification(
  journey: Journey,
  prevRisk: RiskLevel,
  nextRisk: RiskLevel
) {
  if (prevRisk === nextRisk) return;

  const isRecovery = prevRisk === 'LIKELY MISSED' && nextRisk !== 'LIKELY MISSED';
  const notifs = readNotifications();
  const newNotif: JourneyNotification = {
    id: `notif-${Date.now()}`,
    journeyId: journey.journeyId,
    journeyLabel: `${journey.firstTrain.originStation} → ${journey.connectingTrain.destinationStation}`,
    title: isRecovery
      ? `Connection Recovered to ${nextRisk}`
      : `Risk Escalated to ${nextRisk}`,
    description: isRecovery
      ? `Delay reduced. Connection margin at ${journey.transferStation} is now ${journey.connectionMargin} minutes.`
      : `First train delay updated to +${journey.delayMinutes}m. Connection margin is now ${journey.connectionMargin} minutes.`,
    category: isRecovery ? 'RECOVERY' : 'ESCALATION',
    riskLevel: nextRisk,
    timestamp: nowIstTimestamp(),
    read: false,
  };

  writeNotifications([newNotif, ...notifs]);
}

export const mockJourneyService = {
  getAllJourneys(): Journey[] {
    return readJourneys();
  },

  getJourneyById(id: string): Journey | undefined {
    return readJourneys().find((j) => j.journeyId === id);
  },

  createJourney(payload: CreateJourneyPayload): Journey {
    const journeys = readJourneys();
    const margin = calculateConnectionMargin(
      payload.connectingTrainDeparture,
      payload.firstTrainEstimatedArrival,
      payload.transferDuration,
      payload.safetyBuffer
    );
    const riskStatus = classifyRisk(margin);
    const journeyId = `JRN-${Math.floor(1000 + Math.random() * 9000)}`;

    const newJourney: Journey = {
      journeyId,
      passengerEmail: payload.passengerEmail,
      firstTrain: {
        trainNumber: payload.firstTrainNumber,
        trainName: payload.firstTrainName,
        originStation: payload.sourceStation,
        destinationStation: payload.transferStation,
        scheduledDeparture: payload.firstTrainDeparture,
        scheduledArrival: payload.firstTrainEstimatedArrival,
        estimatedArrival: payload.firstTrainEstimatedArrival,
      },
      connectingTrain: {
        trainNumber: payload.connectingTrainNumber,
        trainName: payload.connectingTrainName,
        originStation: payload.transferStation,
        destinationStation: payload.destinationStation,
        scheduledDeparture: payload.connectingTrainDeparture,
      },
      transferStation: payload.transferStation,
      transferDuration: payload.transferDuration,
      safetyBuffer: payload.safetyBuffer,
      delayMinutes: 0,
      baseArrivalFirstTrain: payload.firstTrainEstimatedArrival,
      connectionMargin: margin,
      riskStatus,
      confidence: {
        source: 'SIMULATED',
        freshness: 'Fresh',
        estimateAvailable: true,
        lastUpdatedAt: nowIstTimestamp(),
      },
      status: 'ACTIVE',
    };

    writeJourneys([newJourney, ...journeys]);

    const notifs = readNotifications();
    writeNotifications([
      {
        id: `notif-${Date.now()}`,
        journeyId,
        journeyLabel: `${payload.sourceStation} → ${payload.destinationStation}`,
        title: 'Journey Registered',
        description: `Monitoring started for ${payload.firstTrainName} → ${payload.connectingTrainName}. Initial risk: ${riskStatus}.`,
        category: 'UPDATE',
        riskLevel: riskStatus,
        timestamp: nowIstTimestamp(),
        read: false,
      },
      ...notifs,
    ]);

    return newJourney;
  },

  updateDelay(journeyId: string, delayMinutes: number): Journey | undefined {
    const journeys = readJourneys();
    const idx = journeys.findIndex((j) => j.journeyId === journeyId);
    if (idx === -1) return undefined;

    const current = journeys[idx];
    const prevRisk = current.riskStatus;
    const newEstimatedArrival = addMinutesToTime(
      current.baseArrivalFirstTrain,
      delayMinutes
    );
    const newMargin = calculateConnectionMargin(
      current.connectingTrain.scheduledDeparture,
      newEstimatedArrival,
      current.transferDuration,
      current.safetyBuffer
    );
    const nextRisk = classifyRisk(newMargin);

    const updated: Journey = {
      ...current,
      delayMinutes,
      firstTrain: {
        ...current.firstTrain,
        estimatedArrival: newEstimatedArrival,
      },
      connectionMargin: newMargin,
      riskStatus: nextRisk,
      confidence: {
        ...current.confidence,
        lastUpdatedAt: nowIstTimestamp(),
      },
    };

    journeys[idx] = updated;
    writeJourneys(journeys);
    maybeAddTransitionNotification(updated, prevRisk, nextRisk);
    return updated;
  },

  getNotifications(): JourneyNotification[] {
    return readNotifications();
  },

  markNotificationRead(id: string): JourneyNotification[] {
    const updated = readNotifications().map((n) =>
      n.id === id ? { ...n, read: true } : n
    );
    writeNotifications(updated);
    return updated;
  },

  getAlternatives(origin?: string, destination?: string): AlternativeTrain[] {
    return MOCK_ALTERNATIVE_TIMETABLE.map((alt) => ({
      ...alt,
      origin: origin || alt.origin,
      destination: destination || alt.destination,
    }));
  },
};
