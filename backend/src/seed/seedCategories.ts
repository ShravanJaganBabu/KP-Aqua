import { connectDatabase, disconnectDatabase } from '../config/database.js'
import { Category } from '../models/Category.js'
import { SEED_CATEGORIES } from './seedData.js'

export async function seedCategories(): Promise<{ inserted: number; skipped: number }> {
  let inserted = 0
  let skipped = 0

  for (const item of SEED_CATEGORIES) {
    const res = await Category.updateOne(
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
      if (!ok) throw new Error('Unable to connect to MongoDB for seeding categories')
      const { inserted, skipped } = await seedCategories()
      console.log(`[SEED] Categories: ${inserted} inserted, ${skipped} existing kept untouched`)
    })
    .finally(() => disconnectDatabase())
}
