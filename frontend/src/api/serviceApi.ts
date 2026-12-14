import type { SupportedLang } from '../types/api'
import type { ServiceItem } from '../types/service'
import { apiGet } from './client'

export function fetchServices(lang: SupportedLang = 'en') {
  return apiGet<ServiceItem[]>('/api/services', { lang })
}

export function fetchServiceBySlug(slug: string, lang: SupportedLang = 'en') {
  return apiGet<ServiceItem>(`/api/services/${encodeURIComponent(slug)}`, { lang })
}
