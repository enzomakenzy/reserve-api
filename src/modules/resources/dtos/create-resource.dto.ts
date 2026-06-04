import z from "zod";

export const createResourceBodySchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "O nome deve ter pelo menos 3 caracteres")
    .max(175, "O nome deve ter no máximo 175 caracteres"),
  type: z
    .enum(["ROOM", "EQUIPMENT"], "The resource type is required"),
  isActive: z
    .boolean()
    .default(true),
}, "The resource body is required");

export type CreateResourceBodyDTO = z.infer<typeof createResourceBodySchema>;
