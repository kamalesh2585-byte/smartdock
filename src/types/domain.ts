export type Status =
  | 'REQUESTED'
  | 'CONFIRMED'
  | 'CHECKED_IN'
  | 'WAITING'
  | 'DOCK_ASSIGNED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'CHECKED_OUT'
  | 'REJECTED'
  | 'CANCELLED'
  | 'NO_SHOW';
export interface Warehouse {
  id: string;
  name: string;
  city: string;
  timezone: string;
}
export interface Vehicle {
  id: string;
  registration: string;
  type: 'Trailer' | 'Rigid';
  length: number;
}
export interface Dock {
  id: string;
  name: string;
  warehouseId: string;
  type: 'General' | 'Refrigerated';
  maintenance: boolean;
  maxLength: number;
}
export interface Appointment {
  id: string;
  reference: string;
  warehouseId: string;
  vehicleId: string;
  carrier: string;
  operation: 'Loading' | 'Unloading';
  cargo: string;
  startsAt: string;
  endsAt: string;
  dockId: string;
  status: Status;
}
export interface BookingInput {
  warehouseId: string;
  vehicleId: string;
  operation: 'Loading' | 'Unloading';
  cargo: 'General' | 'Refrigerated';
  date: string;
  time: string;
}
export interface Notification {
  id: string;
  title: string;
  read: boolean;
}
export interface Snapshot {
  appointments: Appointment[];
  vehicles: Vehicle[];
  warehouses: Warehouse[];
  docks: Dock[];
  notifications: Notification[];
}
