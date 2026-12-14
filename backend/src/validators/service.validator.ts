import { z } from 'zod'
import { langQuerySchema } from './product.validator.js'

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const serviceListQuerySchema = z.object({
  lang: langQuerySchema,
})

export const serviceSlugParamsSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(1)
    .max(120)
    .regex(slugPattern, 'Invalid service slug format'),
})

export const contentQuerySchema = z.object({
  lang: langQuerySchema,
})
