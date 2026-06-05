import z from "zod";

export const createResourceBodySchema = z.object({
  name: z
    .string("The resource name is required")
    .trim()
    .min(3, "The resource name must be at least 3 characters")
    .max(175, "The resource name must be at most 175 characters"),
  type: z
    .enum(["ROOM", "EQUIPMENT"], "The resource type is required"),
  isActive: z
    .boolean()
    .default(true),
}, "The resource body is required");

export type CreateResourceBodyDTO = z.infer<typeof createResourceBodySchema>;
