import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const localizedTextSchema = new Schema(
  {
    en: { type: String, required: true, trim: true },
    ta: { type: String, trim: true },
    hi: { type: String, trim: true },
  },
  { _id: false },
)

const categorySchema = new Schema(
  {
    name: { type: localizedTextSchema, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    description: { type: localizedTextSchema, required: true },
    image: { type: String, trim: true, default: '' },
    isActive: { type: Boolean, default: true },
    hasVerifiedOffering: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

categorySchema.index({ isActive: 1, displayOrder: 1 })

export type CategoryDocument = InferSchemaType<typeof categorySchema> & {
  _id: mongoose.Types.ObjectId
}

export const Category = mongoose.models.Category || mongoose.model('Category', categorySchema)
