import { env } from '../config/environment.js'

export interface ProductImageInput {
  url: string
  alt: string
  width?: number | null
  height?: number | null
  aspectRatio?: string | null
  isPrimary?: boolean | null
}

export interface ResponsiveProductImage extends ProductImageInput {
  variants: {
    thumbnail: string
    mobile: string
    desktop: string
    webp: string
  }
}

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
])

const MAX_IMAGE_BYTES = 5 * 1024 * 1024 // 5 MB

/**
 * Validates future uploaded product/service images (MIME type & file size).
 */
export function validateImageUpload(file: { mimetype: string; size: number }): {
  valid: boolean
  reason?: string
} {
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.mimetype)) {
    return {
      valid: false,
      reason: 'Unsupported image type. Allowed formats: JPEG, PNG, WebP, AVIF.',
    }
  }
  if (file.size <= 0 || file.size > MAX_IMAGE_BYTES) {
    return {
      valid: false,
      reason: 'Image file size must be between 1 byte and 5 MB.',
    }
  }
  return { valid: true }
}

/**
 * Generates responsive CDN variants when using Cloudinary URLs.
 * Preserves aspect ratio using c_limit and uses f_auto,q_auto for WebP/AVIF delivery.
 */
export function buildCloudinaryVariant(url: string, width: number, format = 'auto'): string {
  if (!url.includes('res.cloudinary.com') || !url.includes('/image/upload/')) {
    return url
  }

  const transform = `f_${format},q_auto,w_${width},c_limit`
  return url.replace('/image/upload/', `/image/upload/${transform}/`)
}

export function formatProductImages(
  images: readonly ProductImageInput[] | undefined,
  fallbackAlt: string,
): ResponsiveProductImage[] {
  const list = images && images.length > 0
    ? images
    : [
        {
          url: env.imageFallbackUrl,
          alt: fallbackAlt,
          aspectRatio: '4/3',
          isPrimary: true,
        },
      ]

  return list.map((img, index) => {
    const safeUrl = img.url?.trim() || env.imageFallbackUrl
    return {
      url: safeUrl,
      alt: img.alt?.trim() || fallbackAlt,
      width: img.width ?? undefined,
      height: img.height ?? undefined,
      aspectRatio: img.aspectRatio || '4/3',
      isPrimary: img.isPrimary ?? index === 0,
      variants: {
        thumbnail: buildCloudinaryVariant(safeUrl, 320),
        mobile: buildCloudinaryVariant(safeUrl, 640),
        desktop: buildCloudinaryVariant(safeUrl, 1200),
        webp: buildCloudinaryVariant(safeUrl, 800, 'webp'),
      },
    }
  })
}
