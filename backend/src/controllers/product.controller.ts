import type { NextFunction, Request, Response } from 'express'
import {
  getProductBySlug,
  listFeaturedProducts,
  listProducts,
} from '../services/product.service.js'
import { sendSuccess } from '../utils/apiResponse.js'
import { normalizeLanguage } from '../utils/i18n.js'
import type { ProductFeaturedQuery, ProductListQuery } from '../validators/product.validator.js'

export async function getProducts(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const query = req.query as unknown as ProductListQuery
    const result = await listProducts(query)
    sendSuccess(res, {
      message: 'Products retrieved successfully',
      data: result.items,
      pagination: result.pagination,
      meta: result.meta,
    })
  } catch (error) {
    next(error)
  }
}

export async function getFeaturedProducts(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const query = req.query as unknown as ProductFeaturedQuery
    const result = await listFeaturedProducts(query.limit, query.lang)
    sendSuccess(res, {
      message: 'Featured products retrieved successfully',
      data: result.items,
      meta: result.meta,
    })
  } catch (error) {
    next(error)
  }
}

export async function getProductDetail(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const slug = String(req.params.slug)
    const lang = normalizeLanguage(req.query.lang)
    const result = await getProductBySlug(slug, lang)
    sendSuccess(res, {
      message: 'Product retrieved successfully',
      data: result.product,
      meta: result.meta,
    })
  } catch (error) {
    next(error)
  }
}
