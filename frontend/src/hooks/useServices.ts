import { useCallback, useEffect, useState } from 'react'
import { fetchServiceBySlug, fetchServices } from '../api/serviceApi'
import type { SupportedLang } from '../types/api'
import type { ServiceItem } from '../types/service'

export function useServices(lang: SupportedLang) {
  const [services, setServices] = useState<ServiceItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [reloadToken, setReloadToken] = useState(0)

  const retry = useCallback(() => setReloadToken((n) => n + 1), [])

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)

    fetchServices(lang)
      .then((res) => {
        if (!active) return
        setServices(res.data)
      })
      .catch((err: Error) => {
        if (!active) return
        setError(err.message || 'Unable to load services right now.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [lang, reloadToken])

  return { services, loading, error, retry }
}

export function useServiceDetail(slug: string | null, lang: SupportedLang) {
  const [service, setService] = useState<ServiceItem | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!slug) {
      setService(null)
      setError(null)
      setLoading(false)
      return
    }

    let active = true
    setLoading(true)
    setError(null)

    fetchServiceBySlug(slug, lang)
      .then((res) => {
        if (!active) return
        setService(res.data)
      })
      .catch((err: Error) => {
        if (!active) return
        setError(err.message || 'Unable to load service details.')
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [slug, lang])

  return { service, loading, error }
}
