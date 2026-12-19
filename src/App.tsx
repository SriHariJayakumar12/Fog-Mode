import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { RegisterJourneyPage } from './pages/RegisterJourneyPage';
import { JourneyDetailsPage } from './pages/JourneyDetailsPage';
import { NotificationsPage } from './pages/NotificationsPage';
import { AlternativesPage } from './pages/AlternativesPage';
import { DemoControlPage } from './pages/DemoControlPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/register" element={<RegisterJourneyPage />} />
        <Route path="/journeys/:id" element={<JourneyDetailsPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/alternatives" element={<AlternativesPage />} />
        <Route path="/demo" element={<DemoControlPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
