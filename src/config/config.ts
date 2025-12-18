import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.string().default('4000'),
  DATABASE_URL: z.string().url(),
  NHTSA_BASE_URL: z.string().url().default('https://vpic.nhtsa.dot.gov/api/vehicles'),
  LOG_LEVEL: z
    .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
    .default('info')
});

const parsed = schema.parse({
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,
  DATABASE_URL: process.env.DATABASE_URL,
  NHTSA_BASE_URL: process.env.NHTSA_BASE_URL,
  LOG_LEVEL: process.env.LOG_LEVEL
});

export const config = {
  env: parsed.NODE_ENV,
  port: Number(parsed.PORT),
  dbUrl: parsed.DATABASE_URL,
  nhtsaBaseUrl: parsed.NHTSA_BASE_URL,
  logLevel: parsed.LOG_LEVEL
};
