import { connectDatabase, disconnectDatabase } from '../config/database.js'
import { seedCategories } from './seedCategories.js'
import { seedContent } from './seedContent.js'
import { seedProducts } from './seedProducts.js'
import { seedServices } from './seedServices.js'

async function runAllSeeds(): Promise<void> {
  const connected = await connectDatabase()
  if (!connected) {
    console.error('[SEED] Could not connect to MongoDB. Check MONGODB_URI in backend/.env or start MongoDB.')
    process.exit(1)
  }

  try {
    const categories = await seedCategories()
    const products = await seedProducts()
    const services = await seedServices()
    const content = await seedContent()
    console.log(
      `[SEED] Completed safely (non-destructive): ` +
        `categories(+${categories.inserted}/${categories.skipped} kept), ` +
        `products(+${products.inserted}/${products.skipped} kept), ` +
        `services(+${services.inserted}/${services.skipped} kept), ` +
        `content(+${content.inserted}/${content.skipped} kept).`,
    )
  } finally {
    await disconnectDatabase()
  }
}

runAllSeeds().catch((error) => {
  console.error('[SEED] Failed:', error)
  process.exit(1)
})
