import { Router } from 'express'
import { getCategories } from '../controllers/category.controller.js'
import { publicCache } from '../middleware/cacheControl.js'
import { validateRequest } from '../middleware/validateRequest.js'
import { categoryListQuerySchema } from '../validators/category.validator.js'

const router = Router()

router.get(
  '/',
  publicCache(),
  validateRequest({ query: categoryListQuerySchema }),
  getCategories,
)

export default router
