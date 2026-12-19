export interface TrainSegment {
  trainNumber: string;
  trainName: string;
  originStation: string;
  destinationStation: string;
  scheduledDeparture: string; // HH:mm (24h IST)
  scheduledArrival?: string;  // HH:mm (24h IST)
  estimatedArrival?: string;  // HH:mm (24h IST)
}

export interface AlternativeTrain {
  trainNumber: string;
  trainName: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
}
