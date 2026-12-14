import { ensureDatabaseConnection } from '../config/database.js'
import { Category, type CategoryDocument } from '../models/Category.js'
import { Product } from '../models/Product.js'
import { AppError } from '../utils/appError.js'
import { resolveLocalizedText, type SupportedLanguage } from '../utils/i18n.js'
import { buildCloudinaryVariant } from '../utils/imageOptimizer.js'

export interface SerializedCategory {
  id: string
  name: string
  slug: string
  description: string
  image: string
  isActive: boolean
  displayOrder: number
  productCount: number
}

export async function listActiveCategories(lang: SupportedLanguage, includeEmpty = false) {
  if (!(await ensureDatabaseConnection())) {
    throw new AppError(
      'Our product catalogue is temporarily unavailable. Please contact us on WhatsApp.',
      503,
      'DATABASE_UNAVAILABLE',
    )
  }

  const [categories, productCounts] = await Promise.all([
    Category.find({ isActive: true })
      .select('name slug description image isActive hasVerifiedOffering displayOrder')
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean<CategoryDocument[]>(),
    Product.aggregate<{ _id: string; count: number }>([
      { $match: { isAvailable: true } },
      { $group: { _id: '$categorySlug', count: { $sum: 1 } } },
    ]),
  ])

  const countMap = new Map(productCounts.map((row) => [row._id, row.count]))

  let fallbackUsed = false
  const items: SerializedCategory[] = []

  for (const cat of categories) {
    const productCount = countMap.get(cat.slug) ?? 0
    // Publish only categories that have actual products or verified offerings
    if (!includeEmpty && productCount === 0 && !cat.hasVerifiedOffering) {
      continue
    }

    const nameRes = resolveLocalizedText(cat.name, lang)
    const descRes = resolveLocalizedText(cat.description, lang)
    if (nameRes.fallbackUsed || descRes.fallbackUsed) {
      fallbackUsed = true
    }

    items.push({
      id: String(cat._id),
      name: nameRes.value,
      slug: cat.slug,
      description: descRes.value,
      image: cat.image ? buildCloudinaryVariant(cat.image, 640) : '',
      isActive: Boolean(cat.isActive),
      displayOrder: cat.displayOrder ?? 0,
      productCount,
    })
  }

  return {
    items,
    meta: {
      language: lang,
      fallbackUsed,
    },
  }
}
