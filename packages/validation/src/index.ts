import { z } from "zod";

export const environmentSchema = z.object({
  NODE_ENV: z.enum([
    "development",
    "production",
    "test"
  ]).default("development"),

  API_PORT: z.coerce.number()
    .int()
    .min(1)
    .max(65535)
    .default(4000),

  DATABASE_URL: z.string().url()
});

export const createApiSchema = z.object({
  name: z.string().min(3).max(150),
  slug: z.string()
    .min(3)
    .max(150)
    .regex(/^[a-z0-9-]+$/),
  description: z.string().max(5000).optional(),
  categoryId: z.string().uuid().optional()
});

export type CreateApiInput = z.infer<
  typeof createApiSchema
>;
