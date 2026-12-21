import React from "react";
import { JourneyOption } from "../../types/trip";

function fmtTime(iso: string) {
  return new Date(iso).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export const TrainTable: React.FC<{
  trains: JourneyOption[];
  selectedId: string;
  onSelect: (train: JourneyOption) => void;
}> = ({ trains, selectedId, onSelect }) => (
  <div style={{ overflowX: "auto" }}>
    <table className="data-table">
      <thead>
        <tr>
          <th>Select</th>
          <th>Train</th>
          <th>Route</th>
          <th>Departs</th>
          <th>Duration</th>
          <th>Arrives</th>
          <th>Arrival platform</th>
        </tr>
      </thead>

      <tbody>
        {trains.map((train) => {
          const selected = train.journeyId === selectedId;

          return (
            <tr
              key={train.journeyId}
              onClick={() => onSelect(train)}
              style={{
                cursor: "pointer",
                background: selected ? "#164e78" : "#102f50",
                color: "#ffffff",
              }}
            >
              <td>
                <input
                  type="radio"
                  name="journey1-train"
                  checked={selected}
                  onChange={() => onSelect(train)}
                />
              </td>

              <td>
                <strong style={{ color: "#ffffff" }}>{train.trainName}</strong>
                <div style={{ fontSize: "0.78rem", color: "#b9d5eb" }}>
                  {train.trainNumber}
                </div>
              </td>

              <td>
                {train.fromStationName} → {train.toStationName}
              </td>
              <td>{fmtTime(train.departure)}</td>
              <td style={{ color: "#b9d5eb" }}>{train.durationMinutes} min</td>

              <td>
                <strong style={{ color: "#ffffff" }}>
                  {fmtTime(train.arrival)}
                </strong>
              </td>

              <td>Platform {train.arrivalPlatform}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  </div>
);
