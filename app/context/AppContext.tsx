import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Event, User, Ticket, AttendanceRequest, MOCK_EVENTS, MOCK_USERS, MOCK_TICKETS, MOCK_ATTENDANCE_REQUESTS, generateQRToken } from '../data/events';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  events: Event[];
  addEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (id: string, event: Partial<Event>) => void;
  deleteEvent: (id: string) => void;
  tickets: Ticket[];
  attendanceRequests: AttendanceRequest[];
  requestToAttend: (eventId: string) => void;
  approveRequest: (requestId: string) => void;
  declineRequest: (requestId: string) => void;
  getUserTickets: () => Ticket[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(MOCK_USERS[0]); // Default to first user
  const [events, setEvents] = useState<Event[]>(MOCK_EVENTS);
  const [tickets, setTickets] = useState<Ticket[]>(MOCK_TICKETS);
  const [attendanceRequests, setAttendanceRequests] = useState<AttendanceRequest[]>(MOCK_ATTENDANCE_REQUESTS);

  const addEvent = useCallback((event: Omit<Event, 'id'>) => {
    const newEvent: Event = {
      ...event,
      id: Date.now().toString(),
    };
    setEvents(prev => [...prev, newEvent]);
  }, []);

  const updateEvent = useCallback((id: string, updates: Partial<Event>) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  }, []);

  const deleteEvent = useCallback((id: string) => {
    setEvents(prev => prev.filter(e => e.id !== id));
  }, []);

  const requestToAttend = useCallback((eventId: string) => {
    if (!user) return;
    
    const existingRequest = attendanceRequests.find(
      r => r.eventId === eventId && r.userId === user.id
    );
    
    if (existingRequest) {
      alert('You have already requested to attend this event');
      return;
    }

    const newRequest: AttendanceRequest = {
      id: Date.now().toString(),
      eventId,
      userId: user.id,
      status: 'pending',
    };
    setAttendanceRequests(prev => [...prev, newRequest]);
    alert('Request sent! Waiting for approval.');
  }, [user, attendanceRequests]);

  const approveRequest = useCallback((requestId: string) => {
    setAttendanceRequests(prev => 
      prev.map(r => r.id === requestId ? { ...r, status: 'approved' } : r)
    );
    
    // Generate ticket for approved request
    const request = attendanceRequests.find(r => r.id === requestId);
    if (request) {
      const newTicket: Ticket = {
        id: Date.now().toString(),
        eventId: request.eventId,
        userId: request.userId,
        qrToken: generateQRToken(request.eventId, request.userId),
        status: 'valid',
      };
      setTickets(prev => [...prev, newTicket]);
    }
  }, [attendanceRequests]);

  const declineRequest = useCallback((requestId: string) => {
    setAttendanceRequests(prev => 
      prev.map(r => r.id === requestId ? { ...r, status: 'declined' } : r)
    );
  }, []);

  const getUserTickets = useCallback(() => {
    if (!user) return [];
    return tickets.filter(t => t.userId === user.id);
  }, [user, tickets]);

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        events,
        addEvent,
        updateEvent,
        deleteEvent,
        tickets,
        attendanceRequests,
        requestToAttend,
        approveRequest,
        declineRequest,
        getUserTickets,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
