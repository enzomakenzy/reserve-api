import * as z from "zod";;

export const createUserSchema = z.object({
  name: z
    .string("Name must be a string and cannot be empty")
    .min(1, "Name is required")
    .max(175, "Name must be at most 175 characters long")
    .trim(),
  email: z
    .email("Invalid email")
    .max(200, "Email must be at most 200 characters long"),
  password: z
    .string("Password is required and must be a string")
    .trim()
    .min(6, "Password must be at least 6 characters long")
    .max(100, "Password must be at most 100 characters long")
    .regex(/(?=.*[a-z])/, "Password must contain at least one lowercase letter")
    .regex(/(?=.*[A-Z])/, "Password must contain at least one uppercase letter")
    .regex(/(?=.*\d)/, "Password must contain at least one number")
    .regex(/(?=.*[^a-zA-Z0-9])/, "Password must contain at least one special character (ex: !@#$)"),
}, "User body is required");

export type CreateUserDTO = z.infer<typeof createUserSchema>;
