import { RiskLevel } from './journey';

export type NotificationCategory = 'ESCALATION' | 'RECOVERY' | 'UPDATE';

export interface JourneyNotification {
  id: string;
  journeyId: string;
  journeyLabel: string;
  title: string;
  description: string;
  category: NotificationCategory;
  riskLevel: RiskLevel;
  timestamp: string;
  read: boolean;
}
