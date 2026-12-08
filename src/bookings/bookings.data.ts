
export type MeetingRoom =
  | 'R301'
  | 'R302'
  | 'R401'
  | 'R402';

export interface Booking {
  id: number;
  room: MeetingRoom;
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const bookings: Booking[] = [
  {
    id: 1,
    room: 'R301',
    bookedBy: 'สมชาย',
    date: '2026-12-10',
    startHour: 9,
    hours: 2,
  },
  {
    id: 2,
    room: 'R302',
    bookedBy: 'สมหญิง',
    date: '2026-12-11',
    startHour: 13,
    hours: 1,
  },
  {
    id: 3,
    room: 'R401',
    bookedBy: 'John',
    date: '2026-12-12',
    startHour: 10,
    hours: 3,
  },
  {
    id: 4,
    room: 'R402',
    bookedBy: 'David',
    date: '2026-12-13',
    startHour: 14,
    hours: 2,
  },
];
