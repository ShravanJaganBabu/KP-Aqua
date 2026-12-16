import dns from 'node:dns'
import mongoose from 'mongoose'
import { env, redactMongoUri } from './environment.js'

const READY_STATE_LABELS: Record<number, string> = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
}

let inFlightConnect: Promise<boolean> | null = null
let listenersAttached = false
let lastAttemptAt = 0
let lastErrorMessage: string | null = null

const RECONNECT_COOLDOWN_MS = 10_000

function attachConnectionListeners(): void {
  if (listenersAttached) return
  listenersAttached = true

  mongoose.connection.on('connected', () => {
    lastErrorMessage = null
    if (env.nodeEnv !== 'test') {
      console.log(`[DB] Connected (${env.mongodbType}): ${redactMongoUri(env.mongodbUri)}`)
    }
  })

  mongoose.connection.on('reconnected', () => {
    lastErrorMessage = null
    if (env.nodeEnv !== 'test') {
      console.log('[DB] Reconnected to MongoDB')
    }
  })

  mongoose.connection.on('disconnected', () => {
    if (env.nodeEnv !== 'test') {
      console.warn('[DB] Disconnected from MongoDB')
    }
  })

  mongoose.connection.on('error', (err: Error) => {
    lastErrorMessage = err.message
    if (env.nodeEnv !== 'test') {
      console.error(`[DB] Connection error: ${err.message}`)
    }
  })
}

export function getDatabaseStatus(): {
  state: string
  readyState: number
  isConnected: boolean
  databaseType: 'atlas' | 'local'
  lastError: string | null
} {
  const readyState = mongoose.connection.readyState
  return {
    state: READY_STATE_LABELS[readyState] ?? 'unknown',
    readyState,
    isConnected: readyState === 1,
    databaseType: env.mongodbType,
    lastError: readyState === 1 ? null : lastErrorMessage,
  }
}

/**
 * Connects to MongoDB while preventing duplicate concurrent connection attempts.
 */
export async function connectDatabase(
  uri: string = env.mongodbUri,
  timeoutMs = 5000,
): Promise<boolean> {
  if (mongoose.connection.readyState === 1) {
    return true
  }

  if (!env.mongodbConfigured && uri === env.mongodbUri) {
    lastErrorMessage = 'MONGODB_URI environment variable is not configured in production'
    return false
  }

  if (inFlightConnect) {
    return inFlightConnect
  }

  attachConnectionListeners()
  mongoose.set('strictQuery', true)
  lastAttemptAt = Date.now()

  inFlightConnect = (async () => {
    const connectOpts = {
      maxPoolSize: 10,
      minPoolSize: 1,
      serverSelectionTimeoutMS: timeoutMs,
      socketTimeoutMS: 20000,
    }
    try {
      await mongoose.connect(uri, connectOpts)
      lastErrorMessage = null
      return true
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown MongoDB connection error'
      // Some Windows/ISP resolvers refuse DNS SRV queries for mongodb+srv:// URIs; retry once with public DNS
      if (uri.startsWith('mongodb+srv://') && /querySrv\s+ECONNREFUSED/i.test(message)) {
        try {
          dns.setServers(['8.8.8.8', '1.1.1.1'])
          await mongoose.connect(uri, connectOpts)
          lastErrorMessage = null
          return true
        } catch (retryError) {
          const retryMsg =
            retryError instanceof Error ? retryError.message : 'Unknown MongoDB connection error'
          lastErrorMessage = retryMsg
          if (env.nodeEnv !== 'test') {
            console.error(`[DB] Connection failed (${redactMongoUri(uri)}): ${retryMsg}`)
          }
          return false
        }
      }
      lastErrorMessage = message
      if (env.nodeEnv !== 'test') {
        console.error(`[DB] Connection failed (${redactMongoUri(uri)}): ${message}`)
      }
      return false
    } finally {
      inFlightConnect = null
    }
  })()

  return inFlightConnect
}

/**
 * Ensures MongoDB is connected before database-dependent operations execute.
 * If the server started in degraded mode and MongoDB later came online, performs
 * a single throttled reconnect attempt instead of hammering or hanging requests.
 */
export async function ensureDatabaseConnection(): Promise<boolean> {
  if (getDatabaseStatus().isConnected) {
    return true
  }

  // Never auto-dial external sockets during unit tests where DB status is mocked
  if (env.nodeEnv === 'test') {
    return false
  }

  const now = Date.now()
  if (now - lastAttemptAt < RECONNECT_COOLDOWN_MS) {
    return false
  }

  return connectDatabase(env.mongodbUri, 3000)
}

export async function disconnectDatabase(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect()
  }
}
