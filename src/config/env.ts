import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(5000),
  REDIS_HOST: z.string(),
  REDIS_PORT: z.coerce.number(),
  REDIS_PASSWORD: z.string(),
  REDIS_USERNAME: z.string(),
});

export const env = envSchema.parse(process.env);
