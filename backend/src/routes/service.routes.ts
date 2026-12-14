import { Router } from 'express'
import { getServiceDetail, getServices } from '../controllers/service.controller.js'
import { publicCache } from '../middleware/cacheControl.js'
import { validateRequest } from '../middleware/validateRequest.js'
import {
  serviceListQuerySchema,
  serviceSlugParamsSchema,
} from '../validators/service.validator.js'

const router = Router()

router.get(
  '/',
  publicCache(),
  validateRequest({ query: serviceListQuerySchema }),
  getServices,
)

router.get(
  '/:slug',
  publicCache(),
  validateRequest({ params: serviceSlugParamsSchema, query: serviceListQuerySchema }),
  getServiceDetail,
)

export default router
