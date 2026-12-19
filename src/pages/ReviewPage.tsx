import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { JourneySummary } from '../components/trip/JourneySummary';
import { api } from '../api';
import { ConnectionOption, JourneyOption } from '../types/trip';

export const ReviewPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as {
    journey1?: JourneyOption;
    journey2?: ConnectionOption;
  } | null;

  const [submitting, setSubmitting] = useState(false);

  if (!state?.journey1) {
    return (
      <AppLayout title="Review your trip">
        <div className="card">
          <p className="text-muted">No journey selected to review.</p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ marginTop: '0.75rem' }}
            onClick={() => navigate('/journey-1')}
          >
            Make a trip
          </button>
        </div>
      </AppLayout>
    );
  }

  const handleStartTrip = async () => {
    setSubmitting(true);
    try {
      const trip = await api.createTrip({
        journey1Id: state.journey1!.journeyId,
        journey2Id: state.journey2?.journeyId,
      });
      navigate(`/trip/${trip.tripId}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout title="Review your trip">
      <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <JourneySummary journey1={state.journey1} journey2={state.journey2} />

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate(-1)}
          >
            Back
          </button>
          <button
            type="button"
            className="btn btn-primary"
            disabled={submitting}
            onClick={handleStartTrip}
          >
            {submitting ? 'Starting...' : 'Start trip'}
          </button>
        </div>
      </div>
    </AppLayout>
  );
};
