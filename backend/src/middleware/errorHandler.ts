import type { NextFunction, Request, Response } from 'express'
import mongoose from 'mongoose'
import { ZodError } from 'zod'
import { env } from '../config/environment.js'
import { AppError } from '../utils/appError.js'
import { sendError } from '../utils/apiResponse.js'

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): Response {
  res.setHeader('Cache-Control', 'no-store')

  if (err instanceof AppError) {
    return sendError(res, {
      statusCode: err.statusCode,
      message: err.message,
      code: err.code,
      details: env.nodeEnv === 'production' ? undefined : err.details,
    })
  }

  if (err instanceof ZodError) {
    return sendError(res, {
      statusCode: 400,
      message: 'Invalid request parameters',
      code: 'VALIDATION_ERROR',
      details: err.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      })),
    })
  }

  if (err instanceof mongoose.Error.CastError) {
    return sendError(res, {
      statusCode: 400,
      message: 'Invalid resource identifier',
      code: 'INVALID_ID',
    })
  }

  if (err instanceof mongoose.Error.ValidationError) {
    return sendError(res, {
      statusCode: 400,
      message: 'Database validation failed',
      code: 'DB_VALIDATION_ERROR',
    })
  }

  // Handle CORS rejection errors explicitly
  if (err instanceof Error && err.message === 'CORS_ORIGIN_NOT_ALLOWED') {
    return sendError(res, {
      statusCode: 403,
      message: 'Origin not allowed by CORS policy',
      code: 'CORS_FORBIDDEN',
    })
  }

  // Handle malformed JSON payloads or oversized payloads cleanly
  if (
    typeof err === 'object' &&
    err !== null &&
    'status' in err &&
    (err as { status?: number }).status === 413
  ) {
    return sendError(res, {
      statusCode: 413,
      message: 'Request payload too large',
      code: 'PAYLOAD_TOO_LARGE',
    })
  }

  if (env.nodeEnv !== 'test') {
    console.error('[ERROR]', err)
  }

  return sendError(res, {
    statusCode: 500,
    message: 'An unexpected server error occurred',
    code: 'INTERNAL_SERVER_ERROR',
  })
}
