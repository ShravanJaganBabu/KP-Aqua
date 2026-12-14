import type { Request, Response } from 'express'
import { sendError } from '../utils/apiResponse.js'

export function notFound(req: Request, res: Response): Response {
  return sendError(res, {
    statusCode: 404,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    code: 'NOT_FOUND',
  })
}
