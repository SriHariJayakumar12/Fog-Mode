import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { RiskBadge } from '../components/risk/RiskBadge';
import { JourneyTimeline } from '../components/journey/JourneyTimeline';
import { mockJourneyService } from '../services/mockJourneyService';
import { formatTime12h } from '../utils/timeUtils';
import { getRiskDescription } from '../utils/riskCalculator';

export const JourneyDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const journey = id ? mockJourneyService.getJourneyById(id) : mockJourneyService.getAllJourneys()[0];
  const notifications = journey
    ? mockJourneyService.getNotifications().filter((n) => n.journeyId === journey.journeyId)
    : [];
  const alternatives = journey
    ? mockJourneyService.getAlternatives(journey.transferStation, journey.connectingTrain.destinationStation)
    : [];

  if (!journey) {
    return (
      <AppLayout title="Journey Details">
        <div className="card">
          <p className="text-muted">Journey not found.</p>
          <Link to="/dashboard" className="btn btn-secondary btn-sm" style={{ marginTop: '0.75rem' }}>
            Back to Dashboard
          </Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title={`Journey ${journey.journeyId}`}>
      {/* Centerpiece Timeline */}
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="card-header">
          <div>
            <div className="text-muted" style={{ fontSize: '0.75rem' }}>
              JOURNEY TIMELINE • {journey.journeyId}
            </div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700 }}>
              {journey.firstTrain.originStation} → {journey.connectingTrain.destinationStation}
            </h2>
          </div>
          <RiskBadge risk={journey.riskStatus} />
        </div>

        <JourneyTimeline journey={journey} />

        <div className="grid-4" style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
          <div>
            <div className="text-muted">Estimated Arrival</div>
            <div style={{ fontWeight: 600 }}>{formatTime12h(journey.firstTrain.estimatedArrival || '')}</div>
          </div>
          <div>
            <div className="text-muted">Connection Margin</div>
            <div style={{ fontWeight: 600 }}>{journey.connectionMargin} minutes</div>
          </div>
          <div>
            <div className="text-muted">Confidence</div>
            <div style={{ fontWeight: 600 }}>
              {journey.confidence.source} ({journey.confidence.freshness})
            </div>
          </div>
          <div>
            <div className="text-muted">Last Updated</div>
            <div style={{ fontWeight: 600 }}>{journey.confidence.lastUpdatedAt}</div>
          </div>
        </div>
      </div>

      {/* Train Info & Risk Explanation */}
      <div className="grid-2" style={{ marginBottom: '1.25rem' }}>
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: '0.75rem' }}>First Train</h3>
          <div className="text-muted">
            <div><strong>{journey.firstTrain.trainNumber} — {journey.firstTrain.trainName}</strong></div>
            <div>Origin: {journey.firstTrain.originStation}</div>
            <div>Transfer: {journey.transferStation}</div>
            <div>Scheduled Dep: {formatTime12h(journey.firstTrain.scheduledDeparture)}</div>
            <div>Estimated Arr: {formatTime12h(journey.firstTrain.estimatedArrival || '')}</div>
          </div>
        </div>
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: '0.75rem' }}>Connecting Train</h3>
          <div className="text-muted">
            <div><strong>{journey.connectingTrain.trainNumber} — {journey.connectingTrain.trainName}</strong></div>
            <div>Transfer: {journey.transferStation}</div>
            <div>Destination: {journey.connectingTrain.destinationStation}</div>
            <div>Scheduled Dep: {formatTime12h(journey.connectingTrain.scheduledDeparture)}</div>
            <div>Risk Note: {getRiskDescription(journey.riskStatus)}</div>
          </div>
        </div>
      </div>

      {/* Notification History & Alternatives */}
      <div className="grid-2">
        <div className="card">
          <h3 className="card-title" style={{ marginBottom: '0.75rem' }}>Notification History</h3>
          {notifications.length === 0 ? (
            <p className="text-muted">No notifications for this journey.</p>
          ) : (
            notifications.map((n) => (
              <div key={n.id} style={{ padding: '0.6rem 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <strong>{n.title}</strong>
                  <span className="text-muted">{n.timestamp}</span>
                </div>
                <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.2rem' }}>{n.description}</p>
              </div>
            ))
          )}
        </div>

        <div className="card">
          <h3 className="card-title" style={{ marginBottom: '0.35rem' }}>Alternative Services</h3>
          <p className="text-muted" style={{ fontSize: '0.78rem', marginBottom: '0.75rem' }}>
            Sample timetable only. Seat availability and booking are not verified.
          </p>
          {alternatives.slice(0, 3).map((alt) => (
            <div key={alt.trainNumber} style={{ padding: '0.6rem 0', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <div>
                <strong>{alt.trainNumber} — {alt.trainName}</strong>
                <div className="text-muted">{alt.origin} → {alt.destination}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <strong>{alt.departureTime}</strong>
                <div className="text-muted">{alt.duration}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};
