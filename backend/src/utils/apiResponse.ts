import type { Response } from 'express'

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiSuccessResponse<T> {
  success: true
  message: string
  data: T
  pagination?: PaginationMeta
  meta?: Record<string, unknown>
}

export interface ApiErrorResponse {
  success: false
  message: string
  code: string
  details?: unknown
}

export function sendSuccess<T>(
  res: Response,
  {
    statusCode = 200,
    message,
    data,
    pagination,
    meta,
  }: {
    statusCode?: number
    message: string
    data: T
    pagination?: PaginationMeta
    meta?: Record<string, unknown>
  },
): Response {
  const payload: ApiSuccessResponse<T> = {
    success: true,
    message,
    data,
  }

  if (pagination) {
    payload.pagination = pagination
  }

  if (meta && Object.keys(meta).length > 0) {
    payload.meta = meta
  }

  return res.status(statusCode).json(payload)
}

export function sendError(
  res: Response,
  {
    statusCode = 500,
    message,
    code = 'INTERNAL_ERROR',
    details,
  }: {
    statusCode?: number
    message: string
    code?: string
    details?: unknown
  },
): Response {
  const payload: ApiErrorResponse = {
    success: false,
    message,
    code,
  }

  if (details !== undefined) {
    payload.details = details
  }

  return res.status(statusCode).json(payload)
}
