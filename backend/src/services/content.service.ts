import { ensureDatabaseConnection } from '../config/database.js'
import { SiteContent, type SiteContentDocument } from '../models/SiteContent.js'
import { AppError } from '../utils/appError.js'
import {
  resolveLocalizedList,
  resolveLocalizedText,
  type LocalizedText,
  type SupportedLanguage,
} from '../utils/i18n.js'

async function loadSiteContent(): Promise<SiteContentDocument> {
  if (!(await ensureDatabaseConnection())) {
    throw new AppError(
      'Database service is temporarily unavailable.',
      503,
      'DATABASE_UNAVAILABLE',
    )
  }

  const doc = await SiteContent.findOne({ key: 'primary' }).lean<SiteContentDocument | null>()
  if (!doc || !doc.business || !doc.home || !doc.about || !doc.footer) {
    throw new AppError(
      'Website content has not been initialized yet. Run the seed script.',
      404,
      'CONTENT_NOT_FOUND',
    )
  }
  return doc
}

export async function getHomeContent(lang: SupportedLanguage) {
  const doc = await loadSiteContent()
  const home = doc.home!
  const business = doc.business!
  let fallbackUsed = false

  const pick = (val: LocalizedText | undefined | null) => {
    const r = resolveLocalizedText(val, lang)
    if (r.fallbackUsed) fallbackUsed = true
    return r.value
  }

  const cards = home.showcaseCards!

  const data = {
    eyebrow: pick(home.eyebrow),
    h1Line1: pick(home.h1Line1),
    h1Line2: pick(home.h1Line2),
    h1Green: pick(home.h1Green),
    subtitleLine1: pick(home.subtitleLine1),
    subtitleLine2: pick(home.subtitleLine2),
    heroCta: pick(home.heroCta),
    heroFeatures: (home.heroFeatures ?? []).map((item) => ({
      top: pick(item.top),
      bottom: pick(item.bottom),
    })),
    showcaseCards: {
      products: {
        title: pick(cards.products?.title),
        description: pick(cards.products?.description),
        ctaLabel: pick(cards.products?.ctaLabel),
      },
      services: {
        title: pick(cards.services?.title),
        description: pick(cards.services?.description),
        ctaLabel: pick(cards.services?.ctaLabel),
      },
      green: {
        title: pick(cards.green?.title),
        description: pick(cards.green?.description),
        ctaLabel: pick(cards.green?.ctaLabel),
      },
    },
    howItWorksTitle: pick(home.howItWorksTitle),
    howItWorksSteps: (home.howItWorksSteps ?? []).map((item) => ({
      top: pick(item.top),
      bottom: pick(item.bottom),
    })),
    bannerTitle: pick(home.bannerTitle),
    bannerSubtitle: pick(home.bannerSubtitle),
    bannerCta: pick(home.bannerCta),
    business: {
      name: business.name,
      whatsappNumber: business.whatsappNumber,
      displayPhone: business.displayPhone,
      appointmentNotice: pick(business.appointmentNotice),
    },
  }

  return { data, meta: { language: lang, fallbackUsed } }
}

export async function getAboutContent(lang: SupportedLanguage) {
  const doc = await loadSiteContent()
  const about = doc.about!
  const business = doc.business!

  const heading = resolveLocalizedText(about.heading, lang)
  const summary = resolveLocalizedText(about.summary, lang)
  const ecoCommitment = resolveLocalizedText(about.ecoCommitment, lang)
  const highlights = resolveLocalizedList(about.highlights, lang)
  const serviceCoverage = resolveLocalizedText(business.serviceCoverage, lang)

  const fallbackUsed =
    heading.fallbackUsed ||
    summary.fallbackUsed ||
    ecoCommitment.fallbackUsed ||
    highlights.fallbackUsed ||
    serviceCoverage.fallbackUsed

  return {
    data: {
      companyName: business.name,
      heading: heading.value,
      summary: summary.value,
      ecoCommitment: ecoCommitment.value,
      highlights: highlights.values,
      serviceCoverage: serviceCoverage.value,
    },
    meta: { language: lang, fallbackUsed },
  }
}

export async function getContactContent(lang: SupportedLanguage) {
  const doc = await loadSiteContent()
  const business = doc.business!
  const serviceCoverage = resolveLocalizedText(business.serviceCoverage, lang)
  const appointmentNotice = resolveLocalizedText(business.appointmentNotice, lang)
  const tagline = resolveLocalizedText(business.tagline, lang)

  return {
    data: {
      companyName: business.name,
      tagline: tagline.value,
      address: business.address,
      whatsappNumber: business.whatsappNumber,
      displayPhone: business.displayPhone,
      googleMapsUrl: business.googleMapsUrl,
      serviceCoverage: serviceCoverage.value,
      appointmentNotice: appointmentNotice.value,
    },
    meta: {
      language: lang,
      fallbackUsed:
        serviceCoverage.fallbackUsed || appointmentNotice.fallbackUsed || tagline.fallbackUsed,
    },
  }
}

export async function getFooterContent(lang: SupportedLanguage) {
  const doc = await loadSiteContent()
  const business = doc.business!
  const footer = doc.footer!
  const tagline = resolveLocalizedText(business.tagline, lang)
  const rightsText = resolveLocalizedText(footer.rightsText, lang)
  const serviceCoverage = resolveLocalizedText(business.serviceCoverage, lang)

  return {
    data: {
      companyName: business.name,
      tagline: tagline.value,
      address: business.address,
      whatsappNumber: business.whatsappNumber,
      displayPhone: business.displayPhone,
      googleMapsUrl: business.googleMapsUrl,
      serviceCoverage: serviceCoverage.value,
      copyrightHolder: footer.copyrightHolder,
      rightsText: rightsText.value,
    },
    meta: {
      language: lang,
      fallbackUsed: tagline.fallbackUsed || rightsText.fallbackUsed || serviceCoverage.fallbackUsed,
    },
  }
}
