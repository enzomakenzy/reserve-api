import * as z from "zod";;

export const authenticateBodySchema = z.object({
  email: z
    .email("Invalid email")
    .trim(),
  password: z
    .string("Password is required")
    .trim()
    .min(1, "Password is required")
}, "Authenticate body is required");

export type authenticateBodyDTO = z.infer<typeof authenticateBodySchema>;
