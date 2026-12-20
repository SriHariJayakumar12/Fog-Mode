import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Train, Snowflake, MapPin, ShieldCheck } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { api } from '../api';
import { Trip } from '../types/trip';
import { StatusPills } from '../components/trip/StatusPills';

export const HomePage: React.FC = () => {
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);

  useEffect(() => {
    api.getActiveTrip().then(setActiveTrip).catch(() => setActiveTrip(null));
  }, []);

  return (
    <AppLayout title="Winter journey monitor">
      <div className="winter-home">
        <section className="winter-hero">
          <div className="winter-hero-copy">
            <div className="winter-eyebrow"><Snowflake size={15} /> WINTER HACK EDITION</div>
            <h2>Never lose your <span>connection.</span></h2>
            <p>
              Keep your train connections in view through winter delays.
              Track your journey, understand transfer risk and stay one step ahead.
            </p>
            <div className="winter-hero-actions">
              <Link to="/journey-1" className="btn winter-primary">
                Plan a journey <ArrowRight size={17} />
              </Link>
            </div>
            <div className="winter-trust"><ShieldCheck size={16} /> Connection awareness for every leg of your trip</div>
          </div>
          <div className="winter-train-scene" aria-label="Illustration of a winter train wearing a Santa hat">
            <div className="winter-moon" />
            <div className="winter-skyline">✦　❄　✧　❄　✦</div>
            <div className="winter-train">
              <span className="santa-hat" aria-hidden="true">🎅</span>
              <span className="train-face">🚆</span>
              <span className="train-glow" />
            </div>
            <div className="winter-track" />
            <div className="winter-ground">❄　❄　❄　❄　❄　❄　❄</div>
            <div className="winter-scene-caption"><MapPin size={14} /> Your route. Your connection. One clear view.</div>
          </div>
          <div className="winter-ground-edge" />
        </section>

        <section className="winter-feature-row">
          <div className="winter-feature"><span className="feature-icon blue"><Train size={20} /></span><div><strong>Journey tracking</strong><small>Follow each connection</small></div></div>
          <div className="winter-feature"><span className="feature-icon green"><ShieldCheck size={20} /></span><div><strong>Risk awareness</strong><small>Understand transfer margins</small></div></div>
          <div className="winter-feature"><span className="feature-icon ice"><Snowflake size={20} /></span><div><strong>Winter-ready view</strong><small>Clear information in one place</small></div></div>
        </section>

        {activeTrip && activeTrip.status === 'RUNNING' && (
          <section className="winter-active-trip">
            <div className="winter-section-heading">
              <div><span className="winter-eyebrow">YOUR CURRENT JOURNEY</span><h3>Continue tracking</h3></div>
              <StatusPills connectionStatus={activeTrip.connectionStatus} />
            </div>
            <div className="winter-trip-route">
              <div><small>FROM</small><strong>{activeTrip.fromStation}</strong></div>
              <div className="winter-route-line"><Train size={22} /><span /></div>
              <div><small>TO</small><strong>{activeTrip.connectionToStation || activeTrip.toStation}</strong></div>
            </div>
            <div className="winter-trip-footer">
              <span>{activeTrip.trainName} · Delay +{activeTrip.totalDelayMinutes} min</span>
              <Link to={`/trip/${activeTrip.tripId}`} className="btn winter-primary">Open live trip <ArrowRight size={16}/></Link>
            </div>
          </section>
        )}
      </div>
    </AppLayout>
  );
};
