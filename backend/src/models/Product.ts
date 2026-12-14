import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const localizedTextSchema = new Schema(
  {
    en: { type: String, required: true, trim: true },
    ta: { type: String, trim: true },
    hi: { type: String, trim: true },
  },
  { _id: false },
)

const productImageSchema = new Schema(
  {
    url: { type: String, required: true, trim: true },
    alt: { type: String, required: true, trim: true },
    width: { type: Number },
    height: { type: Number },
    aspectRatio: { type: String, default: '4/3', trim: true },
    isPrimary: { type: Boolean, default: false },
  },
  { _id: false },
)

const productSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    localizedName: { type: localizedTextSchema, required: false },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    modelNumber: { type: String, trim: true, default: '' },
    category: { type: String, required: true, trim: true },
    categorySlug: { type: String, required: true, lowercase: true, trim: true },
    description: { type: localizedTextSchema, required: true },
    shortDescription: { type: localizedTextSchema, required: true },
    images: { type: [productImageSchema], default: [] },
    purificationConfiguration: { type: String, trim: true },
    storageCapacity: { type: String, trim: true },
    mountingType: { type: String, trim: true },
    availableColours: { type: [String], default: [] },
    features: { type: [localizedTextSchema], default: [] },
    isFeatured: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
    isSampleData: { type: Boolean, default: false },
    sortOrder: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

// Indexes optimized for fast mobile catalog queries, category filtering, featured listing, and search
productSchema.index({ isAvailable: 1, sortOrder: 1, createdAt: -1 })
productSchema.index({ categorySlug: 1, isAvailable: 1, sortOrder: 1 })
productSchema.index({ isFeatured: 1, isAvailable: 1, sortOrder: 1 })
productSchema.index({
  name: 'text',
  modelNumber: 'text',
  category: 'text',
  'shortDescription.en': 'text',
  'description.en': 'text',
})

export type ProductDocument = InferSchemaType<typeof productSchema> & {
  _id: mongoose.Types.ObjectId
}

export const Product = mongoose.models.Product || mongoose.model('Product', productSchema)
