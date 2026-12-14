import { Router } from 'express'
import categoryRoutes from './category.routes.js'
import contentRoutes from './content.routes.js'
import healthRoutes from './health.routes.js'
import productRoutes from './product.routes.js'
import serviceRoutes from './service.routes.js'

const router = Router()

router.use('/health', healthRoutes)
router.use('/products', productRoutes)
router.use('/categories', categoryRoutes)
router.use('/services', serviceRoutes)
router.use('/content', contentRoutes)

export default router
