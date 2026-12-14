import type { SupportedLang } from '../types/api'
import type {
  AboutContentData,
  ContactContentData,
  FooterContentData,
  HomeContentData,
} from '../types/service'
import { apiGet } from './client'

export function fetchHomeContent(lang: SupportedLang = 'en') {
  return apiGet<HomeContentData>('/api/content/home', { lang })
}

export function fetchAboutContent(lang: SupportedLang = 'en') {
  return apiGet<AboutContentData>('/api/content/about', { lang })
}

export function fetchContactContent(lang: SupportedLang = 'en') {
  return apiGet<ContactContentData>('/api/content/contact', { lang })
}

export function fetchFooterContent(lang: SupportedLang = 'en') {
  return apiGet<FooterContentData>('/api/content/footer', { lang })
}
