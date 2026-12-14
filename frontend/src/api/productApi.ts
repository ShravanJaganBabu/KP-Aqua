import type { SupportedLang } from '../types/api'
import type {
  ProductCategory,
  ProductDetail,
  ProductQueryParams,
  ProductSummary,
} from '../types/product'
import { apiGet } from './client'

export function fetchProducts(params: ProductQueryParams = {}) {
  return apiGet<ProductSummary[]>('/api/products', {
    search: params.search,
    category: params.category,
    featured: params.featured,
    page: params.page ?? 1,
    limit: params.limit ?? 12,
    sort: params.sort ?? 'order',
    lang: params.lang ?? 'en',
  })
}

export function fetchFeaturedProducts(lang: SupportedLang = 'en', limit = 6) {
  return apiGet<ProductSummary[]>('/api/products/featured', { lang, limit })
}

export function fetchProductBySlug(slug: string, lang: SupportedLang = 'en') {
  return apiGet<ProductDetail>(`/api/products/${encodeURIComponent(slug)}`, { lang })
}

export function fetchCategories(lang: SupportedLang = 'en') {
  return apiGet<ProductCategory[]>('/api/categories', { lang })
}
