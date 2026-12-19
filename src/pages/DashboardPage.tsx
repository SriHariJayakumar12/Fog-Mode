import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { RiskBadge } from '../components/risk/RiskBadge';
import { JourneyTimeline } from '../components/journey/JourneyTimeline';
import { mockJourneyService } from '../services/mockJourneyService';
import { Journey } from '../types/journey';
import { JourneyNotification } from '../types/notification';
import { getRiskDescription } from '../utils/riskCalculator';
import { formatTime12h } from '../utils/timeUtils';

export const DashboardPage: React.FC = () => {
  const [journeys, setJourneys] = useState<Journey[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');
  const [notifications, setNotifications] = useState<JourneyNotification[]>([]);

  useEffect(() => {
    const all = mockJourneyService.getAllJourneys();
    setJourneys(all);
    const active = all.find((j) => j.status === 'ACTIVE') || all[0];
    if (active) setSelectedId(active.journeyId);
    setNotifications(mockJourneyService.getNotifications().slice(0, 3));
  }, []);

  const activeJourney = journeys.find((j) => j.journeyId === selectedId);

  return (
    <AppLayout title="My Journeys">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
        <div>
          <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--navy-900)' }}>
            Active Connection Monitor
          </h2>
          <p className="text-muted">Track your train-to-train transfer window in real time.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.65rem' }}>
          <Link to="/demo" className="btn btn-secondary btn-sm">
            Delay Simulator
          </Link>
          <Link to="/register" className="btn btn-primary btn-sm">
            + Add Journey
          </Link>
        </div>
      </div>

      {/* Active Journey Hero Card */}
      {activeJourney && (
        <div className="card" style={{ marginBottom: '1.25rem', borderTop: '4px solid var(--accent-primary)' }}>
          <div className="card-header">
            <div>
              <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                {activeJourney.journeyId} • TRANSFER AT {activeJourney.transferStation.toUpperCase()}
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--navy-900)' }}>
                {activeJourney.firstTrain.originStation} → {activeJourney.connectingTrain.destinationStation}
              </h3>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <RiskBadge risk={activeJourney.riskStatus} />
              <Link to={`/journeys/${activeJourney.journeyId}`} className="btn btn-secondary btn-sm">
                Full Details
              </Link>
            </div>
          </div>

          <JourneyTimeline journey={activeJourney} />

          <div className="grid-2" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.2rem' }}>
                Connection Status
              </div>
              <p className="text-muted">{getRiskDescription(activeJourney.riskStatus)}</p>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.2rem' }}>
                Information Confidence
              </div>
              <p className="text-muted">
                Source: <strong>{activeJourney.confidence.source}</strong> • Updated:{' '}
                <strong>{activeJourney.confidence.lastUpdatedAt}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Recent Notifications & All Journeys */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Notifications</h3>
            <Link to="/notifications" className="text-muted" style={{ fontSize: '0.8rem', color: 'var(--accent-primary)', fontWeight: 500 }}>
              View all
            </Link>
          </div>
          {notifications.length === 0 ? (
            <p className="text-muted">No recent alerts.</p>
          ) : (
            notifications.map((n) => (
              <div key={n.id} style={{ padding: '0.65rem 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <strong style={{ fontSize: '0.85rem' }}>{n.title}</strong>
                  <RiskBadge risk={n.riskLevel} />
                </div>
                <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}>{n.description}</p>
              </div>
            ))
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Your Journeys</h3>
          </div>
          {journeys.map((j) => (
            <div
              key={j.journeyId}
              style={{
                padding: '0.75rem 0',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
              }}
            >
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                  {j.firstTrain.originStation} → {j.connectingTrain.destinationStation}
                </div>
                <div className="text-muted" style={{ fontSize: '0.78rem' }}>
                  {j.firstTrain.trainNumber} ({formatTime12h(j.firstTrain.estimatedArrival || '')}) →{' '}
                  {j.connectingTrain.trainNumber} ({formatTime12h(j.connectingTrain.scheduledDeparture)})
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <RiskBadge risk={j.riskStatus} />
                <Link to={`/journeys/${j.journeyId}`} className="btn btn-secondary btn-sm">
                  Open
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};
