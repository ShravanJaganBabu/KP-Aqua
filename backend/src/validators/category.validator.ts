import { z } from 'zod'
import { langQuerySchema } from './product.validator.js'

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const categoryListQuerySchema = z.object({
  lang: langQuerySchema,
  includeEmpty: z
    .enum(['true', 'false'])
    .transform((v) => v === 'true')
    .optional()
    .default('false'),
})

// Reserved for future authenticated admin write endpoints
export const categoryWriteSchema = z.object({
  name: z.object({
    en: z.string().trim().min(2).max(100),
    ta: z.string().trim().optional(),
    hi: z.string().trim().optional(),
  }),
  slug: z.string().trim().toLowerCase().regex(slugPattern).optional(),
  description: z.object({
    en: z.string().trim().min(1),
    ta: z.string().trim().optional(),
    hi: z.string().trim().optional(),
  }),
  image: z.string().trim().optional(),
  isActive: z.boolean().optional(),
  displayOrder: z.number().int().optional(),
})

export type CategoryListQuery = z.infer<typeof categoryListQuerySchema>
