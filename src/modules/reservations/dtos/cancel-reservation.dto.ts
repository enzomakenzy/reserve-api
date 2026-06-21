import { z } from "zod";

export const cancelReservationBodySchema = z.object({
  reservationId: z.uuid("Invalid id"),
  userId: z.uuid("Invalid id")
});

export type CancelReservationBodyDTO = z.infer<typeof cancelReservationBodySchema>;
