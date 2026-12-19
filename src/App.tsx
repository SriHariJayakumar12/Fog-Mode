import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { Journey1Page } from './pages/Journey1Page';
import { Journey2Page } from './pages/Journey2Page';
import { ReviewPage } from './pages/ReviewPage';
import { LiveTripPage } from './pages/LiveTripPage';
import { SplashScreen } from './components/common/SplashScreen';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return <SplashScreen />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/journey-1" element={<Journey1Page />} />
        <Route path="/journey-2" element={<Journey2Page />} />
        <Route path="/review" element={<ReviewPage />} />
        <Route path="/trip/:id" element={<LiveTripPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
