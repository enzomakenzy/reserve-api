import { z } from "zod";

export const createReservationBodySchema = z.object({
  startDate: z.coerce.date("Invalid start date"),
  endDate: z.coerce.date("Invalid end date"),
  userId: z.uuid("Invalid id"),
  resourceId: z.uuid("Invalid id")
});

export type CreateReservationBodyDTO = z.infer<typeof createReservationBodySchema>;
