import type {
  Appointment,
  BookingInput,
  Snapshot,
  Vehicle,
} from '../types/domain';
export interface OperationsRepository {
  snapshot(): Promise<Snapshot>;
  createBooking(input: BookingInput): Promise<Appointment>;
  cancelBooking(id: string): Promise<void>;
  addVehicle(vehicle: Omit<Vehicle, 'id'>): Promise<void>;
  markNotificationsRead(): Promise<void>;
}
// Future server adapters implement these boundaries. No frontend role is authoritative.
export interface AuthService {
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
}
export interface GateService {
  verifyPass(token: string): Promise<{ appointmentId: string }>;
}
export interface NotificationProvider {
  deliver(eventId: string): Promise<void>;
}
