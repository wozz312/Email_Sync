export interface Company {
  id: string;
  company_number: string;
  name: string;
  registered_address: string;
  created_at: string;
  updated_at: string;
  logo?: string;
  summary: string;
  tags: string[];
  location: {
    city: string;
    region: string;
  };
  size: CompanySize;
  industry: string;
  founded: number;
  website?: string;
  contactEmail?: string;
  directors?: Director[];
}

export interface Director {
  id: string;
  company_id: string;
  name: string;
  appointed_date: string;
  created_at: string;
  updated_at: string;
}

export type CompanySize = 'solo' | 'small' | 'medium' | 'large' | 'enterprise';

export interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  role?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  description?: string;
  location?: string;
  attendees?: string[];
  importance?: 'low' | 'medium' | 'high' | 'critical';
}

export interface CalendarProvider {
  id: string;
  name: string;
  type: 'outlook' | 'google' | 'other';
  connected: boolean;
  lastSynced?: Date;
}

export interface MeetingProposal {
  id: string;
  title: string;
  duration: number; // in minutes
  proposedTimes: TimeSlot[];
  organizer: string;
  attendees: Attendee[];
  description?: string;
  isExternal: boolean;
}

export interface Attendee {
  id: string;
  name: string;
  email: string;
  availability: TimeSlot[];
  confirmed?: boolean;
  importance: 'low' | 'medium' | 'high' | 'critical';
}

export interface TimeSlot {
  start: Date;
  end: Date;
  available: boolean;
  participants?: string[]; // IDs of available participants
}

export interface CompanyConnection {
  id: string;
  companyName: string;
  status: 'pending' | 'approved' | 'rejected';
  initiator: string;
  responder?: string;
}

export interface Connection {
  id: string;
  requesterId: string;
  targetId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: string;
  message?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  type: 'connection' | 'match' | 'system';
  actionUrl?: string;
}