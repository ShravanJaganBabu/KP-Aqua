import { Router } from 'express'
import {
  getFeaturedProducts,
  getProductDetail,
  getProducts,
} from '../controllers/product.controller.js'
import { publicCache } from '../middleware/cacheControl.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  productFeaturedQuerySchema,
  productListQuerySchema,
  productSlugParamsSchema,
} from '../validators/product.validator.js'
import { contentQuerySchema } from '../validators/service.validator.js'

const router = Router()

// Public read-only endpoints only — write operations are intentionally omitted in v1
router.get(
  '/',
  publicCache(),
  validateRequest({ query: productListQuerySchema }),
  getProducts,
)

router.get(
  '/featured',
  publicCache(),
  validateRequest({ query: productFeaturedQuerySchema }),
  getFeaturedProducts,
)

router.get(
  '/:slug',
  publicCache(),
  validateRequest({ params: productSlugParamsSchema, query: contentQuerySchema }),
  getProductDetail,
)

export default router
