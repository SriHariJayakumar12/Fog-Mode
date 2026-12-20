import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { useTripPolling } from '../hooks/useTripPolling';
import { ProgressTrain } from '../components/trip/ProgressTrain';
import { StatusPills } from '../components/trip/StatusPills';
import { DelayForm } from '../components/trip/DelayForm';
import { api } from '../api';
import { DelayReason } from '../types/trip';

export const LiveTripPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { trip, setTrip, loading, error } = useTripPolling(id, 6000);
  const [actionLoading, setActionLoading] = useState(false);
  const [showDelayForm, setShowDelayForm] = useState(false);
  const [actionError, setActionError] = useState('');

  if (loading && !trip) {
    return <AppLayout title="Live trip"><div className="card"><p className="text-muted">Loading journey from Spring Boot…</p></div></AppLayout>;
  }

  if (error || !trip) {
    return <AppLayout title="Live trip"><div className="card"><p className="text-muted">{error || 'Trip not found.'}</p><Link to="/" className="btn btn-primary btn-sm" style={{ marginTop: '0.75rem' }}>Back to Home</Link></div></AppLayout>;
  }

  const handleReportDelay = async (reason: DelayReason, minutes: number) => {
    setActionLoading(true);
    setActionError('');
    try {
      const updated = await api.reportDelay(trip.tripId, reason, minutes);
      setTrip(updated);
      setShowDelayForm(false);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Unable to report delay');
    } finally {
      setActionLoading(false);
    }
  };

  const minsAgo = Math.max(0, Math.floor((Date.now() - new Date(trip.lastUpdateAt).getTime()) / 60000));

  return (
    <AppLayout title={`Live trip • ${trip.tripId}`}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <ProgressTrain trip={trip} />

        {trip.connectionStation && (
          <div className="card">
            <div className="card-header" style={{ marginBottom: '0.65rem' }}>
              <div>
                <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>CONNECTION AT {trip.connectionStation.toUpperCase()}</div>
                <div style={{ fontWeight: 600, marginTop: '0.2rem' }}>Platform {trip.fromPlatform} → Platform {trip.toPlatform} · Walk {trip.walkMinMinutes}–{trip.walkMaxMinutes} min · Spare {trip.spareMinutes} min</div>
              </div>
              <span className="text-muted" style={{ fontSize: '0.78rem' }}>Last update: {minsAgo} min ago</span>
            </div>
            <StatusPills connectionStatus={trip.connectionStatus} />
          </div>
        )}

        {actionError && <div className="card" role="alert" style={{ borderColor: 'var(--high-risk)' }}>{actionError}</div>}

        {trip.status === 'RUNNING' && (
          <div style={{ display: 'flex', justifyContent: 'flex-start', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setShowDelayForm((value) => !value)}>Report a delay</button>
          </div>
        )}
        {trip.status === 'RUNNING' && showDelayForm && <DelayForm onReportDelay={handleReportDelay} loading={actionLoading} />}

        <div className="card">
          <strong>Backend-connected journey status</strong>
          <p className="text-muted" style={{ marginBottom: 0, marginTop: '0.35rem' }}>This screen refreshes from the Spring Boot journey endpoint. Check-in, connection switching and arrival confirmation are not shown because the current backend does not expose those endpoints yet.</p>
        </div>
      </div>
    </AppLayout>
  );
};
