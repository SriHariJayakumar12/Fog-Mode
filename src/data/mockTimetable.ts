import { AlternativeTrain } from '../types/train';

export const MOCK_ALTERNATIVE_TIMETABLE: AlternativeTrain[] = [
  {
    trainNumber: '12679',
    trainName: 'Coimbatore Intercity Express',
    origin: 'Salem Junction',
    destination: 'Coimbatore',
    departureTime: '11:30 AM',
    arrivalTime: '01:55 PM',
    duration: '2h 25m',
  },
  {
    trainNumber: '16382',
    trainName: 'Cape Express',
    origin: 'Salem Junction',
    destination: 'Coimbatore',
    departureTime: '12:45 PM',
    arrivalTime: '03:20 PM',
    duration: '2h 35m',
  },
  {
    trainNumber: '22651',
    trainName: 'Palakkad Express',
    origin: 'Salem Junction',
    destination: 'Coimbatore',
    departureTime: '02:15 PM',
    arrivalTime: '04:50 PM',
    duration: '2h 35m',
  },
  {
    trainNumber: '12243',
    trainName: 'Shatabdi Connecting Service',
    origin: 'Salem Junction',
    destination: 'Coimbatore',
    departureTime: '04:10 PM',
    arrivalTime: '06:25 PM',
    duration: '2h 15m',
  },
];
