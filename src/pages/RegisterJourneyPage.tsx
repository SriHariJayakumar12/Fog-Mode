import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { RiskBadge } from '../components/risk/RiskBadge';
import { mockJourneyService } from '../services/mockJourneyService';
import { CreateJourneyPayload } from '../types/journey';
import { calculateConnectionMargin, classifyRisk } from '../utils/riskCalculator';
import { formatTime12h } from '../utils/timeUtils';

const SAMPLE_STATIONS = [
  'Chennai Central',
  'Salem Junction',
  'Coimbatore',
  'New Delhi',
  'Bhopal',
  'Mumbai Central',
  'Bengaluru City',
  'Vijayawada',
];

export const RegisterJourneyPage: React.FC = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<CreateJourneyPayload>({
    firstTrainNumber: '12673',
    firstTrainName: 'Chennai Express',
    sourceStation: 'Chennai Central',
    transferStation: 'Salem Junction',
    firstTrainDeparture: '06:00',
    firstTrainEstimatedArrival: '10:25',
    connectingTrainNumber: '12675',
    connectingTrainName: 'Coimbatore Express',
    destinationStation: 'Coimbatore',
    connectingTrainDeparture: '10:40',
    transferDuration: 5,
    safetyBuffer: 5,
    passengerEmail: 'passenger@fogmode.in',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMsg, setSuccessMsg] = useState('');

  const previewMargin = calculateConnectionMargin(
    form.connectingTrainDeparture,
    form.firstTrainEstimatedArrival,
    form.transferDuration,
    form.safetyBuffer
  );
  const previewRisk = classifyRisk(previewMargin);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === 'transferDuration' || name === 'safetyBuffer'
          ? Number(value)
          : value,
    }));
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!form.firstTrainNumber.trim()) nextErrors.firstTrainNumber = 'Required';
    if (!form.firstTrainName.trim()) nextErrors.firstTrainName = 'Required';
    if (!form.sourceStation.trim()) nextErrors.sourceStation = 'Required';
    if (!form.transferStation.trim()) nextErrors.transferStation = 'Required';
    if (!form.connectingTrainNumber.trim()) nextErrors.connectingTrainNumber = 'Required';
    if (!form.connectingTrainName.trim()) nextErrors.connectingTrainName = 'Required';
    if (!form.destinationStation.trim()) nextErrors.destinationStation = 'Required';
    if (!form.passengerEmail.includes('@')) nextErrors.passengerEmail = 'Valid email required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const created = mockJourneyService.createJourney(form);
    setSuccessMsg(`Journey ${created.journeyId} registered.`);
    setTimeout(() => {
      navigate(`/journeys/${created.journeyId}`);
    }, 500);
  };

  return (
    <AppLayout title="Register New Journey">
      <datalist id="station-suggestions">
        {SAMPLE_STATIONS.map((s) => (
          <option key={s} value={s} />
        ))}
      </datalist>

      <div className="grid-2" style={{ alignItems: 'start', gap: '1.5rem' }}>
        <form className="card" onSubmit={handleSubmit}>
          <div className="card-header">
            <div>
              <h2 className="card-title">Two-Train Connection</h2>
              <p className="text-muted">Enter your itinerary in IST.</p>
            </div>
          </div>

          {successMsg && (
            <div
              style={{
                padding: '0.75rem 1rem',
                background: 'var(--success-soft)',
                color: 'var(--success)',
                borderRadius: 'var(--radius-md)',
                marginBottom: '1rem',
                fontSize: '0.875rem',
                fontWeight: 500,
              }}
            >
              {successMsg}
            </div>
          )}

          <h3 style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.65rem' }}>
            1. FIRST TRAIN
          </h3>
          <div className="grid-2" style={{ marginBottom: '1.1rem' }}>
            <div className="form-group">
              <label className="form-label">Train Number *</label>
              <input className="form-input" name="firstTrainNumber" value={form.firstTrainNumber} onChange={handleChange} />
              {errors.firstTrainNumber && <span className="form-error">{errors.firstTrainNumber}</span>}
            </div>
            <div className="form-group">
              <label className="form-label">Train Name *</label>
              <input className="form-input" name="firstTrainName" value={form.firstTrainName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Starting Station *</label>
              <input className="form-input" list="station-suggestions" name="sourceStation" value={form.sourceStation} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Transfer Station *</label>
              <input className="form-input" list="station-suggestions" name="transferStation" value={form.transferStation} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Scheduled Dep (IST) *</label>
              <input type="time" className="form-input" name="firstTrainDeparture" value={form.firstTrainDeparture} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Estimated Arr (IST) *</label>
              <input type="time" className="form-input" name="firstTrainEstimatedArrival" value={form.firstTrainEstimatedArrival} onChange={handleChange} />
            </div>
          </div>

          <h3 style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.65rem' }}>
            2. CONNECTING TRAIN
          </h3>
          <div className="grid-2" style={{ marginBottom: '1.1rem' }}>
            <div className="form-group">
              <label className="form-label">Train Number *</label>
              <input className="form-input" name="connectingTrainNumber" value={form.connectingTrainNumber} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Train Name *</label>
              <input className="form-input" name="connectingTrainName" value={form.connectingTrainName} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Final Destination *</label>
              <input className="form-input" list="station-suggestions" name="destinationStation" value={form.destinationStation} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label">Scheduled Dep (IST) *</label>
              <input type="time" className="form-input" name="connectingTrainDeparture" value={form.connectingTrainDeparture} onChange={handleChange} />
            </div>
          </div>

          <h3 style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--accent-primary)', marginBottom: '0.65rem' }}>
            3. TRANSFER & ALERTS
          </h3>
          <div className="grid-3" style={{ marginBottom: '1.25rem' }}>
            <div className="form-group">
              <label className="form-label">Transfer (min)</label>
              <input type="number" className="form-input" name="transferDuration" value={form.transferDuration} onChange={handleChange} min={0} />
            </div>
            <div className="form-group">
              <label className="form-label">Buffer (min)</label>
              <input type="number" className="form-input" name="safetyBuffer" value={form.safetyBuffer} onChange={handleChange} min={0} />
            </div>
            <div className="form-group">
              <label className="form-label">Email *</label>
              <input type="email" className="form-input" name="passengerEmail" value={form.passengerEmail} onChange={handleChange} />
              {errors.passengerEmail && <span className="form-error">{errors.passengerEmail}</span>}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button type="button" className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Start Monitoring
            </button>
          </div>
        </form>

        {/* Live Journey Preview */}
        <div className="card" style={{ borderTop: '4px solid var(--accent-primary)' }}>
          <div className="card-header">
            <div>
              <div className="text-muted" style={{ fontSize: '0.74rem', fontWeight: 600 }}>
                LIVE JOURNEY PREVIEW
              </div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                {form.sourceStation || 'Origin'} → {form.destinationStation || 'Destination'}
              </h3>
            </div>
            <RiskBadge risk={previewRisk} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
            <div style={{ padding: '0.85rem', background: 'var(--bg-subtle)', borderRadius: '8px' }}>
              <div style={{ fontWeight: 600 }}>{form.firstTrainNumber} • {form.firstTrainName}</div>
              <div className="text-muted">
                Dep {formatTime12h(form.firstTrainDeparture)} → Est. Arr {formatTime12h(form.firstTrainEstimatedArrival)} at {form.transferStation}
              </div>
            </div>

            <div style={{ padding: '0.85rem', background: 'var(--bg-subtle)', borderRadius: '8px' }}>
              <div style={{ fontWeight: 600 }}>{form.connectingTrainNumber} • {form.connectingTrainName}</div>
              <div className="text-muted">
                Dep {formatTime12h(form.connectingTrainDeparture)} from {form.transferStation} → {form.destinationStation}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '0.5rem', borderTop: '1px solid var(--border)' }}>
              <span className="text-muted">Calculated Connection Margin</span>
              <strong style={{ fontSize: '1rem' }}>{previewMargin} minutes</strong>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};
