import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { useTripPolling } from '../hooks/useTripPolling';
import { ProgressTrain } from '../components/trip/ProgressTrain';
import { StatusPills } from '../components/trip/StatusPills';
import { DelayForm } from '../components/trip/DelayForm';
import { CheckInPrompt } from '../components/trip/CheckInPrompt';
import { OptionsPanel } from '../components/trip/OptionsPanel';
import { api } from '../api';
import { ConnectionOption, DelayReason } from '../types/trip';

export const LiveTripPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { trip, setTrip, loading, error } = useTripPolling(id, 6000);
  const [actionLoading, setActionLoading] = useState(false);
  const [showDelayForm, setShowDelayForm] = useState(false);
  const [options, setOptions] = useState<ConnectionOption[]>([]);

  if (loading && !trip) {
    return (
      <AppLayout title="Live trip">
        <div className="card">
          <p className="text-muted">Loading live trip...</p>
        </div>
      </AppLayout>
    );
  }

  if (error || !trip) {
    return (
      <AppLayout title="Live trip">
        <div className="card">
          <p className="text-muted">{error || 'Trip not found.'}</p>
          <Link to="/" className="btn btn-primary btn-sm" style={{ marginTop: '0.75rem' }}>
            Back to Home
          </Link>
        </div>
      </AppLayout>
    );
  }

  const loadOptions = async () => {
    if (!trip.connectionStation) return;
    const res = await api.getConnections(
      'SLM',
      trip.fromPlatform || '1',
      trip.scheduledArrival,
      'CBE'
    );
    setOptions(res.filter((c) => c.trainName !== trip.connectionTrainName));
  };

  const handleReportDelay = async (reason: DelayReason, minutes: number) => {
    setActionLoading(true);
    try {
      const updated = await api.reportDelay(trip.tripId, reason, minutes);
      setTrip(updated);
      setShowDelayForm(false);
      if (updated.connectionStatus === 'DELAY' || updated.connectionStatus === 'LIKELY_MISSED') {
        await loadOptions();
      }
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckInYes = async () => {
    setActionLoading(true);
    try {
      const updated = await api.submitCheckIn(trip.tripId, trip.pendingPrompt, 'Yes');
      setTrip(updated);
    } finally {
      setActionLoading(false);
    }
  };

  const handleCheckInDelayed = async () => {
    setActionLoading(true);
    try {
      const updated = await api.submitCheckIn(trip.tripId, trip.pendingPrompt, 'Delayed');
      setTrip(updated);
      setShowDelayForm(true);
    } finally {
      setActionLoading(false);
    }
  };

  const handleSwitch = async (journeyId: string) => {
    setActionLoading(true);
    try {
      const updated = await api.switchConnection(trip.tripId, journeyId);
      setTrip(updated);
    } finally {
      setActionLoading(false);
    }
  };

  const handleArrived = async () => {
    setActionLoading(true);
    try {
      const updated = await api.confirmArrived(trip.tripId);
      setTrip(updated);
    } finally {
      setActionLoading(false);
    }
  };

  const minsAgo = Math.max(
    0,
    Math.floor((Date.now() - new Date(trip.lastUpdateAt).getTime()) / 60000)
  );

  return (
    <AppLayout title={`Live trip • ${trip.tripId}`}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <ProgressTrain trip={trip} />

        {trip.connectionStation && (
          <div className="card">
            <div className="card-header" style={{ marginBottom: '0.65rem' }}>
              <div>
                <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                  CONNECTION AT {trip.connectionStation.toUpperCase()}
                </div>
                <div style={{ fontWeight: 600, marginTop: '0.2rem' }}>
                  Platform {trip.fromPlatform} → Platform {trip.toPlatform} • walk {trip.walkMinMinutes}–{trip.walkMaxMinutes} min • spare {trip.spareMinutes} min
                </div>
              </div>
              <span className="text-muted" style={{ fontSize: '0.78rem' }}>
                Last update: {minsAgo} min ago
              </span>
            </div>
            <StatusPills connectionStatus={trip.connectionStatus} />
          </div>
        )}

        {trip.status === 'RUNNING' && trip.pendingPrompt && (
          <CheckInPrompt
            prompt={trip.pendingPrompt}
            onYes={handleCheckInYes}
            onDelayed={handleCheckInDelayed}
            loading={actionLoading}
          />
        )}

        {trip.status === 'RUNNING' && (
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowDelayForm((v) => !v)}
            >
              Report a delay
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={actionLoading}
              onClick={handleArrived}
            >
              I have arrived
            </button>
          </div>
        )}

        {trip.status === 'RUNNING' && showDelayForm && (
          <DelayForm onReportDelay={handleReportDelay} loading={actionLoading} />
        )}

        {trip.status === 'RUNNING' &&
          trip.connectionStation &&
          (trip.connectionStatus === 'DELAY' || trip.connectionStatus === 'LIKELY_MISSED') && (
            <OptionsPanel
              stationName={trip.connectionStation}
              options={options}
              onSwitch={handleSwitch}
              loading={actionLoading}
            />
          )}
      </div>
    </AppLayout>
  );
};
