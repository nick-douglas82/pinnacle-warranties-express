import { z } from "zod";

const envSchema = z.object({
  VITE_TRPC_URL: z.string().url("VITE_TRPC_URL must be a valid URL"),
});

export const env = envSchema.parse({
  VITE_TRPC_URL: import.meta.env.VITE_TRPC_URL,
});
