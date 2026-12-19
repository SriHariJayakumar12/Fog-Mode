import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { StationSelect } from '../components/trip/StationSelect';
import { TrainTable } from '../components/trip/TrainTable';
import { api } from '../api';
import { JourneyOption, Station } from '../types/trip';

export const Journey1Page: React.FC = () => {
  const navigate = useNavigate();
  const [stations, setStations] = useState<Station[]>([]);
  const [fromId, setFromId] = useState('MAS');
  const [toId, setToId] = useState('SLM');
  const [trains, setTrains] = useState<JourneyOption[]>([]);
  const [selectedTrain, setSelectedTrain] = useState<JourneyOption | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.getStations().then(setStations);
  }, []);

  const handleSearch = async () => {
    if (!fromId || !toId || fromId === toId) return;
    setLoading(true);
    try {
      const results = await api.getJourneys(fromId, toId);
      setTrains(results);
      setSelectedTrain(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout title="New trip — Journey 1">
      <div className="card" style={{ marginBottom: '1.25rem' }}>
        <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700, marginBottom: '0.75rem' }}>
          JOURNEY 1
        </div>
        <div className="grid-3" style={{ alignItems: 'end' }}>
          <StationSelect
            label="From"
            stations={stations}
            value={fromId}
            onChange={setFromId}
            excludeId={toId}
          />
          <StationSelect
            label="To"
            stations={stations}
            value={toId}
            onChange={setToId}
            excludeId={fromId}
          />
          <button
            type="button"
            className="btn btn-primary"
            disabled={!fromId || !toId || fromId === toId || loading}
            onClick={handleSearch}
          >
            {loading ? 'Searching...' : 'Search trains'}
          </button>
        </div>
      </div>

      {trains.length > 0 && (
        <div className="card" style={{ marginBottom: '1.25rem' }}>
          <TrainTable
            trains={trains}
            selectedId={selectedTrain?.journeyId || ''}
            onSelect={setSelectedTrain}
          />
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.75rem', flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn btn-secondary"
          disabled={!selectedTrain}
          onClick={() =>
            navigate('/journey-2', { state: { journey1: selectedTrain } })
          }
        >
          + Add connecting journey
        </button>
        <button
          type="button"
          className="btn btn-primary"
          disabled={!selectedTrain}
          onClick={() =>
            navigate('/review', { state: { journey1: selectedTrain } })
          }
        >
          Review trip
        </button>
      </div>
    </AppLayout>
  );
};
