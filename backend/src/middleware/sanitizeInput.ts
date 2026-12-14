import type { NextFunction, Request, Response } from 'express'

/**
 * Recursively strips MongoDB operator keys (`$...`) and prototype-pollution keys
 * from incoming query, params, and body objects to guard against NoSQL injection.
 */
export function sanitizeValue(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sanitizeValue)
  }

  if (value !== null && typeof value === 'object') {
    const clean: Record<string, unknown> = {}
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      if (
        key.startsWith('$') ||
        key.includes('.') ||
        key === '__proto__' ||
        key === 'constructor' ||
        key === 'prototype'
      ) {
        continue
      }
      clean[key] = sanitizeValue(entry)
    }
    return clean
  }

  return value
}

export function sanitizeInput(req: Request, _res: Response, next: NextFunction): void {
  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeValue(req.query) as Request['query']
  }
  if (req.params && typeof req.params === 'object') {
    req.params = sanitizeValue(req.params) as Request['params']
  }
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeValue(req.body)
  }
  next()
}
