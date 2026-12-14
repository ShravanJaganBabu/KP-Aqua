export type SupportedLang = 'en' | 'ta' | 'hi'

export interface PaginationMeta {
  page: number
  limit: number
  total: number
  totalPages: number
}

export interface ApiMeta {
  language?: SupportedLang
  fallbackUsed?: boolean
  [key: string]: unknown
}

export interface ApiSuccessResponse<T> {
  success: true
  message: string
  data: T
  pagination?: PaginationMeta
  meta?: ApiMeta
}

export interface ApiErrorResponse {
  success: false
  message: string
  code: string
  details?: unknown
}
