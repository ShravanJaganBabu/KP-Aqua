import { MongoMemoryServer } from 'mongodb-memory-server'
import request from 'supertest'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createApp } from '../src/app.js'
import { connectDatabase, disconnectDatabase } from '../src/config/database.js'
import { Product } from '../src/models/Product.js'
import { seedCategories } from '../src/seed/seedCategories.js'
import { seedContent } from '../src/seed/seedContent.js'
import { seedProducts } from '../src/seed/seedProducts.js'
import { seedServices } from '../src/seed/seedServices.js'

describe('Live MongoDB 7.0 Integration Tests (Real Mongoose Queries & Seeding)', () => {
  let mongod: MongoMemoryServer
  const app = createApp()

  beforeAll(async () => {
    mongod = await MongoMemoryServer.create({
      binary: { version: '7.0.14' },
    })
    const ok = await connectDatabase(mongod.getUri(), 10000)
    expect(ok).toBe(true)
  }, 120_000)

  afterAll(async () => {
    await disconnectDatabase()
    if (mongod) await mongod.stop()
  })

  it('returns proper empty state (not DB error) when products collection is empty', async () => {
    const health = await request(app).get('/api/health')
    expect(health.status).toBe(200)
    expect(health.body.data.healthy).toBe(true)
    expect(health.body.data.catalogueHealthy).toBe(true)

    const empty = await request(app).get('/api/products')
    expect(empty.status).toBe(200)
    expect(empty.body.success).toBe(true)
    expect(empty.body.data).toEqual([])
    expect(empty.body.pagination.total).toBe(0)
  })

  it('seeds categories, products, services, and content idempotently without overwriting existing records', async () => {
    const firstCats = await seedCategories()
    const firstProds = await seedProducts()
    const firstSvcs = await seedServices()
    const firstContent = await seedContent()

    expect(firstCats.inserted).toBe(5)
    expect(firstProds.inserted).toBe(5)
    expect(firstSvcs.inserted).toBe(8)
    expect(firstContent.inserted).toBe(1)

    // Modify one product to simulate a real production edit, then re-run seed
    await Product.updateOne(
      { slug: 'kp-aqua-domestic-ro-standard' },
      { $set: { modelNumber: 'KP-CUSTOM-01', isSampleData: false } },
    )

    const secondProds = await seedProducts()
    expect(secondProds.inserted).toBe(0)
    expect(secondProds.skipped).toBe(5)

    // Confirm production customization was preserved
    const updated = await Product.findOne({ slug: 'kp-aqua-domestic-ro-standard' }).lean()
    expect(updated?.modelNumber).toBe('KP-CUSTOM-01')
    expect(updated?.isSampleData).toBe(false)
  })

  it('supports live MongoDB listing, category filtering, search, pagination, featured, and slug details', async () => {
    const list = await request(app).get('/api/products?page=1&limit=2&sort=order&lang=en')
    expect(list.status).toBe(200)
    expect(list.body.data).toHaveLength(2)
    expect(list.body.pagination.total).toBe(5)
    expect(list.body.pagination.totalPages).toBe(3)

    const byCategory = await request(app).get('/api/products?category=wall-mounted-ro-purifiers')
    expect(byCategory.status).toBe(200)
    expect(byCategory.body.data).toHaveLength(1)
    expect(byCategory.body.data[0].slug).toBe('kp-aqua-wall-mounted-home-ro')
    expect(byCategory.body.data[0].isSampleData).toBe(true)

    const search = await request(app).get('/api/products?search=Tabletop')
    expect(search.status).toBe(200)
    expect(search.body.data).toHaveLength(1)
    expect(search.body.data[0].slug).toBe('kp-aqua-tabletop-ro-purifier')

    const featured = await request(app).get('/api/products/featured')
    expect(featured.status).toBe(200)
    expect(featured.body.data.length).toBe(4)

    const detail = await request(app).get('/api/products/kp-aqua-commercial-ro-system?lang=ta')
    expect(detail.status).toBe(200)
    expect(detail.body.data.slug).toBe('kp-aqua-commercial-ro-system')
    expect(detail.body.meta).toEqual({ language: 'ta', fallbackUsed: false })

    const categories = await request(app).get('/api/categories?lang=hi')
    expect(categories.status).toBe(200)
    expect(categories.body.data).toHaveLength(5)
    expect(categories.body.data[0].productCount).toBe(1)

    const services = await request(app).get('/api/services?lang=en')
    expect(services.status).toBe(200)
    expect(services.body.data).toHaveLength(8)

    const home = await request(app).get('/api/content/home?lang=en')
    expect(home.status).toBe(200)
    expect(home.body.data.business.whatsappNumber).toBe('918122001346')
  })

  it('reports degraded 503 cleanly when MongoDB disconnects', async () => {
    await disconnectDatabase()

    const health = await request(app).get('/api/health')
    expect(health.status).toBe(503)
    expect(health.body.data.catalogueHealthy).toBe(false)
    expect(health.body.data.database).toBe('disconnected')

    const products = await request(app).get('/api/products')
    expect(products.status).toBe(503)
    expect(products.body.code).toBe('DATABASE_UNAVAILABLE')
  })
})
