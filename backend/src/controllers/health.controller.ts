import type { Request, Response } from 'express'
import { getDatabaseStatus } from '../config/database.js'
import { env } from '../config/environment.js'

export function getHealth(_req: Request, res: Response): Response {
  const db = getDatabaseStatus()
  const isHealthy = db.isConnected

  return res.status(isHealthy ? 200 : 503).json({
    success: isHealthy,
    message: isHealthy
      ? 'KP Aqua System API and database are healthy'
      : 'KP Aqua System API is running in degraded mode (database unavailable)',
    data: {
      status: isHealthy ? 'ok' : 'degraded',
      healthy: isHealthy,
      catalogueHealthy: isHealthy,
      database: db.state,
      databaseType: db.databaseType,
      timestamp: new Date().toISOString(),
      version: env.appVersion,
    },
  })
}
