import { describe, it, expect } from 'vitest';
import { createMockRepository } from '../../src/repositories/mock';
import { bookingSchema } from '../../src/services/operations';
const input = {
  warehouseId: 'chennai',
  vehicleId: 'v1',
  operation: 'Loading' as const,
  cargo: 'General' as const,
  date: '2026-12-08',
  time: '10:00',
};
describe('Phase 1 mock repository', () => {
  it('returns isolated snapshots', async () => {
    const r = createMockRepository();
    const a = await r.snapshot();
    a.appointments.length = 0;
    expect((await r.snapshot()).appointments.length).toBe(10);
  });
  it('books a compatible dock and creates an in-app event', async () => {
    const r = createMockRepository();
    const a = await r.createBooking(input);
    const data = await r.snapshot();
    expect(a.status).toBe('CONFIRMED');
    expect(data.notifications[0].title).toContain(a.reference);
    expect(data.docks.find((d) => d.id === a.dockId)?.maintenance).toBe(false);
  });
  it('excludes overlaps and rejects when eligible docks are full', async () => {
    const r = createMockRepository();
    const results = [];
    for (let i = 0; i < 5; i++) results.push(await r.createBooking(input));
    expect(new Set(results.map((a) => a.dockId)).size).toBe(5);
    await expect(r.createBooking(input)).rejects.toThrow('No compatible');
  });
  it('uses the refrigerated dock and allows adjacent intervals', async () => {
    const r = createMockRepository();
    const a = await r.createBooking({ ...input, cargo: 'Refrigerated' });
    expect(a.dockId).toBe('d5');
    await expect(
      r.createBooking({ ...input, cargo: 'Refrigerated' }),
    ).rejects.toThrow();
    await expect(
      r.createBooking({ ...input, cargo: 'Refrigerated', time: '11:00' }),
    ).resolves.toBeDefined();
  });
  it('preserves cancellation history and releases a slot', async () => {
    const r = createMockRepository();
    const a = await r.createBooking({ ...input, cargo: 'Refrigerated' });
    await r.cancelBooking(a.id);
    expect(
      (await r.snapshot()).appointments.find((x) => x.id === a.id)?.status,
    ).toBe('CANCELLED');
    await expect(
      r.createBooking({ ...input, cargo: 'Refrigerated' }),
    ).resolves.toBeDefined();
  });
  it('rejects cancellation of active operations', async () => {
    await expect(createMockRepository().cancelBooking('a1')).rejects.toThrow();
  });
  it('rejects an overlength vehicle', async () => {
    const r = createMockRepository();
    await r.addVehicle({
      registration: 'TEST 12345',
      type: 'Trailer',
      length: 22,
    });
    const v = (await r.snapshot()).vehicles.at(-1)!;
    await expect(
      r.createBooking({ ...input, vehicleId: v.id }),
    ).rejects.toThrow();
  });
  it('validates date and operating-time inputs', () => {
    expect(
      bookingSchema.safeParse({ ...input, date: '2026-02-30' }).success,
    ).toBe(false);
    expect(bookingSchema.safeParse({ ...input, time: '22:00' }).success).toBe(
      false,
    );
  });
});
