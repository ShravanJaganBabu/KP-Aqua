import mongoose, { Schema, type InferSchemaType } from 'mongoose'

const localizedTextSchema = new Schema(
  {
    en: { type: String, required: true, trim: true },
    ta: { type: String, trim: true },
    hi: { type: String, trim: true },
  },
  { _id: false },
)

const twoLineLocalizedSchema = new Schema(
  {
    top: { type: localizedTextSchema, required: true },
    bottom: { type: localizedTextSchema, required: true },
  },
  { _id: false },
)

const cardLocalizedSchema = new Schema(
  {
    title: { type: localizedTextSchema, required: true },
    description: { type: localizedTextSchema, required: true },
    ctaLabel: { type: localizedTextSchema, required: true },
  },
  { _id: false },
)

/**
 * Single-source-of-truth Website Content collection.
 * Business identity, address, WhatsApp number, Google Maps link, and service coverage
 * live in `business` once so they are never duplicated across collections.
 */
const siteContentSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: 'primary' },
    business: {
      name: { type: String, required: true, trim: true },
      tagline: { type: localizedTextSchema, required: true },
      address: { type: String, required: true, trim: true },
      whatsappNumber: { type: String, required: true, trim: true },
      displayPhone: { type: String, required: true, trim: true },
      googleMapsUrl: { type: String, required: true, trim: true },
      serviceCoverage: { type: localizedTextSchema, required: true },
      appointmentNotice: { type: localizedTextSchema, required: true },
    },
    home: {
      eyebrow: { type: localizedTextSchema, required: true },
      h1Line1: { type: localizedTextSchema, required: true },
      h1Line2: { type: localizedTextSchema, required: true },
      h1Green: { type: localizedTextSchema, required: true },
      subtitleLine1: { type: localizedTextSchema, required: true },
      subtitleLine2: { type: localizedTextSchema, required: true },
      heroCta: { type: localizedTextSchema, required: true },
      heroFeatures: { type: [twoLineLocalizedSchema], default: [] },
      showcaseCards: {
        products: { type: cardLocalizedSchema, required: true },
        services: { type: cardLocalizedSchema, required: true },
        green: { type: cardLocalizedSchema, required: true },
      },
      howItWorksTitle: { type: localizedTextSchema, required: true },
      howItWorksSteps: { type: [twoLineLocalizedSchema], default: [] },
      bannerTitle: { type: localizedTextSchema, required: true },
      bannerSubtitle: { type: localizedTextSchema, required: true },
      bannerCta: { type: localizedTextSchema, required: true },
    },
    about: {
      heading: { type: localizedTextSchema, required: true },
      summary: { type: localizedTextSchema, required: true },
      ecoCommitment: { type: localizedTextSchema, required: true },
      highlights: { type: [localizedTextSchema], default: [] },
    },
    footer: {
      copyrightHolder: { type: String, required: true, trim: true },
      rightsText: { type: localizedTextSchema, required: true },
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
)

export type SiteContentDocument = InferSchemaType<typeof siteContentSchema> & {
  _id: mongoose.Types.ObjectId
}

export const SiteContent =
  mongoose.models.SiteContent || mongoose.model('SiteContent', siteContentSchema)
