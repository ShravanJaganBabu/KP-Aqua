import { Router } from 'express'
import {
  getAbout,
  getContact,
  getFooter,
  getHome,
} from '../controllers/content.controller.js'
import { publicCache } from '../middleware/cacheControl.js'
import { validateRequest } from '../middleware/validateRequest.js'
import { contentQuerySchema } from '../validators/service.validator.js'

const router = Router()

router.get('/home', publicCache(), validateRequest({ query: contentQuerySchema }), getHome)
router.get('/about', publicCache(), validateRequest({ query: contentQuerySchema }), getAbout)
router.get('/contact', publicCache(), validateRequest({ query: contentQuerySchema }), getContact)
router.get('/footer', publicCache(), validateRequest({ query: contentQuerySchema }), getFooter)

export default router
