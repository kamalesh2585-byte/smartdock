import { createMockRepository } from '../repositories/mock';
import type { BookingInput } from '../types/domain';
import { z } from 'zod';
export const bookingSchema = z.object({
  warehouseId: z.string().min(1),
  vehicleId: z.string().min(1),
  operation: z.enum(['Loading', 'Unloading']),
  cargo: z.enum(['General', 'Refrigerated']),
  date: z.iso.date(),
  time: z
    .string()
    .regex(/^(0[8-9]|1[0-7]):00$/, 'Select a time between 08:00 and 17:00'),
});
export const repository = createMockRepository();
export const operations = {
  snapshot: () => repository.snapshot(),
  book: (input: BookingInput) =>
    repository.createBooking(bookingSchema.parse(input)),
  cancel: (id: string) => repository.cancelBooking(id),
};
