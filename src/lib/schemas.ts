import { z } from 'zod';

export const bookingSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  vehicleNumber: z.string().min(4, { message: "Vehicle plate number must be at least 4 characters." }),
  vehicleType: z.enum(['Car', 'Motorcycle', 'SUV', 'Van']),
  bookingDate: z.date({ required_error: 'Please select a date.' }),
  bookingTime: z.string().min(1, { message: 'Please select a time.' }),
});
