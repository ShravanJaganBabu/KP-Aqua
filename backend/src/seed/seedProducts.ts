import { connectDatabase, disconnectDatabase } from '../config/database.js'
import { Product } from '../models/Product.js'
import { SEED_PRODUCTS } from './seedData.js'

/**
 * Inserts sample demonstration products safely using $setOnInsert.
 * Re-running never creates duplicates and never overwrites or deletes production products.
 */
export async function seedProducts(): Promise<{ inserted: number; skipped: number }> {
  let inserted = 0
  let skipped = 0

  for (const item of SEED_PRODUCTS) {
    const res = await Product.updateOne(
      { slug: item.slug },
      { $setOnInsert: item },
      { upsert: true },
    )
    if (res.upsertedCount > 0) inserted += 1
    else skipped += 1
  }

  return { inserted, skipped }
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  connectDatabase()
    .then(async (ok) => {
      if (!ok) throw new Error('Unable to connect to MongoDB for seeding products')
      const { inserted, skipped } = await seedProducts()
      console.log(`[SEED] Products: ${inserted} inserted, ${skipped} existing kept untouched`)
    })
    .finally(() => disconnectDatabase())
}
