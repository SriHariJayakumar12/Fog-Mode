import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { StationSelect } from '../components/trip/StationSelect';
import { ConnectionCard } from '../components/trip/ConnectionCard';
import { api } from '../api';
import { ConnectionOption, JourneyOption, Station } from '../types/trip';

export const Journey2Page: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const journey1 = (location.state as { journey1?: JourneyOption } | null)?.journey1;

  const [stations, setStations] = useState<Station[]>([]);
  const [toId, setToId] = useState('CBE');
  const [connections, setConnections] = useState<ConnectionOption[]>([]);
  const [selectedConn, setSelectedConn] = useState<ConnectionOption | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getStations().then(setStations);
  }, []);

  if (!journey1) {
    return (
      <AppLayout title="Journey 2 (connecting)">
        <div className="card">
          <p className="text-muted">Please select Journey 1 first.</p>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ marginTop: '0.75rem' }}
            onClick={() => navigate('/journey-1')}
          >
            Go to Journey 1
          </button>
        </div>
      </AppLayout>
    );
  }

  const handleSearch = async () => {
    if (!toId || toId === journey1.toStation) return;
    setLoading(true);
    try {
      const results = await api.getConnections(
        journey1.toStation,
        journey1.arrivalPlatform,
        journey1.arrival,
        toId
      );
      setConnections(results);
      setSelectedConn(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout title="Journey 2 (connecting)">
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.35rem' }}>
          JOURNEY 2 (CONNECTING)
        </div>
        <p className="text-muted" style={{ marginBottom: '0.85rem' }}>
          You arrive at Platform {journey1.arrivalPlatform} at{' '}
          {new Date(journey1.arrival).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}. Pick how you will continue.
        </p>
        <div className="grid-3" style={{ alignItems: 'end' }}>
          <StationSelect
            label="From (locked)"
            stations={stations}
            value={journey1.toStation}
            onChange={() => {}}
            disabled
          />
          <StationSelect
            label="To"
            stations={stations}
            value={toId}
            onChange={setToId}
            excludeId={journey1.toStation}
          />
          <button
            type="button"
            className="btn btn-primary"
            disabled={!toId || toId === journey1.toStation || loading}
            onClick={handleSearch}
          >
            {loading ? 'Loading...' : 'Search connections'}
          </button>
        </div>
      </div>

      {connections.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
          {connections.map((conn) => (
            <ConnectionCard
              key={conn.journeyId}
              connection={conn}
              selected={selectedConn?.journeyId === conn.journeyId}
              onSelect={setSelectedConn}
            />
          ))}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/journey-1')}
        >
          Back
        </button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!selectedConn}
          onClick={() =>
            navigate('/review', { state: { journey1, journey2: selectedConn } })
          }
        >
          Review trip
        </button>
      </div>
    </AppLayout>
  );
};
