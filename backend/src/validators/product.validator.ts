import { z } from 'zod'

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const langQuerySchema = z
  .enum(['en', 'ta', 'hi'])
  .optional()
  .default('en')

export const productListQuerySchema = z.object({
  search: z.string().trim().max(120).optional(),
  category: z.string().trim().max(80).optional(),
  featured: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional(),
  page: z.coerce.number().int().min(1).max(200).default(1),
  limit: z.coerce.number().int().min(1).max(36).default(12),
  sort: z
    .enum(['order', 'featured', 'newest', 'name_asc', 'name_desc'])
    .default('order'),
  lang: langQuerySchema,
})

export const productSlugParamsSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1)
    .max(120)
    .regex(slugPattern, 'Invalid product slug format'),
})

export const productFeaturedQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(12).default(6),
  lang: langQuerySchema,
})

// Reserved for future authenticated admin write endpoints (never exposed publicly in v1)
export const productWriteSchema = z.object({
  name: z.string().trim().min(2).max(140),
  slug: z.string().trim().toLowerCase().regex(slugPattern).optional(),
  modelNumber: z.string().trim().max(80).optional(),
  category: z.string().trim().min(2).max(80),
  description: z.object({
    en: z.string().trim().min(1),
    ta: z.string().trim().optional(),
    hi: z.string().trim().optional(),
  }),
  shortDescription: z.object({
    en: z.string().trim().min(1),
    ta: z.string().trim().optional(),
    hi: z.string().trim().optional(),
  }),
  purificationConfiguration: z.string().trim().max(120).optional(),
  storageCapacity: z.string().trim().max(60).optional(),
  mountingType: z.string().trim().max(80).optional(),
  availableColours: z.array(z.string().trim().max(40)).optional(),
  isFeatured: z.boolean().optional(),
  isAvailable: z.boolean().optional(),
  sortOrder: z.number().int().optional(),
})

export type ProductListQuery = z.infer<typeof productListQuerySchema>
export type ProductFeaturedQuery = z.infer<typeof productFeaturedQuerySchema>
