import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  Bell,
  Train,
  Sliders,
  User,
} from 'lucide-react';

interface AppLayoutProps {
  title: string;
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ title, children }) => {
  const navItems = [
    { to: '/dashboard', label: 'Dashboard', shortLabel: 'Home', icon: LayoutDashboard },
    { to: '/register', label: 'Register Journey', shortLabel: 'Register', icon: PlusCircle },
    { to: '/notifications', label: 'Notifications', shortLabel: 'Alerts', icon: Bell },
    { to: '/alternatives', label: 'Alternative Trains', shortLabel: 'Trains', icon: Train },
    { to: '/demo', label: 'Demo Simulator', shortLabel: 'Demo', icon: Sliders },
  ];

  return (
    <div className="app-layout">
      {/* Desktop Navy Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flex: 1 }}>
            <span className="brand-mark">FM</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#FFFFFF' }}>FOG MODE</div>
              <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.65)' }}>
                Never lose your connection
              </div>
            </div>
          </Link>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={17} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div
          style={{
            padding: '0.75rem',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.06)',
            fontSize: '0.74rem',
            color: 'rgba(255,255,255,0.75)',
          }}
        >
          <strong style={{ color: '#FFFFFF', display: 'block', marginBottom: '0.15rem' }}>
            Simulated MVP Mode
          </strong>
          Train updates are simulated for demonstration.
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <Link to="/" className="brand-mark" style={{ width: '26px', height: '26px', fontSize: '0.75rem' }}>
              FM
            </Link>
            <h1 style={{ fontSize: '1.05rem', fontWeight: 600 }}>{title}</h1>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="badge badge-sim">Simulated Data</span>
            <Link to="/notifications" className="btn btn-secondary btn-sm" aria-label="Notifications">
              <Bell size={15} />
            </Link>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
              }}
            >
              <User size={15} />
              <span>Passenger</span>
            </div>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="Mobile navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{item.shortLabel}</span>
            </NavLink>
          );
        })}
      </nav>
    </div>
  );
};
