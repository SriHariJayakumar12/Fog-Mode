import { useEffect, useState, useCallback } from 'react';
import { api } from '../api';
import { Trip } from '../types/trip';

export function useTripPolling(tripId: string | undefined, intervalMs = 6000) {
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchTrip = useCallback(async () => {
    if (!tripId) return;
    try {
      const data = await api.getTrip(tripId);
      setTrip(data);
      setError('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load trip');
    } finally {
      setLoading(false);
    }
  }, [tripId]);

  useEffect(() => {
    fetchTrip();
  }, [fetchTrip]);

  useEffect(() => {
    if (!tripId || trip?.status !== 'RUNNING') return;
    const timer = setInterval(fetchTrip, intervalMs);
    return () => clearInterval(timer);
  }, [tripId, trip?.status, intervalMs, fetchTrip]);

  return { trip, setTrip, loading, error, refresh: fetchTrip };
}
