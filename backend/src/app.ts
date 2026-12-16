import compression from 'compression'
import cors, { type CorsOptions } from 'cors'
import express, { type Express } from 'express'
import helmet from 'helmet'
import { env } from './config/environment.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFound } from './middleware/notFound.js'
import { createApiRateLimiter } from './middleware/rateLimiter.js'
import { sanitizeInput } from './middleware/sanitizeInput.js'
import apiRoutes from './routes/index.js'

export interface CreateAppOptions {
  corsOrigins?: string[]
  rateLimitMax?: number
  rateLimitWindowMs?: number
}

export function createApp(options: CreateAppOptions = {}): Express {
  const app = express()
  const allowedOrigins = options.corsOrigins ?? env.corsOrigins

  app.set('trust proxy', 1)
  app.disable('x-powered-by')

  // Security headers
  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    }),
  )

  // Strict CORS policy (allows configured origins + same-host requests on Vercel Services)
  app.use((req, res, next) => {
    const requestHost = (req.headers['x-forwarded-host'] || req.headers.host || '')
      .toString()
      .split(',')[0]
      .trim()
      .toLowerCase()

    const corsOptions: CorsOptions = {
      origin(origin, callback) {
        // Allow non-browser clients (health checks, curl, server-to-server) with no Origin header
        if (!origin) {
          callback(null, true)
          return
        }
        if (allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
          callback(null, true)
          return
        }
        try {
          if (requestHost && new URL(origin).host.toLowerCase() === requestHost) {
            callback(null, true)
            return
          }
        } catch {
          // Invalid Origin header falls through to rejection
        }
        callback(new Error('CORS_ORIGIN_NOT_ALLOWED'))
      },
      methods: ['GET', 'HEAD', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Accept', 'Accept-Language'],
      maxAge: 86400,
    }
    cors(corsOptions)(req, res, next)
  })

  // Gzip/Brotli response compression for fast mobile data delivery
  app.use(compression({ threshold: 512 }))

  // Tight request payload size limits
  app.use(express.json({ limit: env.jsonBodyLimit }))
  app.use(express.urlencoded({ extended: false, limit: env.jsonBodyLimit }))

  // NoSQL injection sanitization across query/params/body
  app.use(sanitizeInput)

  // Sensible request timeout guard
  app.use((_req, res, next) => {
    res.setTimeout(env.requestTimeoutMs, () => {
      if (!res.headersSent) {
        res.status(503).json({
          success: false,
          message: 'Request timed out. Please try again.',
          code: 'REQUEST_TIMEOUT',
        })
      }
    })
    next()
  })

  // Rate limiting on /api routes
  app.use(
    '/api',
    createApiRateLimiter({
      max: options.rateLimitMax ?? env.rateLimitMaxRequests,
      windowMs: options.rateLimitWindowMs ?? env.rateLimitWindowMs,
    }),
  )

  // Mount REST API routes
  app.use('/api', apiRoutes)

  // 404 & Centralized Error Handler
  app.use(notFound)
  app.use(errorHandler)

  return app
}
