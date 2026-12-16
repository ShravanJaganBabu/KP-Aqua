import dotenv from 'dotenv'
import { z } from 'zod'

dotenv.config()

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  APP_VERSION: z.string().trim().min(1).default('1.0.0'),
  MONGODB_URI: z
    .string()
    .trim()
    .default('mongodb://127.0.0.1:27017/kp_aqua_system')
    .refine((val) => val.startsWith('mongodb://') || val.startsWith('mongodb+srv://'), {
      message: 'MONGODB_URI must start with mongodb:// or mongodb+srv://',
    })
    .refine((val) => !/<password>|<username>|<cluster>/i.test(val), {
      message: 'MONGODB_URI still contains placeholder values (<username>, <password>, or <cluster>)',
    }),
  CORS_ORIGINS: z
    .string()
    .trim()
    .default('http://localhost:5173,http://127.0.0.1:5173'),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().int().min(1000).default(15 * 60 * 1000),
  RATE_LIMIT_MAX_REQUESTS: z.coerce.number().int().min(5).default(150),
  JSON_BODY_LIMIT: z.string().trim().default('100kb'),
  PUBLIC_CACHE_MAX_AGE: z.coerce.number().int().min(0).default(300),
  REQUEST_TIMEOUT_MS: z.coerce.number().int().min(1000).default(10000),
  CLOUDINARY_CLOUD_NAME: z.string().trim().optional().default(''),
  CLOUDINARY_API_KEY: z.string().trim().optional().default(''),
  CLOUDINARY_API_SECRET: z.string().trim().optional().default(''),
  IMAGE_FALLBACK_URL: z.string().trim().default('/assets/product-fallback.svg'),
})

export interface AppEnvironment {
  nodeEnv: 'development' | 'test' | 'production'
  port: number
  appVersion: string
  mongodbUri: string
  mongodbType: 'atlas' | 'local'
  mongodbConfigured: boolean
  corsOrigins: string[]
  rateLimitWindowMs: number
  rateLimitMaxRequests: number
  jsonBodyLimit: string
  publicCacheMaxAge: number
  requestTimeoutMs: number
  cloudinary: {
    cloudName: string
    apiKey: string
    apiSecret: string
  }
  imageFallbackUrl: string
}

/**
 * Strips credentials from a MongoDB URI before logging so secrets never appear in logs.
 */
export function redactMongoUri(uri: string): string {
  return uri.replace(/(mongodb(?:\+srv)?:\/\/)([^:@/]+):([^@/]+)@/i, '$1***:***@')
}

export function loadEnvironment(rawEnv: NodeJS.ProcessEnv = process.env): AppEnvironment {
  const parsed = envSchema.safeParse(rawEnv)

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
      .join('; ')
    throw new Error(`Invalid environment configuration: ${details}`)
  }

  const data = parsed.data
  const mongodbConfigured = data.NODE_ENV !== 'production' || Boolean(rawEnv.MONGODB_URI?.trim())

  if (!mongodbConfigured) {
    console.error(
      '[ENV] MONGODB_URI is not set in production. API will run in degraded mode (503) until MONGODB_URI is configured.',
    )
  }

  const corsOrigins = data.CORS_ORIGINS.split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)

  for (const vercelHost of [rawEnv.VERCEL_URL, rawEnv.VERCEL_PROJECT_PRODUCTION_URL]) {
    if (vercelHost?.trim()) {
      const origin = vercelHost.startsWith('http') ? vercelHost.trim() : `https://${vercelHost.trim()}`
      if (!corsOrigins.includes(origin)) {
        corsOrigins.push(origin)
      }
    }
  }

  const mongodbType: 'atlas' | 'local' = data.MONGODB_URI.startsWith('mongodb+srv://')
    ? 'atlas'
    : 'local'

  return {
    nodeEnv: data.NODE_ENV,
    port: data.PORT,
    appVersion: data.APP_VERSION,
    mongodbUri: data.MONGODB_URI,
    mongodbType,
    mongodbConfigured,
    corsOrigins,
    rateLimitWindowMs: data.RATE_LIMIT_WINDOW_MS,
    rateLimitMaxRequests: data.RATE_LIMIT_MAX_REQUESTS,
    jsonBodyLimit: data.JSON_BODY_LIMIT,
    publicCacheMaxAge: data.PUBLIC_CACHE_MAX_AGE,
    requestTimeoutMs: data.REQUEST_TIMEOUT_MS,
    cloudinary: {
      cloudName: data.CLOUDINARY_CLOUD_NAME,
      apiKey: data.CLOUDINARY_API_KEY,
      apiSecret: data.CLOUDINARY_API_SECRET,
    },
    imageFallbackUrl: data.IMAGE_FALLBACK_URL,
  }
}

export const env = loadEnvironment()
