import React from 'react';
import { Train, MapPin, ArrowRight } from 'lucide-react';
import { Journey } from '../../types/journey';
import { formatTime12h } from '../../utils/timeUtils';

interface JourneyTimelineProps {
  journey: Journey;
}

export const JourneyTimeline: React.FC<JourneyTimelineProps> = ({ journey }) => {
  const {
    firstTrain,
    connectingTrain,
    transferStation,
    transferDuration,
    safetyBuffer,
    connectionMargin,
    delayMinutes,
  } = journey;

  return (
    <div className="railway-timeline">
      {/* Origin Stop */}
      <div className="railway-stop">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
          <Train size={14} />
          <span>{firstTrain.trainNumber} • {firstTrain.trainName}</span>
        </div>
        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginTop: '0.3rem' }}>
          {firstTrain.originStation}
        </div>
        <div className="text-muted" style={{ marginTop: '0.2rem' }}>
          Scheduled Dep: <strong>{formatTime12h(firstTrain.scheduledDeparture)}</strong>
        </div>
        {delayMinutes > 0 && (
          <div style={{ fontSize: '0.75rem', color: 'var(--high-risk)', fontWeight: 600, marginTop: '0.25rem' }}>
            Running +{delayMinutes}m late
          </div>
        )}
      </div>

      <div className="railway-track-line" aria-hidden="true" />

      {/* Transfer Stop */}
      <div className="railway-stop transfer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 700 }}>
          <MapPin size={14} />
          <span>TRANSFER • {transferStation}</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.35rem', fontSize: '0.84rem' }}>
          <span className="text-muted">Est. Arrival:</span>
          <strong>{formatTime12h(firstTrain.estimatedArrival || '')}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
          <span className="text-muted">Conn. Departure:</span>
          <strong>{formatTime12h(connectingTrain.scheduledDeparture)}</strong>
        </div>
        <div
          style={{
            marginTop: '0.45rem',
            paddingTop: '0.4rem',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.76rem',
          }}
        >
          <span className="text-muted">
            Transfer {transferDuration}m + Buffer {safetyBuffer}m
          </span>
          <strong style={{ color: connectionMargin < 0 ? 'var(--missed)' : 'var(--navy-900)' }}>
            Margin: {connectionMargin}m
          </strong>
        </div>
      </div>

      <div className="railway-track-line" aria-hidden="true" />

      {/* Destination Stop */}
      <div className="railway-stop">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.75rem', color: 'var(--accent-primary)', fontWeight: 600 }}>
          <ArrowRight size={14} />
          <span>{connectingTrain.trainNumber} • {connectingTrain.trainName}</span>
        </div>
        <div style={{ fontWeight: 700, fontSize: '0.95rem', marginTop: '0.3rem' }}>
          {connectingTrain.destinationStation}
        </div>
        <div className="text-muted" style={{ marginTop: '0.2rem' }}>
          Final Destination
        </div>
      </div>
    </div>
  );
};
