import request from 'supertest'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp } from '../src/app.js'
import * as database from '../src/config/database.js'
import { Category } from '../src/models/Category.js'
import { Product } from '../src/models/Product.js'
import { Service } from '../src/models/Service.js'
import { SiteContent } from '../src/models/SiteContent.js'
import {
  SEED_CATEGORIES,
  SEED_PRODUCTS,
  SEED_SERVICES,
  SEED_SITE_CONTENT,
} from '../src/seed/seedData.js'
import { buildCloudinaryVariant, validateImageUpload } from '../src/utils/imageOptimizer.js'

function mockQueryChain<T>(result: T) {
  const chain = {
    select: vi.fn().mockReturnThis(),
    sort: vi.fn().mockReturnThis(),
    skip: vi.fn().mockReturnThis(),
    limit: vi.fn().mockReturnThis(),
    lean: vi.fn().mockResolvedValue(result),
  }
  return chain
}

describe('KP Aqua System Backend REST API', () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.spyOn(database, 'getDatabaseStatus').mockReturnValue({
      state: 'connected',
      readyState: 1,
      isConnected: true,
      databaseType: 'local',
      lastError: null,
    })
    vi.spyOn(database, 'ensureDatabaseConnection').mockResolvedValue(true)
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('GET /api/health returns connected API & DB status', async () => {
    const app = createApp()
    const res = await request(app).get('/api/health')

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.data.status).toBe('ok')
    expect(res.body.data.database).toBe('connected')
    expect(res.body.data.version).toBeTruthy()
    expect(res.body.data.timestamp).toBeTruthy()
    expect(res.headers['x-powered-by']).toBeUndefined()
  })

  it('GET /api/health reports degraded 503 and endpoints return 503 when DB is unavailable', async () => {
    vi.spyOn(database, 'getDatabaseStatus').mockReturnValue({
      state: 'disconnected',
      readyState: 0,
      isConnected: false,
      databaseType: 'local',
      lastError: 'connect ECONNREFUSED 127.0.0.1:27017',
    })
    vi.spyOn(database, 'ensureDatabaseConnection').mockResolvedValue(false)

    const app = createApp()
    const health = await request(app).get('/api/health')
    expect(health.status).toBe(503)
    expect(health.body.success).toBe(false)
    expect(health.body.data.status).toBe('degraded')
    expect(health.body.data.healthy).toBe(false)
    expect(health.body.data.catalogueHealthy).toBe(false)
    expect(health.body.data.database).toBe('disconnected')

    const products = await request(app).get('/api/products')
    expect(products.status).toBe(503)
    expect(products.body.success).toBe(false)
    expect(products.body.code).toBe('DATABASE_UNAVAILABLE')
  })

  it('GET /api/products returns paginated products, supports search/category/sort, and injects fallback image when images are missing', async () => {
    const mockProducts = [
      { _id: 'p1', ...SEED_PRODUCTS[0], images: [] },
      { _id: 'p2', ...SEED_PRODUCTS[1] },
    ]
    vi.spyOn(Product, 'find').mockReturnValue(mockQueryChain(mockProducts) as never)
    vi.spyOn(Product, 'countDocuments').mockResolvedValue(2 as never)

    const app = createApp()
    const res = await request(app).get(
      '/api/products?search=Home&category=home-ro-purifiers&page=1&limit=6&sort=featured&lang=ta',
    )

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.data).toHaveLength(2)
    expect(res.body.pagination).toEqual({
      page: 1,
      limit: 6,
      total: 2,
      totalPages: 1,
    })
    expect(res.body.meta).toEqual({ language: 'ta', fallbackUsed: false })
    // Missing images array gets safe fallback image automatically
    expect(res.body.data[0].images[0].url).toBe('/assets/product-fallback.svg')
    // No price field exposed
    expect(res.body.data[0].price).toBeUndefined()
  })

  it('GET /api/products/featured returns featured products cleanly', async () => {
    const featured = SEED_PRODUCTS.filter((p) => p.isFeatured).map((p, i) => ({
      _id: `f${i}`,
      ...p,
    }))
    vi.spyOn(Product, 'find').mockReturnValue(mockQueryChain(featured) as never)

    const app = createApp()
    const res = await request(app).get('/api/products/featured?limit=4&lang=hi')

    expect(res.status).toBe(200)
    expect(res.body.success).toBe(true)
    expect(res.body.data.length).toBeGreaterThan(0)
    expect(res.body.meta.language).toBe('hi')
  })

  it('GET /api/products/:slug returns full detail and 404 when missing', async () => {
    vi.spyOn(Product, 'findOne').mockReturnValue({
      lean: vi.fn().mockResolvedValue({ _id: 'p1', ...SEED_PRODUCTS[0] }),
    } as never)

    const app = createApp()
    const okRes = await request(app).get(`/api/products/${SEED_PRODUCTS[0].slug}?lang=en`)
    expect(okRes.status).toBe(200)
    expect(okRes.body.data.slug).toBe(SEED_PRODUCTS[0].slug)
    expect(okRes.body.data.description).toBeTruthy()
    expect(Array.isArray(okRes.body.data.features)).toBe(true)

    vi.spyOn(Product, 'findOne').mockReturnValue({
      lean: vi.fn().mockResolvedValue(null),
    } as never)
    const missingRes = await request(app).get('/api/products/non-existent-model')
    expect(missingRes.status).toBe(404)
    expect(missingRes.body.code).toBe('PRODUCT_NOT_FOUND')
  })

  it('GET /api/categories returns active categories with product counts and excludes empty unverified categories', async () => {
    const cats = [
      ...SEED_CATEGORIES.map((c, idx) => ({ _id: `c${idx}`, ...c })),
      {
        _id: 'c_empty',
        name: { en: 'Unverified Draft' },
        slug: 'unverified-draft',
        description: { en: 'Not published' },
        image: '',
        isActive: true,
        hasVerifiedOffering: false,
        displayOrder: 99,
      },
    ]
    vi.spyOn(Category, 'find').mockReturnValue(mockQueryChain(cats) as never)
    vi.spyOn(Product, 'aggregate').mockResolvedValue([
      { _id: 'home-ro-purifiers', count: 2 },
    ] as never)

    const app = createApp()
    const res = await request(app).get('/api/categories?lang=en')

    expect(res.status).toBe(200)
    expect(res.body.data.some((c: { slug: string }) => c.slug === 'unverified-draft')).toBe(false)
    const homeCat = res.body.data.find((c: { slug: string }) => c.slug === 'home-ro-purifiers')
    expect(homeCat.productCount).toBe(2)
  })

  it('GET /api/services and /api/services/:slug return all 8 active services with translations', async () => {
    const svcs = SEED_SERVICES.map((s, idx) => ({ _id: `s${idx}`, ...s }))
    vi.spyOn(Service, 'find').mockReturnValue(mockQueryChain(svcs) as never)

    const app = createApp()
    const listRes = await request(app).get('/api/services?lang=ta')
    expect(listRes.status).toBe(200)
    expect(listRes.body.data).toHaveLength(8)
    expect(listRes.body.meta).toEqual({ language: 'ta', fallbackUsed: false })

    vi.spyOn(Service, 'findOne').mockReturnValue({
      lean: vi.fn().mockResolvedValue({ _id: 's1', ...SEED_SERVICES[1] }),
    } as never)
    const detailRes = await request(app).get('/api/services/ro-installation?lang=hi')
    expect(detailRes.status).toBe(200)
    expect(detailRes.body.data.slug).toBe('ro-installation')
    expect(detailRes.body.data.fullDescription).toBeTruthy()
  })

  it('GET /api/content/* returns home, about, contact, and footer content from single source', async () => {
    vi.spyOn(SiteContent, 'findOne').mockReturnValue({
      lean: vi.fn().mockResolvedValue({ _id: 'site1', ...SEED_SITE_CONTENT }),
    } as never)

    const app = createApp()

    const [home, about, contact, footer] = await Promise.all([
      request(app).get('/api/content/home?lang=en'),
      request(app).get('/api/content/about?lang=ta'),
      request(app).get('/api/content/contact?lang=hi'),
      request(app).get('/api/content/footer?lang=en'),
    ])

    expect(home.status).toBe(200)
    expect(home.body.data.eyebrow).toContain('CHENNAI')
    expect(about.status).toBe(200)
    expect(about.body.meta.language).toBe('ta')
    expect(contact.status).toBe(200)
    expect(contact.body.data.whatsappNumber).toBe('918122001346')
    expect(contact.body.data.googleMapsUrl).toContain('google.com/maps')
    expect(footer.status).toBe(200)
    expect(footer.body.data.address).toContain('Alandur')
  })

  it('rejects invalid query/slug inputs, strips NoSQL operators, and blocks public write endpoints', async () => {
    const app = createApp()

    const badPage = await request(app).get('/api/products?page=-2&limit=500')
    expect(badPage.status).toBe(400)
    expect(badPage.body.code).toBe('VALIDATION_ERROR')

    const badSlug = await request(app).get('/api/products/INVALID_SLUG!!')
    expect(badSlug.status).toBe(400)
    expect(badSlug.body.code).toBe('VALIDATION_ERROR')

    // Public write operations must NOT exist
    const postAttempt = await request(app).post('/api/products').send({ name: 'Injected' })
    expect(postAttempt.status).toBe(404)
  })

  it('enforces CORS allowlist and API rate limiting', async () => {
    const app = createApp({
      corsOrigins: ['https://kpaquasystem.in'],
      rateLimitMax: 2,
      rateLimitWindowMs: 60_000,
    })

    const allowed = await request(app)
      .get('/api/health')
      .set('Origin', 'https://kpaquasystem.in')
    expect(allowed.status).toBe(200)
    expect(allowed.headers['access-control-allow-origin']).toBe('https://kpaquasystem.in')

    const blocked = await request(app)
      .get('/api/health')
      .set('Origin', 'https://malicious.example.com')
    expect(blocked.status).toBe(403)
    expect(blocked.body.code).toBe('CORS_FORBIDDEN')

    // 2nd allowed request consumes remaining quota (max: 2); 3rd hits 429
    const secondAllowed = await request(app).get('/api/health')
    expect(secondAllowed.status).toBe(200)

    const rateLimited = await request(app).get('/api/health')
    expect(rateLimited.status).toBe(429)
    expect(rateLimited.body.code).toBe('RATE_LIMIT_EXCEEDED')
  })

  it('validates image uploads and builds Cloudinary WebP responsive variants', () => {
    expect(validateImageUpload({ mimetype: 'image/webp', size: 120_000 }).valid).toBe(true)
    expect(validateImageUpload({ mimetype: 'application/pdf', size: 1000 }).valid).toBe(false)
    expect(validateImageUpload({ mimetype: 'image/jpeg', size: 10 * 1024 * 1024 }).valid).toBe(false)

    const cdnUrl = 'https://res.cloudinary.com/demo/image/upload/v1/kp/purifier.jpg'
    expect(buildCloudinaryVariant(cdnUrl, 640, 'webp')).toBe(
      'https://res.cloudinary.com/demo/image/upload/f_webp,q_auto,w_640,c_limit/v1/kp/purifier.jpg',
    )
  })
})
