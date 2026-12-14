import { connectDatabase, disconnectDatabase } from '../config/database.js'
import { Service } from '../models/Service.js'
import { SEED_SERVICES } from './seedData.js'

export async function seedServices(): Promise<{ inserted: number; skipped: number }> {
  let inserted = 0
  let skipped = 0

  for (const item of SEED_SERVICES) {
    const res = await Service.updateOne(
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
      if (!ok) throw new Error('Unable to connect to MongoDB for seeding services')
      const { inserted, skipped } = await seedServices()
      console.log(`[SEED] Services: ${inserted} inserted, ${skipped} existing kept untouched`)
    })
    .finally(() => disconnectDatabase())
}
