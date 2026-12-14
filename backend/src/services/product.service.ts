import type { FilterQuery, SortOrder } from 'mongoose'
import { ensureDatabaseConnection } from '../config/database.js'
import { Product, type ProductDocument } from '../models/Product.js'
import { AppError } from '../utils/appError.js'
import {
  resolveLocalizedList,
  resolveLocalizedText,
  type SupportedLanguage,
} from '../utils/i18n.js'
import { formatProductImages, type ResponsiveProductImage } from '../utils/imageOptimizer.js'
import { slugify } from '../utils/slugify.js'
import type { ProductListQuery } from '../validators/product.validator.js'

export interface SerializedProductSummary {
  id: string
  name: string
  slug: string
  modelNumber?: string
  category: string
  categorySlug: string
  shortDescription: string
  images: ResponsiveProductImage[]
  purificationConfiguration?: string
  storageCapacity?: string
  mountingType?: string
  availableColours: string[]
  isFeatured: boolean
  isAvailable: boolean
  isSampleData: boolean
  sortOrder: number
}

export interface SerializedProductDetail extends SerializedProductSummary {
  description: string
  features: string[]
  createdAt?: string
  updatedAt?: string
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

async function assertDatabaseConnected(): Promise<void> {
  const ok = await ensureDatabaseConnection()
  if (!ok) {
    throw new AppError(
      'Our product catalogue is temporarily unavailable. Please contact us on WhatsApp.',
      503,
      'DATABASE_UNAVAILABLE',
    )
  }
}

function serializeProduct(
  doc: ProductDocument,
  lang: SupportedLanguage,
  includeFullDetail: boolean,
): { product: SerializedProductSummary | SerializedProductDetail; fallbackUsed: boolean } {
  const nameRes = doc.localizedName
    ? resolveLocalizedText(doc.localizedName, lang)
    : { value: doc.name, language: 'en' as SupportedLanguage, fallbackUsed: false }

  const shortDescRes = resolveLocalizedText(doc.shortDescription, lang)
  const descRes = includeFullDetail
    ? resolveLocalizedText(doc.description, lang)
    : { value: '', language: lang, fallbackUsed: false }
  const featuresRes = includeFullDetail
    ? resolveLocalizedList(doc.features, lang)
    : { values: [], fallbackUsed: false }

  const fallbackUsed =
    nameRes.fallbackUsed ||
    shortDescRes.fallbackUsed ||
    descRes.fallbackUsed ||
    featuresRes.fallbackUsed

  const base: SerializedProductSummary = {
    id: String(doc._id),
    name: nameRes.value || doc.name,
    slug: doc.slug,
    ...(doc.modelNumber ? { modelNumber: doc.modelNumber } : {}),
    category: doc.category,
    categorySlug: doc.categorySlug,
    shortDescription: shortDescRes.value,
    images: formatProductImages(doc.images, doc.name),
    ...(doc.purificationConfiguration
      ? { purificationConfiguration: doc.purificationConfiguration }
      : {}),
    ...(doc.storageCapacity ? { storageCapacity: doc.storageCapacity } : {}),
    ...(doc.mountingType ? { mountingType: doc.mountingType } : {}),
    availableColours: doc.availableColours ?? [],
    isFeatured: Boolean(doc.isFeatured),
    isAvailable: Boolean(doc.isAvailable),
    isSampleData: Boolean(doc.isSampleData),
    sortOrder: doc.sortOrder ?? 0,
  }

  if (!includeFullDetail) {
    return { product: base, fallbackUsed }
  }

  const detail: SerializedProductDetail = {
    ...base,
    description: descRes.value,
    features: featuresRes.values,
    createdAt: doc.createdAt ? new Date(doc.createdAt).toISOString() : undefined,
    updatedAt: doc.updatedAt ? new Date(doc.updatedAt).toISOString() : undefined,
  }

  return { product: detail, fallbackUsed }
}

function resolveSort(sort: ProductListQuery['sort']): Record<string, SortOrder> {
  switch (sort) {
    case 'featured':
      return { isFeatured: -1, sortOrder: 1, createdAt: -1 }
    case 'newest':
      return { createdAt: -1, sortOrder: 1 }
    case 'name_asc':
      return { name: 1, sortOrder: 1 }
    case 'name_desc':
      return { name: -1, sortOrder: 1 }
    case 'order':
    default:
      return { sortOrder: 1, isFeatured: -1, createdAt: -1 }
  }
}

export async function listProducts(query: ProductListQuery) {
  await assertDatabaseConnected()

  const filter: FilterQuery<ProductDocument> = { isAvailable: true }

  if (query.featured !== undefined) {
    filter.isFeatured = query.featured
  }

  if (query.category) {
    const normalizedCategorySlug = slugify(query.category)
    const categoryRegex = new RegExp(`^${escapeRegex(query.category)}$`, 'i')
    filter.$or = [{ categorySlug: normalizedCategorySlug }, { category: categoryRegex }]
  }

  if (query.search) {
    const safeRegex = new RegExp(escapeRegex(query.search), 'i')
    const searchClauses = [
      { name: safeRegex },
      { modelNumber: safeRegex },
      { category: safeRegex },
      { 'shortDescription.en': safeRegex },
      { 'shortDescription.ta': safeRegex },
      { 'shortDescription.hi': safeRegex },
      { purificationConfiguration: safeRegex },
    ]
    if (filter.$or) {
      filter.$and = [{ $or: filter.$or }, { $or: searchClauses }]
      delete filter.$or
    } else {
      filter.$or = searchClauses
    }
  }

  const skip = (query.page - 1) * query.limit
  const sortOrder = resolveSort(query.sort)

  // Compact field projection tailored for mobile data performance
  const listProjection =
    'name localizedName slug modelNumber category categorySlug shortDescription images purificationConfiguration storageCapacity mountingType availableColours isFeatured isAvailable isSampleData sortOrder'

  const [docs, total] = await Promise.all([
    Product.find(filter)
      .select(listProjection)
      .sort(sortOrder)
      .skip(skip)
      .limit(query.limit)
      .lean<ProductDocument[]>(),
    Product.countDocuments(filter),
  ])

  let fallbackUsed = false
  const items = docs.map((doc) => {
    const res = serializeProduct(doc, query.lang, false)
    if (res.fallbackUsed) fallbackUsed = true
    return res.product as SerializedProductSummary
  })

  return {
    items,
    pagination: {
      page: query.page,
      limit: query.limit,
      total,
      totalPages: Math.ceil(total / query.limit),
    },
    meta: {
      language: query.lang,
      fallbackUsed,
    },
  }
}

export async function listFeaturedProducts(limit: number, lang: SupportedLanguage) {
  await assertDatabaseConnected()

  const docs = await Product.find({ isAvailable: true, isFeatured: true })
    .select(
      'name localizedName slug modelNumber category categorySlug shortDescription images purificationConfiguration storageCapacity mountingType availableColours isFeatured isAvailable isSampleData sortOrder',
    )
    .sort({ sortOrder: 1, createdAt: -1 })
    .limit(limit)
    .lean<ProductDocument[]>()

  let fallbackUsed = false
  const items = docs.map((doc) => {
    const res = serializeProduct(doc, lang, false)
    if (res.fallbackUsed) fallbackUsed = true
    return res.product as SerializedProductSummary
  })

  return {
    items,
    meta: {
      language: lang,
      fallbackUsed,
    },
  }
}

export async function getProductBySlug(slug: string, lang: SupportedLanguage) {
  await assertDatabaseConnected()

  const doc = await Product.findOne({ slug, isAvailable: true }).lean<ProductDocument | null>()
  if (!doc) {
    throw new AppError('Product not found', 404, 'PRODUCT_NOT_FOUND')
  }

  const res = serializeProduct(doc, lang, true)
  return {
    product: res.product as SerializedProductDetail,
    meta: {
      language: lang,
      fallbackUsed: res.fallbackUsed,
    },
  }
}
