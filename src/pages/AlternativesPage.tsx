import React from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { mockJourneyService } from '../services/mockJourneyService';

export const AlternativesPage: React.FC = () => {
  const alternatives = mockJourneyService.getAlternatives();

  return (
    <AppLayout title="Alternative Trains">
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Alternative Connecting Services</h2>
            <p className="text-muted">
              Alternative services are based on sample timetable information. Availability and booking are not verified.
            </p>
          </div>
          <span className="badge badge-sim">Sample Timetable</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Train No.</th>
                <th>Train Name</th>
                <th>Origin</th>
                <th>Destination</th>
                <th>Departure</th>
                <th>Arrival</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {alternatives.map((alt) => (
                <tr key={alt.trainNumber}>
                  <td><strong>{alt.trainNumber}</strong></td>
                  <td>{alt.trainName}</td>
                  <td>{alt.origin}</td>
                  <td>{alt.destination}</td>
                  <td><strong>{alt.departureTime}</strong></td>
                  <td>{alt.arrivalTime}</td>
                  <td className="text-muted">{alt.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
};
