import React from 'react';
import { ConnectionOption, JourneyOption } from '../../types/trip';
import { StatusPills } from './StatusPills';

interface JourneySummaryProps { journey1: JourneyOption; journey2?: ConnectionOption; }
function fmtTime(iso: string) { return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }

export const JourneySummary: React.FC<JourneySummaryProps> = ({ journey1, journey2 }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    <div className="card">
      <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>FIRST TRAIN · {journey1.trainNumber}</div>
      <div style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: '0.2rem' }}>{journey1.fromStationName} → {journey1.toStationName}</div>
      <div className="text-muted" style={{ marginTop: '0.25rem' }}>{journey1.trainName} · {fmtTime(journey1.departure)} → {fmtTime(journey1.arrival)} ({journey1.durationMinutes} min)</div>
      <div className="text-muted" style={{ marginTop: '0.2rem' }}>Arrives at Platform {journey1.arrivalPlatform}</div>
    </div>
    {journey2 && <>
      <div className="card" style={{ borderLeft: '4px solid var(--accent-primary)' }}>
        <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>TRANSFER AT {journey1.toStationName.toUpperCase()}</div>
        <div style={{ fontWeight: 600, marginTop: '0.25rem' }}>Platform {journey1.arrivalPlatform} → Platform {journey2.departurePlatform}</div>
        <div className="text-muted" style={{ marginTop: '0.25rem', marginBottom: '0.6rem' }}>Connection window: {journey2.connectionGapMinutes} min · Walk: {journey2.walkMinMinutes}–{journey2.walkMaxMinutes} min · Buffer after maximum walk: {journey2.spareMinutes} min</div>
        <StatusPills connectionStatus={journey2.connectionStatus} />
      </div>
      <div className="card">
        <div className="text-muted" style={{ fontSize: '0.75rem', fontWeight: 700 }}>CONNECTING TRAIN · {journey2.trainNumber}</div>
        <div style={{ fontWeight: 700, fontSize: '1.05rem', marginTop: '0.2rem' }}>{journey2.fromStationName} → {journey2.toStationName}</div>
        <div className="text-muted" style={{ marginTop: '0.25rem' }}>{journey2.trainName} · {fmtTime(journey2.departure)} → {fmtTime(journey2.arrival)} ({journey2.durationMinutes} min)</div>
        <div className="text-muted" style={{ marginTop: '0.2rem' }}>Departs from Platform {journey2.departurePlatform}</div>
      </div>
    </>}
  </div>
);
