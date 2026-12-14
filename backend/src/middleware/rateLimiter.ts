import rateLimit from 'express-rate-limit'
import { env } from '../config/environment.js'

export function createApiRateLimiter(overrides?: { windowMs?: number; max?: number }) {
  return rateLimit({
    windowMs: overrides?.windowMs ?? env.rateLimitWindowMs,
    max: overrides?.max ?? env.rateLimitMaxRequests,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (_req, res) => {
      res.status(429).json({
        success: false,
        message: 'Too many requests. Please wait a moment and try again.',
        code: 'RATE_LIMIT_EXCEEDED',
      })
    },
  })
}
