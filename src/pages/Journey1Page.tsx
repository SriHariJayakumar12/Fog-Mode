import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { StationSelect } from '../components/trip/StationSelect';
import { TrainTable } from '../components/trip/TrainTable';
import { api } from '../api';
import { JourneyOption, Station } from '../types/trip';

function todayLocal(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export const Journey1Page: React.FC = () => {
  const navigate = useNavigate();
  const [stations, setStations] = useState<Station[]>([]);
  const [fromId, setFromId] = useState('');
  const [toId, setToId] = useState('');
  const [travelDate, setTravelDate] = useState(todayLocal());
  const [trains, setTrains] = useState<JourneyOption[]>([]);
  const [selectedTrain, setSelectedTrain] = useState<JourneyOption | null>(null);
  const [loadingStations, setLoadingStations] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getStations()
      .then(setStations)
      .catch((err: unknown) => setError(err instanceof Error ? err.message : 'Unable to load stations'))
      .finally(() => setLoadingStations(false));
  }, []);

  const stationOptions = useMemo(() => stations, [stations]);

  const handleSearch = async () => {
    if (!fromId || !toId || fromId === toId) return;
    setLoading(true);
    setError('');
    setTrains([]);
    setSelectedTrain(null);
    try {
      const results = await api.getJourneys(fromId, toId, travelDate);
      setTrains(results);
      if (!results.length) setError('No trains were returned for this station pair and travel date. Try another transfer station or date.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to search trains');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout title="New trip — Journey 1">
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>
          FIRST LEG · CHOOSE YOUR SOURCE AND TRANSFER STATION
        </div>
        {loadingStations ? <p className="text-muted">Loading stations from Fog Mode backend…</p> : (
          <div className="grid-3" style={{ alignItems: 'end' }}>
            <StationSelect label="From" stations={stationOptions} value={fromId} onChange={setFromId} excludeId={toId} />
            <StationSelect label="To (transfer station)" stations={stationOptions} value={toId} onChange={setToId} excludeId={fromId} />
            <div className="form-group">
              <label className="form-label" htmlFor="travel-date">Travel date</label>
              <input id="travel-date" className="form-input" type="date" value={travelDate} min={todayLocal()} onChange={(e) => setTravelDate(e.target.value)} />
            </div>
            <button type="button" className="btn btn-primary" disabled={!fromId || !toId || fromId === toId || loading} onClick={handleSearch}>
              {loading ? 'Searching…' : 'Search trains'}
            </button>
          </div>
        )}
      </div>

      {error && <div className="card" role="alert" style={{ marginBottom: '1rem', borderColor: 'var(--high-risk)' }}>{error}</div>}

      {trains.length > 0 && (
        <div className="card" style={{ marginBottom: '1.25rem' }}>
          <div className="card-header"><strong>{trains.length} train option{trains.length === 1 ? '' : 's'} from backend</strong><span className="text-muted">Select one train</span></div>
          <TrainTable trains={trains} selectedId={selectedTrain?.journeyId || ''} onSelect={setSelectedTrain} />
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary" disabled={!selectedTrain} onClick={() => navigate('/journey-2', { state: { journey1: selectedTrain, travelDate } })}>
          Choose connecting train →
        </button>
      </div>
    </AppLayout>
  );
};
