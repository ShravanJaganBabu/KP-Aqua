import type { NextFunction, Request, Response } from 'express'
import {
  getAboutContent,
  getContactContent,
  getFooterContent,
  getHomeContent,
} from '../services/content.service.js'
import { sendSuccess } from '../utils/apiResponse.js'
import { normalizeLanguage } from '../utils/i18n.js'

export async function getHome(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const lang = normalizeLanguage(req.query.lang)
    const result = await getHomeContent(lang)
    sendSuccess(res, {
      message: 'Homepage content retrieved successfully',
      data: result.data,
      meta: result.meta,
    })
  } catch (error) {
    next(error)
  }
}

export async function getAbout(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const lang = normalizeLanguage(req.query.lang)
    const result = await getAboutContent(lang)
    sendSuccess(res, {
      message: 'About content retrieved successfully',
      data: result.data,
      meta: result.meta,
    })
  } catch (error) {
    next(error)
  }
}

export async function getContact(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const lang = normalizeLanguage(req.query.lang)
    const result = await getContactContent(lang)
    sendSuccess(res, {
      message: 'Contact information retrieved successfully',
      data: result.data,
      meta: result.meta,
    })
  } catch (error) {
    next(error)
  }
}

export async function getFooter(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const lang = normalizeLanguage(req.query.lang)
    const result = await getFooterContent(lang)
    sendSuccess(res, {
      message: 'Footer content retrieved successfully',
      data: result.data,
      meta: result.meta,
    })
  } catch (error) {
    next(error)
  }
}
