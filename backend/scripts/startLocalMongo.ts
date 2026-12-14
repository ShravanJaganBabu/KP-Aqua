import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { MongoMemoryServer } from 'mongodb-memory-server'

/**
 * Starts a persistent local MongoDB 7.0.14 server bound to 127.0.0.1:27017.
 * Useful on Windows 10 machines where system MongoDB 8.3 fails with 0xC0000139
 * or when no system MongoDB service is running.
 * Data persists outside OneDrive in %LOCALAPPDATA%/KP-Aqua-MongoDB/data7.
 */
async function startLocalMongo(): Promise<void> {
  const baseDir = process.env.LOCALAPPDATA || os.tmpdir()
  const dbPath = path.join(baseDir, 'KP-Aqua-MongoDB', 'data7')
  fs.mkdirSync(dbPath, { recursive: true })

  console.log(`[LOCAL-DB] Starting MongoDB 7.0.14 on 127.0.0.1:27017 (dbPath: ${dbPath})...`)

  const mongod = await MongoMemoryServer.create({
    binary: {
      version: '7.0.14',
    },
    instance: {
      ip: '127.0.0.1',
      port: 27017,
      dbName: 'kp_aqua_system',
      dbPath,
      storageEngine: 'wiredTiger',
    },
  })

  console.log(`[LOCAL-DB] MongoDB ready at ${mongod.getUri()}kp_aqua_system`)
  console.log('[LOCAL-DB] Press Ctrl+C to stop cleanly.')

  const stop = async (signal: string) => {
    console.log(`[LOCAL-DB] Received ${signal}. Stopping MongoDB...`)
    await mongod.stop()
    process.exit(0)
  }

  process.on('SIGINT', () => void stop('SIGINT'))
  process.on('SIGTERM', () => void stop('SIGTERM'))
}

startLocalMongo().catch((err) => {
  console.error('[LOCAL-DB] Failed to start local MongoDB:', err)
  process.exit(1)
})
