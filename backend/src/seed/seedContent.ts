import { connectDatabase, disconnectDatabase } from '../config/database.js'
import { SiteContent } from '../models/SiteContent.js'
import { SEED_SITE_CONTENT } from './seedData.js'

export async function seedContent(): Promise<{ inserted: number; skipped: number }> {
  const res = await SiteContent.updateOne(
    { key: SEED_SITE_CONTENT.key },
    { $setOnInsert: SEED_SITE_CONTENT },
    { upsert: true },
  )
  return res.upsertedCount > 0 ? { inserted: 1, skipped: 0 } : { inserted: 0, skipped: 1 }
}

if (import.meta.url === `file://${process.argv[1]?.replace(/\\/g, '/')}`) {
  connectDatabase()
    .then(async (ok) => {
      if (!ok) throw new Error('Unable to connect to MongoDB for seeding website content')
      const { inserted, skipped } = await seedContent()
      console.log(`[SEED] SiteContent: ${inserted} inserted, ${skipped} existing kept untouched`)
    })
    .finally(() => disconnectDatabase())
}
