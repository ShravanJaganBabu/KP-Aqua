import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const localizedTextSchema = new Schema(
  {
    en: { type: String, required: true, trim: true },
    ta: { type: String, trim: true },
    hi: { type: String, trim: true },
  },
  { _id: false },
)

const serviceSchema = new Schema(
  {
    name: { type: localizedTextSchema, required: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    enquiryType: {
      type: String,
      enum: [
        'general',
        'product',
        'installation',
        'service_repair',
        'filter_replacement',
        'amc',
        'commercial_ro',
        'industrial_ro',
        'appointment',
      ],
      default: 'service_repair',
    },
    shortDescription: { type: localizedTextSchema, required: true },
    fullDescription: { type: localizedTextSchema, required: true },
    image: { type: String, trim: true, default: '' },
    features: { type: [localizedTextSchema], default: [] },
    isActive: { type: Boolean, default: true },
    displayOrder: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

serviceSchema.index({ isActive: 1, displayOrder: 1 })

export type ServiceDocument = InferSchemaType<typeof serviceSchema> & {
  _id: mongoose.Types.ObjectId
}

export const Service = mongoose.models.Service || mongoose.model('Service', serviceSchema)
