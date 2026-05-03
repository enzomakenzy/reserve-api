import z from "zod";

export const envSchema = z.object({
  NODE_ENV: z.enum(["dev", "test", "production"]).default("dev"),
  PORT: z.coerce.number().default(3333),
  DATABASE_URL: z.url(),
  DATABASE_SCHEMA: z.string().optional(),
  JWT_SECRET: z.coerce.string()
});

export type EnvDTO = z.infer<typeof envSchema>;
