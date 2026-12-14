export interface ResponsiveProductImage {
  url: string
  alt: string
  width?: number
  height?: number
  aspectRatio?: string
  isPrimary?: boolean
  variants?: {
    thumbnail: string
    mobile: string
    desktop: string
    webp: string
  }
}

export interface ProductSummary {
  id: string
  name: string
  slug: string
  modelNumber?: string
  category: string
  categorySlug: string
  shortDescription: string
  images: ResponsiveProductImage[]
  purificationConfiguration?: string
  storageCapacity?: string
  mountingType?: string
  availableColours: string[]
  isFeatured: boolean
  isAvailable: boolean
  isSampleData?: boolean
  sortOrder: number
}

export interface ProductDetail extends ProductSummary {
  description: string
  features: string[]
  createdAt?: string
  updatedAt?: string
}

export interface ProductCategory {
  id: string
  name: string
  slug: string
  description: string
  image: string
  isActive: boolean
  displayOrder: number
  productCount: number
}

export interface ProductQueryParams {
  search?: string
  category?: string
  featured?: boolean
  page?: number
  limit?: number
  sort?: 'order' | 'featured' | 'newest' | 'name_asc' | 'name_desc'
  lang?: 'en' | 'ta' | 'hi'
}
