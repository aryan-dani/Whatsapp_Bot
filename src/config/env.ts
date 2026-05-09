import { z } from "zod";
import dotenv from "dotenv";

dotenv.config({ override: true });

const envSchema = z.object({
  PORT: z.string().default("8080"),
  WHATSAPP_TOKEN: z
    .string()
    .min(1, "WHATSAPP_TOKEN is required")
    .transform((s) => s.trim()),
  PHONE_NUMBER_ID: z
    .string()
    .min(1, "PHONE_NUMBER_ID is required")
    .transform((s) => s.trim()),
  VERIFY_TOKEN: z
    .string()
    .min(1, "VERIFY_TOKEN is required")
    .transform((s) => s.trim()),
  GROQ_API_KEY: z.string().optional().transform((s) => s?.trim()),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  console.error("❌ Invalid environment variables:", parsedEnv.error.format());
  process.exit(1);
}

export const env = parsedEnv.data;
