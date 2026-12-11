export type UserRole = 'user' | 'admin';
export type BookingStatus = 'confirmed' | 'cancelled';

export interface User {
  id: number;
  name: string;
  email: string;
  password_hash: string;
  role: UserRole;
  created_at: string;
}

export type PublicUser = Omit<User, 'password_hash'>;

export interface CreateUserInput {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface CreateUserRecord {
  name: string;
  email: string;
  password_hash: string;
  role?: UserRole;
}

export interface Event {
  id: number;
  code: string;
  name: string;
  venue: string;
  category: string;
  event_date: string;
  ticket_price: number;
  seats_available: number;
  created_at: string;
  updated_at: string;
}

export interface CreateEventInput {
  code: string;
  name: string;
  venue: string;
  category: string;
  event_date: string;
  ticket_price: number;
  seats_available: number;
}

export interface Booking {
  id: number;
  user_id: number;
  event_id: number;
  tickets: number;
  total_price: number;
  status: BookingStatus;
  booked_at: string;
  cancelled_at: string | null;
}

export interface CreateBookingInput {
  user_id: number;
  event_id: number;
  tickets: number;
}