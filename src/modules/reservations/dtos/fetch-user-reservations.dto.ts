import z from "zod";

export const fetchUserReservationsQuerySchema = z.object({
  userId: z.uuid("Invalid id"),
  page: z
    .coerce
    .number("The page must be a number")
    .min(1)
    .default(1),
  status: z
    .enum(["PENDING", "ACTIVE", "CANCELED", "COMPLETED"], "The resource type must be ROOM or EQUIPMENT")
    .optional()
});

export type FetchUserReservationsQueryDTO = z.infer<typeof fetchUserReservationsQuerySchema>;
