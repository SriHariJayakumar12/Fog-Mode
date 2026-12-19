import React from 'react';
import { ConnectionOption, JourneyOption } from '../../types/trip';
import { StatusPills } from './StatusPills';

interface JourneySummaryProps {
  journey1: JourneyOption;
  journey2?: ConnectionOption;
  stationNames?: Record<string, string>;
}

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const JourneySummary: React.FC<JourneySummaryProps> = ({
  journey1,
  journey2,
  stationNames = {},
}) => {
  const fromName = stationNames[journey1.fromStation] || journey1.fromStation;
  const toName = stationNames[journey1.toStation] || journey1.toStation;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="card">
        <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
          JOURNEY 1
        </div>
        <div style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: '0.2rem' }}>
          {fromName} → {toName}
        </div>
        <div className="text-muted" style={{ marginTop: '0.25rem' }}>
          {journey1.trainName} • {fmtTime(journey1.departure)} → {fmtTime(journey1.arrival)} ({journey1.durationMinutes} min)
        </div>
        <div className="text-muted" style={{ marginTop: '0.2rem' }}>
          Arrives at Platform {journey1.arrivalPlatform}
        </div>
      </div>

      {journey2 && (
        <>
          <div className="card" style={{ borderLeft: '4px solid var(--accent-primary)' }}>
            <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
              CONNECTION AT {toName.toUpperCase()}
            </div>
            <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>
              Platform {journey1.arrivalPlatform} → Platform {journey2.departurePlatform}
            </div>
            <div className="text-muted" style={{ marginTop: '0.25rem', marginBottom: '0.6rem' }}>
              Walk: {journey2.walkMinMinutes} to {journey2.walkMaxMinutes} min • Spare time: {journey2.spareMinutes} min
            </div>
            <StatusPills connectionStatus={journey2.connectionStatus} />
          </div>

          <div className="card">
            <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
              JOURNEY 2
            </div>
            <div style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: '0.2rem' }}>
              {journey2.trainName}
            </div>
            <div className="text-muted" style={{ marginTop: '0.25rem' }}>
              {fmtTime(journey2.departure)} → {fmtTime(journey2.arrival)} ({journey2.durationMinutes} min)
            </div>
            <div className="text-muted" style={{ marginTop: '0.2rem' }}>
              Departs from Platform {journey2.departurePlatform}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
