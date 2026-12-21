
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

  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleStartTrip = async () => {
    if (!state?.journey1) {
      setError('No journey selected. Please select a train again.');
      return;
    }

    if (!userName.trim() || !userPhone.trim()) {
      setError('Enter the passenger name and phone number.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const trip = await api.createTrip({
        userName,
        userPhone,
        journey1: state.journey1,
        journey2: state.journey2,
      });

      const trainStarted = window.confirm(
        'Has your train started?\n\nOK = Yes\nCancel = Not yet'
      );

      if (trainStarted) {
        await api.startTrip(trip.tripId);
      }

      navigate(`/trip/${trip.tripId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create this trip');
    } finally {
      setSubmitting(false);
    }
  };

  if (!state?.journey1) {
    return (
      <AppLayout title="Review your trip">
        <div className="card">
          <p>No journey selected.</p>
          <button className="btn btn-primary" onClick={() => navigate('/journey-1')}>
            Select a journey
          </button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout title="Review your trip">
      <div style={{
        maxWidth: '760px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem'
      }}>
        <JourneySummary journey1={state.journey1} journey2={state.journey2} />

        <section className="card">
          <h3>Passenger details</h3>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="passenger-name">Full name</label>
              <input
                id="passenger-name"
                className="form-input"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                placeholder="Enter passenger name"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="passenger-phone">Phone number</label>
              <input
                id="passenger-phone"
                className="form-input"
                value={userPhone}
                onChange={(e) => setUserPhone(e.target.value)}
                placeholder="Enter phone number"
                inputMode="tel"
              />
            </div>
          </div>
        </section>

        {error && <div className="card" role="alert">{error}</div>}

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <button className="btn btn-secondary" onClick={() => navigate(-1)}>
            Back
          </button>

          <button
            className="btn btn-primary"
            disabled={submitting}
            onClick={handleStartTrip}
          >
            {submitting ? 'Creating journey...' : 'Create journey'}
          </button>
        </div>
      </div>
    </AppLayout>
  );
};
