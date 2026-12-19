import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Clock, Bell, Train } from 'lucide-react';
import { RiskBadge } from '../components/risk/RiskBadge';
import { SimulatedBanner } from '../components/common/SimulatedBanner';
import { classifyRisk } from '../utils/riskCalculator';

export const LandingPage: React.FC = () => {
  const [previewDelay, setPreviewDelay] = useState<number>(15);
  const previewMargin = 20 - previewDelay; // 10:40 - (10:10 + delay) - 5m transfer - 5m buffer
  const previewRisk = classifyRisk(previewMargin);

  return (
    <div style={{ background: 'var(--bg-primary)', minHeight: '100vh' }}>
      {/* Navy Top Navigation */}
      <header
        style={{
          background: 'var(--navy-900)',
          color: '#FFFFFF',
          padding: '0 1.5rem',
        }}
      >
        <div
          style={{
            maxWidth: '1160px',
            margin: '0 auto',
            height: '64px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span className="brand-mark">FM</span>
            <div>
              <span style={{ fontWeight: 700, fontSize: '1.05rem', letterSpacing: '0.02em' }}>FOG MODE</span>
            </div>
          </div>

          <nav style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', fontSize: '0.875rem' }}>
            <a href="#how-it-works" style={{ color: 'rgba(255,255,255,0.8)' }}>How it works</a>
            <a href="#features" style={{ color: 'rgba(255,255,255,0.8)' }}>Features</a>
            <Link to="/dashboard" className="btn btn-secondary btn-sm">
              Open App
            </Link>
            <Link to="/register" className="btn btn-primary btn-sm">
              Get Started
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section style={{ maxWidth: '1160px', margin: '0 auto', padding: '3.5rem 1.5rem 2.5rem' }}>
        <div className="grid-2" style={{ alignItems: 'center', gap: '2.5rem' }}>
          <div>
            <SimulatedBanner label="Never lose your connection • Simulated MVP" />
            <h1
              style={{
                fontSize: '2.5rem',
                fontWeight: 700,
                lineHeight: 1.15,
                marginTop: '1rem',
                letterSpacing: '-0.02em',
                color: 'var(--navy-900)',
              }}
            >
              Every connection deserves a second chance.
            </h1>
            <p
              style={{
                fontSize: '1.05rem',
                color: 'var(--text-secondary)',
                marginTop: '1rem',
                maxWidth: '520px',
              }}
            >
              Train delays happen. Missing your connection doesn't have to. Monitor your two-train
              journey, track your real transfer margin, and know what to do next.
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.75rem', flexWrap: 'wrap' }}>
              <Link to="/dashboard" className="btn btn-primary">
                Monitor my journey <ArrowRight size={16} />
              </Link>
              <Link to="/demo" className="btn btn-secondary">
                Try Delay Simulator
              </Link>
            </div>
          </div>

          {/* Interactive Journey Preview */}
          <div className="card" style={{ padding: '1.5rem', borderTop: '4px solid var(--accent-primary)' }}>
            <div className="card-header" style={{ marginBottom: '0.85rem' }}>
              <div>
                <div className="text-muted" style={{ fontSize: '0.74rem', fontWeight: 600 }}>
                  INTERACTIVE CONNECTION PREVIEW
                </div>
                <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy-900)' }}>
                  Chennai → Coimbatore (via Salem Jn)
                </div>
              </div>
              <RiskBadge risk={previewRisk} />
            </div>

            <div
              style={{
                background: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '0.9rem',
                marginBottom: '1rem',
                fontSize: '0.85rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <span className="text-muted">12673 Chennai Express</span>
                <strong>+{previewDelay}m delay</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                <span className="text-muted">12675 Coimbatore Express</span>
                <strong>Dep: 10:40 AM</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="text-muted">Available Connection Margin</span>
                <strong>{previewMargin} minutes</strong>
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '0.35rem' }}>
                <span className="text-muted">Simulate First Train Delay</span>
                <strong>{previewDelay} min</strong>
              </div>
              <input
                type="range"
                min={0}
                max={35}
                value={previewDelay}
                onChange={(e) => setPreviewDelay(Number(e.target.value))}
                style={{ width: '100%' }}
                aria-label="Simulate delay"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How Fog Mode Works */}
      <section id="how-it-works" style={{ maxWidth: '1160px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--navy-900)' }}>
          How Fog Mode works
        </h2>
        <div className="grid-3">
          <div className="card">
            <Train size={20} color="var(--accent-primary)" />
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '0.75rem' }}>
              1. Register Two-Train Journey
            </h3>
            <p className="text-muted" style={{ marginTop: '0.4rem' }}>
              Add your first train, connecting train, transfer station, and platform transfer time.
            </p>
          </div>
          <div className="card">
            <Clock size={20} color="var(--accent-primary)" />
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '0.75rem' }}>
              2. Track Connection Margin
            </h3>
            <p className="text-muted" style={{ marginTop: '0.4rem' }}>
              We calculate your net transfer window after subtracting walking time and safety buffer.
            </p>
          </div>
          <div className="card">
            <Bell size={20} color="var(--accent-primary)" />
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginTop: '0.75rem' }}>
              3. Act on Early Alerts
            </h3>
            <p className="text-muted" style={{ marginTop: '0.4rem' }}>
              Get notified when risk escalates and browse alternative connecting trains immediately.
            </p>
          </div>
        </div>
      </section>

      {/* Risk Classifications */}
      <section id="features" style={{ maxWidth: '1160px', margin: '0 auto', padding: '2rem 1.5rem 3.5rem' }}>
        <h2 style={{ fontSize: '1.35rem', fontWeight: 700, marginBottom: '1.25rem', color: 'var(--navy-900)' }}>
          Clear Connection Risk Indicators
        </h2>
        <div className="grid-4">
          <div className="card">
            <RiskBadge risk="SAFE" />
            <p className="text-muted" style={{ marginTop: '0.65rem' }}>
              Margin &gt; 15 minutes. Comfortable transfer window.
            </p>
          </div>
          <div className="card">
            <RiskBadge risk="CAUTION" />
            <p className="text-muted" style={{ marginTop: '0.65rem' }}>
              Margin 5–15 minutes. Watch for additional delays.
            </p>
          </div>
          <div className="card">
            <RiskBadge risk="HIGH RISK" />
            <p className="text-muted" style={{ marginTop: '0.65rem' }}>
              Margin 0–5 minutes. Tight transfer; check alternatives.
            </p>
          </div>
          <div className="card">
            <RiskBadge risk="LIKELY MISSED" />
            <p className="text-muted" style={{ marginTop: '0.65rem' }}>
              Margin &lt; 0 minutes. Connection likely missed.
            </p>
          </div>
        </div>
      </section>

      <footer
        style={{
          borderTop: '1px solid var(--border)',
          background: 'var(--bg-surface)',
          padding: '1.5rem',
          textAlign: 'center',
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
        }}
      >
        FOG MODE — Never lose your connection. • AWS Winter Hacks 2026 MVP (Simulated Train Data)
      </footer>
    </div>
  );
};
