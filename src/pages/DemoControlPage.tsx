import React, { useEffect, useState } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { RiskBadge } from '../components/risk/RiskBadge';
import { SimulatedBanner } from '../components/common/SimulatedBanner';
import { mockJourneyService } from '../services/mockJourneyService';
import { Journey } from '../types/journey';
import { formatTime12h } from '../utils/timeUtils';

const SCENARIOS = [
  { label: '1. On-time arrival', delay: 0 },
  { label: '2. Minor delay (+5m)', delay: 5 },
  { label: '3. Moderate delay (+12m)', delay: 12 },
  { label: '4. Severe delay (+20m)', delay: 20 },
  { label: '5. Connection missed (+35m)', delay: 35 },
  { label: '6. Recovery scenario (+10m)', delay: 10 },
];

export const DemoControlPage: React.FC = () => {
  const [journeys, setJourneys] = useState<Journey[]>([]);
  const [selectedId, setSelectedId] = useState<string>('');

  useEffect(() => {
    const all = mockJourneyService.getAllJourneys();
    setJourneys(all);
    if (all[0]) setSelectedId(all[0].journeyId);
  }, []);

  const journey = journeys.find((j) => j.journeyId === selectedId);

  const handleDelayChange = (newDelay: number) => {
    if (!journey) return;
    const clamped = Math.max(0, Math.min(120, newDelay));
    const updated = mockJourneyService.updateDelay(journey.journeyId, clamped);
    if (updated) {
      setJourneys(mockJourneyService.getAllJourneys());
    }
  };

  return (
    <AppLayout title="Demo Control Panel">
      <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <SimulatedBanner label="DEMO MODE – SIMULATED TRAIN DATA" />
        {journeys.length > 0 && (
          <select
            className="form-input"
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            style={{ minWidth: '240px' }}
          >
            {journeys.map((j) => (
              <option key={j.journeyId} value={j.journeyId}>
                {j.journeyId}: {j.firstTrain.originStation} → {j.connectingTrain.destinationStation}
              </option>
            ))}
          </select>
        )}
      </div>

      {journey && (
        <div className="grid-2">
          {/* Controls */}
          <div className="card">
            <h2 className="card-title" style={{ marginBottom: '0.25rem' }}>
              Delay Simulation Controls
            </h2>
            <p className="text-muted" style={{ marginBottom: '1.25rem' }}>
              Adjust Train {journey.firstTrain.trainNumber} ({journey.firstTrain.trainName}) delay.
            </p>

            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <span>Current Delay</span>
                <strong>+{journey.delayMinutes} minutes</strong>
              </div>
              <input
                type="range"
                min={0}
                max={60}
                value={journey.delayMinutes}
                onChange={(e) => handleDelayChange(Number(e.target.value))}
                style={{ width: '100%' }}
              />
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => handleDelayChange(journey.delayMinutes - 5)}
                >
                  Decrease (-5m)
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => handleDelayChange(journey.delayMinutes + 5)}
                >
                  Increase (+5m)
                </button>
              </div>
            </div>

            <h3 style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '0.6rem' }}>
              PREDEFINED SCENARIOS
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {SCENARIOS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'flex-start' }}
                  onClick={() => handleDelayChange(s.delay)}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Live Preview */}
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Live Connection Preview</h2>
              <RiskBadge risk={journey.riskStatus} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.6rem', borderBottom: '1px solid var(--border)' }}>
                <span className="text-muted">First Train</span>
                <strong>{journey.firstTrain.trainNumber} — {journey.firstTrain.trainName}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.6rem', borderBottom: '1px solid var(--border)' }}>
                <span className="text-muted">Updated Estimated Arrival</span>
                <strong>{formatTime12h(journey.firstTrain.estimatedArrival || '')}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.6rem', borderBottom: '1px solid var(--border)' }}>
                <span className="text-muted">Connecting Train Departure</span>
                <strong>{formatTime12h(journey.connectingTrain.scheduledDeparture)}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.6rem', borderBottom: '1px solid var(--border)' }}>
                <span className="text-muted">Connection Margin</span>
                <strong>{journey.connectionMargin} minutes</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-muted">Expected Notification</span>
                <strong>
                  {journey.riskStatus === 'SAFE'
                    ? 'No alert required'
                    : `Alert: ${journey.riskStatus}`}
                </strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppLayout>
  );
};
