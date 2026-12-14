import type { NextFunction, Request, Response } from 'express'
import { getServiceBySlug, listActiveServices } from '../services/service.service.js'
import { sendSuccess } from '../utils/apiResponse.js'
import { normalizeLanguage } from '../utils/i18n.js'

export async function getServices(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const lang = normalizeLanguage(req.query.lang)
    const result = await listActiveServices(lang)
    sendSuccess(res, {
      message: 'Services retrieved successfully',
      data: result.items,
      meta: result.meta,
    })
  } catch (error) {
    next(error)
  }
}

export async function getServiceDetail(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const slug = String(req.params.slug)
    const lang = normalizeLanguage(req.query.lang)
    const result = await getServiceBySlug(slug, lang)
    sendSuccess(res, {
      message: 'Service retrieved successfully',
      data: result.service,
      meta: result.meta,
    })
  } catch (error) {
    next(error)
  }
}
