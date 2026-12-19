import { Journey } from '../types/journey';
import { JourneyNotification } from '../types/notification';

export const INITIAL_MOCK_JOURNEYS: Journey[] = [
  {
    journeyId: 'JRN-1042',
    passengerEmail: 'passenger@fogmode.in',
    firstTrain: {
      trainNumber: '12673',
      trainName: 'Chennai Express',
      originStation: 'Chennai Central',
      destinationStation: 'Salem Junction',
      scheduledDeparture: '06:00',
      scheduledArrival: '10:10',
      estimatedArrival: '10:25',
    },
    connectingTrain: {
      trainNumber: '12675',
      trainName: 'Coimbatore Express',
      originStation: 'Salem Junction',
      destinationStation: 'Coimbatore',
      scheduledDeparture: '10:40',
    },
    transferStation: 'Salem Junction',
    transferDuration: 5,
    safetyBuffer: 5,
    delayMinutes: 15,
    baseArrivalFirstTrain: '10:10',
    connectionMargin: 5,
    riskStatus: 'HIGH RISK',
    confidence: {
      source: 'SIMULATED',
      freshness: 'Fresh',
      estimateAvailable: true,
      lastUpdatedAt: '10:12:04 IST',
    },
    status: 'ACTIVE',
  },
  {
    journeyId: 'JRN-0988',
    passengerEmail: 'passenger@fogmode.in',
    firstTrain: {
      trainNumber: '12002',
      trainName: 'Bhopal Shatabdi',
      originStation: 'Bhopal',
      destinationStation: 'New Delhi',
      scheduledDeparture: '06:00',
      scheduledArrival: '14:15',
      estimatedArrival: '14:15',
    },
    connectingTrain: {
      trainNumber: '12951',
      trainName: 'Mumbai Rajdhani',
      originStation: 'New Delhi',
      destinationStation: 'Mumbai Central',
      scheduledDeparture: '14:55',
    },
    transferStation: 'New Delhi',
    transferDuration: 15,
    safetyBuffer: 5,
    delayMinutes: 0,
    baseArrivalFirstTrain: '14:15',
    connectionMargin: 20,
    riskStatus: 'SAFE',
    confidence: {
      source: 'SIMULATED',
      freshness: 'Fresh',
      estimateAvailable: true,
      lastUpdatedAt: 'Yesterday',
    },
    status: 'COMPLETED',
  },
];

export const INITIAL_MOCK_NOTIFICATIONS: JourneyNotification[] = [
  {
    id: 'notif-1',
    journeyId: 'JRN-1042',
    journeyLabel: 'Chennai → Coimbatore',
    title: 'Risk Escalated to HIGH RISK',
    description:
      'Chennai Express (12673) is delayed by 15 minutes. Connection margin at Salem Junction dropped to 5 minutes.',
    category: 'ESCALATION',
    riskLevel: 'HIGH RISK',
    timestamp: '10:12:04 IST',
    read: false,
  },
  {
    id: 'notif-2',
    journeyId: 'JRN-1042',
    journeyLabel: 'Chennai → Coimbatore',
    title: 'Journey Monitoring Started',
    description:
      'Monitoring active for Chennai Express (12673) → Coimbatore Express (12675) at Salem Junction.',
    category: 'UPDATE',
    riskLevel: 'SAFE',
    timestamp: '06:05:00 IST',
    read: true,
  },
];
