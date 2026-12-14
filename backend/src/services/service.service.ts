import { ensureDatabaseConnection } from '../config/database.js'
import { Service, type ServiceDocument } from '../models/Service.js'
import { AppError } from '../utils/appError.js'
import {
  resolveLocalizedList,
  resolveLocalizedText,
  type SupportedLanguage,
} from '../utils/i18n.js'
import { buildCloudinaryVariant } from '../utils/imageOptimizer.js'

export interface SerializedService {
  id: string
  name: string
  slug: string
  enquiryType: string
  shortDescription: string
  fullDescription?: string
  image: string
  features: string[]
  isActive: boolean
  displayOrder: number
}

function serializeService(
  doc: ServiceDocument,
  lang: SupportedLanguage,
  includeFullDescription: boolean,
): { service: SerializedService; fallbackUsed: boolean } {
  const nameRes = resolveLocalizedText(doc.name, lang)
  const shortRes = resolveLocalizedText(doc.shortDescription, lang)
  const fullRes = includeFullDescription
    ? resolveLocalizedText(doc.fullDescription, lang)
    : { value: '', language: lang, fallbackUsed: false }
  const featuresRes = resolveLocalizedList(doc.features, lang)

  return {
    service: {
      id: String(doc._id),
      name: nameRes.value,
      slug: doc.slug,
      enquiryType: doc.enquiryType,
      shortDescription: shortRes.value,
      ...(includeFullDescription ? { fullDescription: fullRes.value } : {}),
      image: doc.image ? buildCloudinaryVariant(doc.image, 800) : '',
      features: featuresRes.values,
      isActive: Boolean(doc.isActive),
      displayOrder: doc.displayOrder ?? 0,
    },
    fallbackUsed:
      nameRes.fallbackUsed ||
      shortRes.fallbackUsed ||
      fullRes.fallbackUsed ||
      featuresRes.fallbackUsed,
  }
}

export async function listActiveServices(lang: SupportedLanguage) {
  if (!(await ensureDatabaseConnection())) {
    throw new AppError(
      'Services data is temporarily unavailable. Please contact us on WhatsApp.',
      503,
      'DATABASE_UNAVAILABLE',
    )
  }

  const docs = await Service.find({ isActive: true })
    .select('name slug enquiryType shortDescription image features isActive displayOrder')
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean<ServiceDocument[]>()

  let fallbackUsed = false
  const items = docs.map((doc) => {
    const res = serializeService(doc, lang, false)
    if (res.fallbackUsed) fallbackUsed = true
    return res.service
  })

  return {
    items,
    meta: {
      language: lang,
      fallbackUsed,
    },
  }
}

export async function getServiceBySlug(slug: string, lang: SupportedLanguage) {
  if (!(await ensureDatabaseConnection())) {
    throw new AppError(
      'Services data is temporarily unavailable. Please contact us on WhatsApp.',
      503,
      'DATABASE_UNAVAILABLE',
    )
  }

  const doc = await Service.findOne({ slug, isActive: true }).lean<ServiceDocument | null>()
  if (!doc) {
    throw new AppError('Service not found', 404, 'SERVICE_NOT_FOUND')
  }

  const res = serializeService(doc, lang, true)
  return {
    service: res.service,
    meta: {
      language: lang,
      fallbackUsed: res.fallbackUsed,
    },
  }
}
