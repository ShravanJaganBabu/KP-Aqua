import type { NextFunction, Request, Response } from 'express'
import { env } from '../config/environment.js'

/**
 * Sets mobile-friendly HTTP Cache-Control headers for public read-only API responses.
 */
export function publicCache(maxAgeSeconds: number = env.publicCacheMaxAge) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (req.method === 'GET' && maxAgeSeconds > 0) {
      const swr = Math.min(maxAgeSeconds * 2, 3600)
      res.setHeader(
        'Cache-Control',
        `public, max-age=${maxAgeSeconds}, stale-while-revalidate=${swr}`,
      )
    } else {
      res.setHeader('Cache-Control', 'no-store')
    }
    next()
  }
}
