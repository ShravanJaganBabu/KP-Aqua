import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import net from 'node:net'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const frontendDir = path.join(rootDir, 'frontend')
const backendDir = path.join(rootDir, 'backend')
const isWindows = process.platform === 'win32'
const npmCmd = isWindows ? 'npm.cmd' : 'npm'

/** @type {Array<{ name: string, child: import('node:child_process').ChildProcess }>} */
const managedChildren = []
let shuttingDown = false

function log(prefix, message) {
  const lines = String(message).replace(/\r\n/g, '\n').split('\n')
  for (const line of lines) {
    if (line.trim().length > 0) {
      console.log(`[${prefix}] ${line}`)
    }
  }
}

function logErr(prefix, message) {
  const lines = String(message).replace(/\r\n/g, '\n').split('\n')
  for (const line of lines) {
    if (line.trim().length > 0) {
      console.error(`[${prefix}] ${line}`)
    }
  }
}

function readBackendEnv() {
  const envPath = path.join(backendDir, '.env')
  const env = {}
  if (!fs.existsSync(envPath)) return env

  const content = fs.readFileSync(envPath, 'utf8')
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const eqIndex = line.indexOf('=')
    if (eqIndex <= 0) continue
    const key = line.slice(0, eqIndex).trim()
    let value = line.slice(eqIndex + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    env[key] = value
  }
  return env
}

function getMongoTarget(mongoUri) {
  if (!mongoUri) {
    return { isLocal: true, host: '127.0.0.1', port: 27017 }
  }
  if (mongoUri.startsWith('mongodb+srv://')) {
    return { isLocal: false, host: '', port: 0 }
  }
  try {
    const parsed = new URL(mongoUri)
    const host = parsed.hostname || '127.0.0.1'
    const port = parsed.port ? Number(parsed.port) : 27017
    const isLocal = host === '127.0.0.1' || host === 'localhost' || host === '::1'
    return { isLocal, host: host === 'localhost' ? '127.0.0.1' : host, port }
  } catch {
    return { isLocal: true, host: '127.0.0.1', port: 27017 }
  }
}

function isPortOpen(host, port, timeoutMs = 800) {
  return new Promise((resolve) => {
    const socket = new net.Socket()
    let settled = false

    const done = (result) => {
      if (settled) return
      settled = true
      socket.destroy()
      resolve(result)
    }

    socket.setTimeout(timeoutMs)
    socket.once('connect', () => done(true))
    socket.once('timeout', () => done(false))
    socket.once('error', () => done(false))
    socket.connect(port, host)
  })
}

async function waitForPort(host, port, timeoutMs, watchedChild) {
  const deadline = Date.now() + timeoutMs
  while (Date.now() < deadline) {
    if (watchedChild && watchedChild.exitCode !== null) {
      throw new Error(`Process exited early with code ${watchedChild.exitCode}`)
    }
    if (await isPortOpen(host, port)) {
      return true
    }
    await new Promise((r) => setTimeout(r, 400))
  }
  return false
}

function spawnService(name, scriptName, cwd) {
  const child = isWindows
    ? spawn(`${npmCmd} run ${scriptName}`, {
        cwd,
        shell: true,
        stdio: ['ignore', 'pipe', 'pipe'],
        env: process.env,
      })
    : spawn(npmCmd, ['run', scriptName], {
        cwd,
        shell: false,
        stdio: ['ignore', 'pipe', 'pipe'],
        env: process.env,
      })

  child.stdout?.on('data', (chunk) => log(name, chunk.toString()))
  child.stderr?.on('data', (chunk) => logErr(name, chunk.toString()))

  managedChildren.push({ name, child })
  return child
}

function terminateChildTree(pid) {
  if (!pid) return
  if (isWindows) {
    spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], {
      stdio: 'ignore',
    })
  } else {
    try {
      process.kill(pid, 'SIGINT')
    } catch {
      // already exited
    }
  }
}

function shutdown(exitCode = 0) {
  if (shuttingDown) return
  shuttingDown = true
  log('DEV', 'Stopping KP Aqua System services...')
  for (const { child } of [...managedChildren].reverse()) {
    if (child.exitCode === null && child.pid) {
      terminateChildTree(child.pid)
    }
  }
  process.exit(exitCode)
}

process.on('SIGINT', () => shutdown(0))
process.on('SIGTERM', () => shutdown(0))

async function main() {
  const backendEnv = readBackendEnv()
  const apiPort = Number(backendEnv.PORT || process.env.PORT || 5000)
  const mongoTarget = getMongoTarget(backendEnv.MONGODB_URI || process.env.MONGODB_URI)

  log('DEV', 'Starting KP Aqua System (Database + Backend API + Frontend)...')

  // 1. Ensure MongoDB is running (only if configured for local MongoDB)
  if (mongoTarget.isLocal) {
    const mongoAlreadyUp = await isPortOpen(mongoTarget.host, mongoTarget.port)
    if (mongoAlreadyUp) {
      log('DEV', `Local MongoDB already listening on ${mongoTarget.host}:${mongoTarget.port} — reusing it.`)
    } else {
      log('DEV', 'Starting local MongoDB 7.0.14 (backend: npm run db:local)...')
      const dbChild = spawnService('DB', 'db:local', backendDir)
      const dbReady = await waitForPort(mongoTarget.host, mongoTarget.port, 60000, dbChild)
      if (!dbReady) {
        logErr('DEV', `Timed out waiting for MongoDB on ${mongoTarget.host}:${mongoTarget.port}.`)
        shutdown(1)
        return
      }
      log('DEV', `MongoDB is ready on ${mongoTarget.host}:${mongoTarget.port}.`)
    }
  } else {
    log('DEV', 'Remote MongoDB Atlas URI detected in backend/.env — skipping local MongoDB startup.')
  }

  // 2. Ensure Express API backend is running
  const apiAlreadyUp = await isPortOpen('127.0.0.1', apiPort)
  if (apiAlreadyUp) {
    log('DEV', `Backend API already listening on 127.0.0.1:${apiPort} — reusing it.`)
  } else {
    log('DEV', `Starting Express backend API on port ${apiPort} (backend: npm run dev)...`)
    const apiChild = spawnService('API', 'dev', backendDir)
    apiChild.on('exit', (code) => {
      if (!shuttingDown) {
        logErr('DEV', `Backend API stopped unexpectedly (exit code ${code ?? 'unknown'}).`)
        shutdown(code || 1)
      }
    })
    const apiReady = await waitForPort('127.0.0.1', apiPort, 30000, apiChild)
    if (!apiReady) {
      logErr('DEV', `Timed out waiting for Backend API on 127.0.0.1:${apiPort}.`)
      shutdown(1)
      return
    }
    log('DEV', `Backend API is ready at http://127.0.0.1:${apiPort}/api/health`)
  }

  // 3. Start Vite frontend
  log('DEV', 'Starting Vite frontend (frontend: npm run dev)...')
  const webChild = spawnService('WEB', 'dev', frontendDir)
  webChild.on('exit', (code) => {
    if (!shuttingDown) {
      log('DEV', `Vite frontend exited (code ${code ?? 0}).`)
      shutdown(code || 0)
    }
  })
}

main().catch((err) => {
  logErr('DEV', err instanceof Error ? err.message : String(err))
  shutdown(1)
})
