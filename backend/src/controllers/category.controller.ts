import type { NextFunction, Request, Response } from 'express'
import { listActiveCategories } from '../services/category.service.js'
import { sendSuccess } from '../utils/apiResponse.js'
import type { CategoryListQuery } from '../validators/category.validator.js'

export async function getCategories(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const query = req.query as unknown as CategoryListQuery
    const result = await listActiveCategories(query.lang, query.includeEmpty)
    sendSuccess(res, {
      message: 'Categories retrieved successfully',
      data: result.items,
      meta: result.meta,
    })
  } catch (error) {
    next(error)
  }
}
