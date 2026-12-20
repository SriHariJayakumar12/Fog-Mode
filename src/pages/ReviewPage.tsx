import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { JourneySummary } from '../components/trip/JourneySummary';
import { api } from '../api';
import { ConnectionOption, JourneyOption } from '../types/trip';

export const ReviewPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as { journey1?: JourneyOption; journey2?: ConnectionOption } | null;
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!state?.journey1) {
    return (
      <AppLayout title="Review your trip">
        <div className="card">
          <p className="text-muted">No journey selected to review.</p>
          <button type="button" className="btn btn-primary btn-sm" style={{ marginTop: '0.75rem' }} onClick={() => navigate('/journey-1')}>Make a trip</button>
        </div>
      </AppLayout>
    );
  }

  const handleStartTrip = async () => {
    if (!userName.trim() || !userPhone.trim()) {
      setError('Enter the passenger name and phone number to create the journey.');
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
      navigate(`/trip/${trip.tripId}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create this trip');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AppLayout title="Review your trip">
      <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <JourneySummary journey1={state.journey1} journey2={state.journey2} />

        <section className="card">
          <h3 style={{ marginTop: 0, marginBottom: '0.9rem' }}>Passenger details</h3>
          <div className="grid-2">
            <div className="form-group">
              <label className="form-label" htmlFor="passenger-name">Full name</label>
              <input id="passenger-name" className="form-input" value={userName} onChange={(e) => setUserName(e.target.value)} placeholder="Enter passenger name" autoComplete="name" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="passenger-phone">Phone number</label>
              <input id="passenger-phone" className="form-input" value={userPhone} onChange={(e) => setUserPhone(e.target.value)} placeholder="Enter phone number" inputMode="tel" autoComplete="tel" />
            </div>
          </div>
          <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: 0 }}>These fields are required by the existing Spring Boot TripCreateRequest.</p>
        </section>

        {error && <div className="card" role="alert" style={{ borderColor: 'var(--high-risk)' }}>{error}</div>}

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
          <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Back</button>
          <button type="button" className="btn btn-primary" disabled={submitting} onClick={handleStartTrip}>{submitting ? 'Creating journey…' : 'Create and start trip'}</button>
        </div>
      </div>
    </AppLayout>
  );
};
