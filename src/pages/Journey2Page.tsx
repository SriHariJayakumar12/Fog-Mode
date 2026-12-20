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
  const state = location.state as { journey1?: JourneyOption; travelDate?: string } | null;
  const journey1 = state?.journey1;
  const travelDate = state?.travelDate || journey1?.travelDate || '';

  const [stations, setStations] = useState<Station[]>([]);
  const [toId, setToId] = useState('');
  const [connections, setConnections] = useState<ConnectionOption[]>([]);
  const [selectedConn, setSelectedConn] = useState<ConnectionOption | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getStations()
      .then(setStations)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Unable to load stations'));
  }, []);

  if (!journey1) {
    return (
      <AppLayout title="Journey 2 (connecting)">
        <div className="card"><p className="text-muted">Please select the first train before choosing a connection.</p>
          <button type="button" className="btn btn-primary btn-sm" style={{ marginTop: '0.75rem' }} onClick={() => navigate('/journey-1')}>Go to Journey 1</button>
        </div>
      </AppLayout>
    );
  }

  const handleSearch = async () => {
    if (!toId || toId === journey1.toStation) return;
    setLoading(true);
    setError('');
    setConnections([]);
    setSelectedConn(null);
    try {
      const results = await api.getConnections(
        journey1.toStation,
        journey1.arrivalPlatform,
        journey1.arrival,
        toId,
        travelDate
      );
      setConnections(results);
      if (!results.length) setError('No connecting train with a matching platform transfer was found for this destination.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to search connecting trains');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout title="Journey 2 — Connecting train">
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.35rem' }}>CONNECTION AT {journey1.toStationName.toUpperCase()}</div>
        <p className="text-muted" style={{ marginBottom: '0.85rem' }}>
          {journey1.trainName} arrives at {new Date(journey1.arrival).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} on Platform {journey1.arrivalPlatform}. Select your final destination.
        </p>
        <div className="grid-3" style={{ alignItems: 'end' }}>
          <StationSelect label="From (transfer station)" stations={stations} value={journey1.toStation} onChange={() => undefined} disabled />
          <StationSelect label="Final destination" stations={stations} value={toId} onChange={setToId} excludeId={journey1.toStation} />
          <button type="button" className="btn btn-primary" disabled={!toId || toId === journey1.toStation || loading} onClick={handleSearch}>
            {loading ? 'Finding connections…' : 'Search connecting trains'}
          </button>
        </div>
      </div>

      {error && <div className="card" role="alert" style={{ marginBottom: '1rem', borderColor: 'var(--high-risk)' }}>{error}</div>}
      {connections.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div className="card-header"><strong>{connections.length} connecting option{connections.length === 1 ? '' : 's'} found</strong><span className="text-muted">Backend timetable + platform transfer data</span></div>
          {connections.map((conn) => <ConnectionCard key={conn.journeyId} connection={conn} selected={selectedConn?.journeyId === conn.journeyId} onSelect={setSelectedConn} />)}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem' }}>
        <button type="button" className="btn btn-secondary" onClick={() => navigate('/journey-1')}>Back</button>
        <button type="button" className="btn btn-primary" disabled={!selectedConn} onClick={() => navigate('/review', { state: { journey1, journey2: selectedConn } })}>Review trip</button>
      </div>
    </AppLayout>
  );
};
