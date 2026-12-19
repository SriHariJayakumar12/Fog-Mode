import React, { useState } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { RiskBadge } from '../components/risk/RiskBadge';
import { mockJourneyService } from '../services/mockJourneyService';
import { JourneyNotification } from '../types/notification';

type FilterType = 'ALL' | 'UNREAD' | 'HIGH_RISK' | 'RECOVERY';

export const NotificationsPage: React.FC = () => {
  const [notifications, setNotifications] = useState<JourneyNotification[]>(
    mockJourneyService.getNotifications()
  );
  const [filter, setFilter] = useState<FilterType>('ALL');

  const handleMarkRead = (id: string) => {
    setNotifications(mockJourneyService.markNotificationRead(id));
  };

  const filtered = notifications.filter((n) => {
    if (filter === 'UNREAD') return !n.read;
    if (filter === 'HIGH_RISK')
      return n.riskLevel === 'HIGH RISK' || n.riskLevel === 'LIKELY MISSED';
    if (filter === 'RECOVERY') return n.category === 'RECOVERY';
    return true;
  });

  return (
    <AppLayout title="Notifications">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Notification Center</h2>
            <p className="text-muted">
              Risk escalations, connection recoveries, and journey updates.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {(['ALL', 'UNREAD', 'HIGH_RISK', 'RECOVERY'] as FilterType[]).map((f) => (
              <button
                key={f}
                type="button"
                className={`btn btn-sm ${filter === f ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setFilter(f)}
              >
                {f === 'ALL'
                  ? 'All'
                  : f === 'UNREAD'
                  ? 'Unread'
                  : f === 'HIGH_RISK'
                  ? 'High Risk'
                  : 'Recovery'}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-muted" style={{ padding: '1rem 0' }}>
            No notifications match this filter.
          </p>
        ) : (
          filtered.map((n) => (
            <div
              key={n.id}
              style={{
                padding: '1rem',
                borderBottom: '1px solid var(--border)',
                background: n.read ? 'transparent' : 'var(--accent-soft)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '1rem',
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '0.95rem' }}>{n.title}</strong>
                  <RiskBadge risk={n.riskLevel} />
                  {!n.read && (
                    <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--accent-primary)' }}>
                      UNREAD
                    </span>
                  )}
                </div>
                <p className="text-muted" style={{ marginTop: '0.3rem' }}>
                  {n.description}
                </p>
                <div className="text-muted" style={{ fontSize: '0.75rem', marginTop: '0.35rem' }}>
                  Journey: {n.journeyLabel} ({n.journeyId}) • {n.timestamp}
                </div>
              </div>

              {!n.read && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleMarkRead(n.id)}
                >
                  Mark as read
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </AppLayout>
  );
};
