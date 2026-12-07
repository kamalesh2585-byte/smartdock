import type { OperationsRepository } from './contracts';
import type { Appointment, BookingInput, Snapshot } from '../types/domain';
export const DEMO_DATE = '2026-12-07';
const initial: Snapshot = {
  warehouses: [
    {
      id: 'chennai',
      name: 'Chennai Distribution Center',
      city: 'Chennai, Tamil Nadu',
      timezone: 'Asia/Kolkata',
    },
    {
      id: 'bengaluru',
      name: 'Bengaluru Logistics Hub',
      city: 'Bengaluru, Karnataka',
      timezone: 'Asia/Kolkata',
    },
  ],
  vehicles: [
    { id: 'v1', registration: 'TN 22 BK 4821', type: 'Trailer', length: 16 },
    { id: 'v2', registration: 'KA 01 MN 9023', type: 'Rigid', length: 10 },
  ],
  docks: Array.from({ length: 8 }, (_, i) => ({
    id: `d${i + 1}`,
    name: `Dock ${String(i + 1).padStart(2, '0')}`,
    warehouseId: i < 6 ? 'chennai' : 'bengaluru',
    type: i === 4 ? 'Refrigerated' : 'General',
    maintenance: i === 5,
    maxLength: 18,
  })),
  appointments: Array.from({ length: 10 }, (_, i) => ({
    id: `a${i}`,
    reference: `SD-${1042 + i}`,
    warehouseId: i < 8 ? 'chennai' : 'bengaluru',
    vehicleId: i % 2 ? 'v2' : 'v1',
    carrier: [
      'Blue Dart Logistics',
      'Delhivery Freight',
      'TCI Express',
      'VRL Logistics',
    ][i % 4],
    operation: i % 3 ? 'Unloading' : 'Loading',
    cargo: i === 4 ? 'Refrigerated' : 'General',
    startsAt: `${DEMO_DATE}T${String(8 + i).padStart(2, '0')}:00:00+05:30`,
    endsAt: `${DEMO_DATE}T${String(9 + i).padStart(2, '0')}:00:00+05:30`,
    dockId: i < 8 ? `d${(i % 5) + 1}` : `d${i - 1}`,
    status: (
      [
        'COMPLETED',
        'IN_PROGRESS',
        'IN_PROGRESS',
        'WAITING',
        'CHECKED_IN',
        'CONFIRMED',
        'CONFIRMED',
        'NO_SHOW',
        'CONFIRMED',
        'CONFIRMED',
      ] as const
    )[i],
  })),
  notifications: [
    {
      id: 'n1',
      title: 'Dock 06 is unavailable for planned maintenance.',
      read: false,
    },
    {
      id: 'n2',
      title: 'Demo schedule loaded. Changes reset when you reload.',
      read: false,
    },
  ],
};
export function createMockRepository(): OperationsRepository {
  const data: Snapshot = structuredClone(initial);
  return {
    async snapshot() {
      return structuredClone(data);
    },
    async createBooking(input: BookingInput) {
      const start = new Date(`${input.date}T${input.time}:00+05:30`);
      const end = new Date(start.getTime() + 3600000);
      const vehicle = data.vehicles.find((v) => v.id === input.vehicleId);
      if (
        !vehicle ||
        !data.warehouses.some((w) => w.id === input.warehouseId) ||
        !Number.isFinite(start.getTime())
      )
        throw new Error(
          'Select a valid warehouse, vehicle and appointment time.',
        );
      const dock = data.docks.find(
        (d) =>
          d.warehouseId === input.warehouseId &&
          !d.maintenance &&
          d.maxLength >= vehicle.length &&
          (input.cargo !== 'Refrigerated' || d.type === 'Refrigerated') &&
          !data.appointments.some(
            (a) =>
              a.dockId === d.id &&
              !['CANCELLED', 'REJECTED', 'NO_SHOW'].includes(a.status) &&
              new Date(a.startsAt) < end &&
              new Date(a.endsAt) > start,
          ),
      );
      if (!dock)
        throw new Error(
          'No compatible demo dock is available. Choose another time.',
        );
      const id = crypto.randomUUID();
      const appointment: Appointment = {
        ...input,
        id,
        reference: `SD-${id.slice(0, 8).toUpperCase()}`,
        carrier: 'Demo driver',
        startsAt: start.toISOString(),
        endsAt: end.toISOString(),
        dockId: dock.id,
        status: 'CONFIRMED',
      };
      data.appointments.push(appointment);
      data.notifications.unshift({
        id: crypto.randomUUID(),
        title: `${appointment.reference} confirmed in demo mode.`,
        read: false,
      });
      return appointment;
    },
    async cancelBooking(id) {
      const a = data.appointments.find((a) => a.id === id);
      if (!a || !['REQUESTED', 'CONFIRMED'].includes(a.status))
        throw new Error(
          'Only requested or confirmed demo appointments can be cancelled.',
        );
      a.status = 'CANCELLED';
      data.notifications.unshift({
        id: crypto.randomUUID(),
        title: `${a.reference} cancelled in demo mode.`,
        read: false,
      });
    },
    async addVehicle(vehicle) {
      if (
        data.vehicles.some(
          (v) =>
            v.registration.toUpperCase() === vehicle.registration.toUpperCase(),
        )
      )
        throw new Error('This vehicle is already registered.');
      data.vehicles.push({ ...vehicle, id: crypto.randomUUID() });
    },
    async markNotificationsRead() {
      data.notifications.forEach((n) => (n.read = true));
    },
  };
}
