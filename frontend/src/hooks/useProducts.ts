import { useCallback, useEffect, useState } from 'react'
import { ApiClientError, clearApiCache } from '../api/client'
import { fetchCategories, fetchProductBySlug, fetchProducts } from '../api/productApi'
import type { PaginationMeta, SupportedLang } from '../types/api'
import type {
  ProductCategory,
  ProductDetail,
  ProductQueryParams,
  ProductSummary,
} from '../types/product'

export function useProducts(params: ProductQueryParams) {
  const [products, setProducts] = useState<ProductSummary[]>([])
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: params.page ?? 1,
    limit: params.limit ?? 12,
    total: 0,
    totalPages: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [errorCode, setErrorCode] = useState<string | null>(null)
  const [fallbackUsed, setFallbackUsed] = useState(false)
  const [reloadToken, setReloadToken] = useState(0)

  const retry = useCallback(() => {
    clearApiCache()
    setReloadToken((n) => n + 1)
  }, [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    setErrorCode(null)

    fetchProducts({
      search: params.search,
      category: params.category,
      featured: params.featured,
      page: params.page,
      limit: params.limit,
      sort: params.sort,
      lang: params.lang,
    })
      .then((res) => {
        if (!active) return
        setProducts(res.data)
        if (res.pagination) setPagination(res.pagination)
        setFallbackUsed(Boolean(res.meta?.fallbackUsed))
      })
      .catch((err: unknown) => {
        if (!active) return
        if (err instanceof ApiClientError) {
          setError(err.message)
          setErrorCode(err.code)
        } else if (err instanceof Error) {
          setError(err.message)
          setErrorCode('UNKNOWN_ERROR')
        } else {
          setError('Unable to load products right now.')
          setErrorCode('UNKNOWN_ERROR')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [
    params.search,
    params.category,
    params.featured,
    params.page,
    params.limit,
    params.sort,
    params.lang,
    reloadToken,
  ])

  return { products, pagination, loading, error, errorCode, fallbackUsed, retry }
}

export function useCategories(lang: SupportedLang) {
  const [categories, setCategories] = useState<ProductCategory[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    fetchCategories(lang)
      .then((res) => {
        if (!active) return
        setCategories(res.data)
      })
      .catch((err: Error) => {
        if (!active) return
        setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [lang])

  return { categories, loading, error }
}

export function useProductDetail(slug: string | null, lang: SupportedLang) {
  const [product, setProduct] = useState<ProductDetail | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) {
      setProduct(null)
      setError(null)
      setLoading(false)
      return
    }

    let active = true
    setLoading(true)
    setError(null)

    fetchProductBySlug(slug, lang)
      .then((res) => {
        if (!active) return
        setProduct(res.data)
      })
      .catch((err: Error) => {
        if (!active) return
        setError(err.message || 'Unable to load product details.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug, lang])

  return { product, loading, error }
}
