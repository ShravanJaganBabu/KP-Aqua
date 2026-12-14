import { useEffect, useState } from 'react'
import {
  fetchAboutContent,
  fetchContactContent,
  fetchFooterContent,
  fetchHomeContent,
} from '../api/contentApi'
import type { SupportedLang } from '../types/api'
import type {
  AboutContentData,
  ContactContentData,
  FooterContentData,
  HomeContentData,
} from '../types/service'

export interface WebsiteContentState {
  home: HomeContentData | null
  about: AboutContentData | null
  contact: ContactContentData | null
  footer: FooterContentData | null
  loading: boolean
  apiAvailable: boolean
  fallbackUsed: boolean
}

export function useWebsiteContent(lang: SupportedLang): WebsiteContentState {
  const [state, setState] = useState<WebsiteContentState>({
    home: null,
    about: null,
    contact: null,
    footer: null,
    loading: true,
    apiAvailable: true,
    fallbackUsed: false,
  })

  useEffect(() => {
    let active = true
    setState((prev) => ({ ...prev, loading: true }))

    Promise.allSettled([
      fetchHomeContent(lang),
      fetchAboutContent(lang),
      fetchContactContent(lang),
      fetchFooterContent(lang),
    ]).then(([homeRes, aboutRes, contactRes, footerRes]) => {
      if (!active) return

      const home = homeRes.status === 'fulfilled' ? homeRes.value.data : null
      const about = aboutRes.status === 'fulfilled' ? aboutRes.value.data : null
      const contact = contactRes.status === 'fulfilled' ? contactRes.value.data : null
      const footer = footerRes.status === 'fulfilled' ? footerRes.value.data : null

      const anySucceeded = Boolean(home || about || contact || footer)
      const fallbackUsed =
        (homeRes.status === 'fulfilled' && Boolean(homeRes.value.meta?.fallbackUsed)) ||
        (aboutRes.status === 'fulfilled' && Boolean(aboutRes.value.meta?.fallbackUsed)) ||
        (contactRes.status === 'fulfilled' && Boolean(contactRes.value.meta?.fallbackUsed)) ||
        (footerRes.status === 'fulfilled' && Boolean(footerRes.value.meta?.fallbackUsed))

      setState({
        home,
        about,
        contact,
        footer,
        loading: false,
        apiAvailable: anySucceeded,
        fallbackUsed,
      })
    })

    return () => {
      active = false
    }
  }, [lang])

  return state
}
