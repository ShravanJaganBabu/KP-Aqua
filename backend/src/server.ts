import http from 'node:http'
import { createApp } from './app.js'
import { connectDatabase, disconnectDatabase } from './config/database.js'
import { env, redactMongoUri } from './config/environment.js'

async function startServer(): Promise<void> {
  console.log(`[DB] Connecting to MongoDB (${env.mongodbType}): ${redactMongoUri(env.mongodbUri)}`)
  const dbConnected = await connectDatabase()

  if (dbConnected) {
    console.log('[DB] Connected to MongoDB successfully')
  } else {
    console.warn(
      '[DB] Starting API server in degraded mode (MongoDB unavailable). ' +
        'GET /api/health will return 503 until MongoDB connects; catalogue endpoints will return 503 DATABASE_UNAVAILABLE.',
    )
    if (env.mongodbType === 'local') {
      console.warn(
        '[DB] Local MongoDB hint: Ensure MongoDB is running on 127.0.0.1:27017, or configure a MongoDB Atlas MONGODB_URI in server/.env.',
      )
    } else {
      console.warn(
        '[DB] Atlas hint: Verify MONGODB_URI credentials, database user permissions, and IP allowlist in MongoDB Atlas.',
      )
    }
  }

  const app = createApp()
  const server = http.createServer(app)

  server.listen(env.port, () => {
    console.log(
      `[API] KP Aqua System backend listening on http://127.0.0.1:${env.port} (${env.nodeEnv})`,
    )
  })

  let shuttingDown = false
  const shutdown = async (signal: string) => {
    if (shuttingDown) return
    shuttingDown = true
    console.log(`[API] Received ${signal}. Shutting down gracefully...`)
    server.close(async () => {
      await disconnectDatabase()
      process.exit(0)
    })
    setTimeout(() => process.exit(1), 8000).unref()
  }

  process.on('SIGINT', () => void shutdown('SIGINT'))
  process.on('SIGTERM', () => void shutdown('SIGTERM'))
}

startServer().catch((error) => {
  console.error('[API] Fatal startup error:', error)
  process.exit(1)
})
