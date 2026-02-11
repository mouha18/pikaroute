export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  price: number;
  organizerId: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'attendee' | 'organizer';
  avatar?: string;
}

export interface Ticket {
  id: string;
  eventId: string;
  userId: string;
  qrToken: string;
  status: 'valid' | 'used' | 'cancelled';
}

export interface AttendanceRequest {
  id: string;
  eventId: string;
  userId: string;
  status: 'pending' | 'approved' | 'declined';
}

export const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: 'Tech Conference 2026',
    description: 'Annual technology conference featuring the latest in AI, Web3, and Cloud computing.',
    date: '2026-03-15',
    location: 'Convention Center, San Francisco',
    price: 299,
    organizerId: 'org1',
  },
  {
    id: '2',
    title: 'Music Festival',
    description: 'Three days of non-stop music featuring top artists from around the world.',
    date: '2026-04-20',
    location: 'Central Park, New York',
    price: 150,
    organizerId: 'org1',
  },
  {
    id: '3',
    title: 'Startup Pitch Night',
    description: 'Watch emerging startups pitch their ideas to top VCs.',
    date: '2026-02-28',
    location: 'Innovation Hub, Austin',
    price: 50,
    organizerId: 'org1',
  },
  {
    id: '4',
    title: 'Art Exhibition Opening',
    description: 'Exclusive opening night for contemporary art exhibition.',
    date: '2026-03-05',
    location: 'Modern Art Museum, Los Angeles',
    price: 75,
    organizerId: 'org1',
  },
  {
    id: '5',
    title: 'Developer Workshop',
    description: 'Hands-on workshop covering React Native and Expo Router.',
    date: '2026-02-14',
    location: 'Tech Campus, Seattle',
    price: 199,
    organizerId: 'org1',
  },
];

export const MOCK_USERS: User[] = [
  {
    id: 'user1',
    name: 'John Doe',
    email: 'john@example.com',
    role: 'attendee',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=john',
  },
  {
    id: 'org1',
    name: 'Event Organizer',
    email: 'organizer@example.com',
    role: 'organizer',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=organizer',
  },
];

export const MOCK_TICKETS: Ticket[] = [
  {
    id: 'ticket1',
    eventId: '1',
    userId: 'user1',
    qrToken: 'QR-EVT1-USR1-2026',
    status: 'valid',
  },
];

export const MOCK_ATTENDANCE_REQUESTS: AttendanceRequest[] = [
  {
    id: 'req1',
    eventId: '1',
    userId: 'user1',
    status: 'approved',
  },
];

export const generateQRToken = (eventId: string, userId: string): string => {
  return `QR-EVT${eventId}-USR${userId}-${Date.now()}`;
};
