import type { ApiErrorResponse, ApiSuccessResponse } from '../types/api'

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '')
const DEFAULT_TIMEOUT_MS = Number(import.meta.env.VITE_API_TIMEOUT_MS) || 8000
const MEMORY_CACHE_TTL_MS = 60_000

export class ApiClientError extends Error {
  public readonly status: number
  public readonly code: string
  public readonly isTimeout: boolean
  public readonly isNetworkError: boolean

  constructor(
    message: string,
    {
      status = 0,
      code = 'API_ERROR',
      isTimeout = false,
      isNetworkError = false,
    }: { status?: number; code?: string; isTimeout?: boolean; isNetworkError?: boolean } = {},
  ) {
    super(message)
    this.name = 'ApiClientError'
    this.status = status
    this.code = code
    this.isTimeout = isTimeout
    this.isNetworkError = isNetworkError
  }
}

const inflightRequests = new Map<string, Promise<unknown>>()
const responseCache = new Map<string, { expiresAt: number; payload: unknown }>()

function buildUrl(path: string, params?: Record<string, string | number | boolean | undefined>): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`
  const search = new URLSearchParams()

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        search.set(key, String(value))
      }
    })
  }

  const queryStr = search.toString()
  return `${API_BASE_URL}${normalizedPath}${queryStr ? `?${queryStr}` : ''}`
}

export function clearApiCache(): void {
  responseCache.clear()
}

export async function apiGet<T>(
  path: string,
  params?: Record<string, string | number | boolean | undefined>,
  options: { timeoutMs?: number; skipCache?: boolean } = {},
): Promise<ApiSuccessResponse<T>> {
  const url = buildUrl(path, params)
  const now = Date.now()

  if (!options.skipCache) {
    const cached = responseCache.get(url)
    if (cached && cached.expiresAt > now) {
      return cached.payload as ApiSuccessResponse<T>
    }
  }

  // Deduplicate identical concurrent GET requests (especially helpful on mobile networks)
  const existing = inflightRequests.get(url)
  if (existing) {
    return existing as Promise<ApiSuccessResponse<T>>
  }

  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS

  const requestPromise = (async () => {
    const controller = new AbortController()
    const timer = window.setTimeout(() => controller.abort(), timeoutMs)

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
        signal: controller.signal,
      })

      const contentType = response.headers.get('content-type') || ''
      const isJson = contentType.includes('application/json')
      const body = isJson ? await response.json() : null

      if (!response.ok) {
        const errBody = body as ApiErrorResponse | null
        throw new ApiClientError(
          errBody?.message || `Request failed with status ${response.status}`,
          {
            status: response.status,
            code: errBody?.code || 'HTTP_ERROR',
          },
        )
      }

      if (!body || body.success !== true) {
        throw new ApiClientError('Unexpected response from server', {
          status: response.status,
          code: 'INVALID_RESPONSE',
        })
      }

      responseCache.set(url, {
        expiresAt: Date.now() + MEMORY_CACHE_TTL_MS,
        payload: body,
      })

      return body as ApiSuccessResponse<T>
    } catch (error) {
      if (error instanceof ApiClientError) {
        throw error
      }
      if (error instanceof DOMException && error.name === 'AbortError') {
        throw new ApiClientError(
          'The server is taking longer than expected. Please check your connection or message us on WhatsApp.',
          { code: 'REQUEST_TIMEOUT', isTimeout: true },
        )
      }
      throw new ApiClientError(
        'Unable to reach KP Aqua System API right now. You can still message us directly on WhatsApp.',
        { code: 'NETWORK_ERROR', isNetworkError: true },
      )
    } finally {
      window.clearTimeout(timer)
      inflightRequests.delete(url)
    }
  })()

  inflightRequests.set(url, requestPromise)
  return requestPromise
}
