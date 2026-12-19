import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Train } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { api } from '../api';
import { Trip } from '../types/trip';
import { StatusPills } from '../components/trip/StatusPills';

export const HomePage: React.FC = () => {
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);

  useEffect(() => {
    api.getActiveTrip().then(setActiveTrip);
  }, []);

  return (
    <AppLayout title="Fog Mode">
      <div style={{ maxWidth: '760px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        <div className="card" style={{ borderTop: '4px solid var(--accent-primary)', padding: '1.75rem' }}>
          <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
            FOG MODE • TRAIN-CONNECTION ASSISTANT
          </div>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 700, marginTop: '0.35rem', color: 'var(--navy-900)' }}>
            Plan & monitor your train connection
          </h2>
          <p className="text-muted" style={{ marginTop: '0.5rem', maxWidth: '540px' }}>
            See exactly how much time you have to move between platforms at your change station,
            and get warned when a connection becomes risky.
          </p>
          <div style={{ marginTop: '1.25rem' }}>
            <Link to="/journey-1" className="btn btn-primary">
              Make a trip <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {activeTrip && activeTrip.status === 'RUNNING' && (
          <div className="card">
            <div className="card-header" style={{ marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Train size={18} color="var(--accent-primary)" />
                <div>
                  <div className="text-muted" style={{ fontSize: '0.72rem', fontWeight: 600 }}>
                    RUNNING TRIP • {activeTrip.tripId}
                  </div>
                  <strong style={{ fontSize: '1rem' }}>
                    {activeTrip.fromStation} → {activeTrip.toStation}
                    {activeTrip.connectionToStation ? ` → ${activeTrip.connectionToStation}` : ''}
                  </strong>
                </div>
              </div>
              <StatusPills connectionStatus={activeTrip.connectionStatus} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <span className="text-muted">
                {activeTrip.trainName} • Delay: +{activeTrip.totalDelayMinutes}m
              </span>
              <Link to={`/trip/${activeTrip.tripId}`} className="btn btn-secondary btn-sm">
                Open Live Trip
              </Link>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
};
