export type WhatsAppEnquiryType =
  | 'general'
  | 'product'
  | 'installation'
  | 'service_repair'
  | 'filter_replacement'
  | 'amc'
  | 'commercial_ro'
  | 'industrial_ro'
  | 'appointment'

export interface ServiceItem {
  id: string
  name: string
  slug: string
  enquiryType: WhatsAppEnquiryType
  shortDescription: string
  fullDescription?: string
  image: string
  features: string[]
  isActive: boolean
  displayOrder: number
}

export interface HomeContentData {
  eyebrow: string
  h1Line1: string
  h1Line2: string
  h1Green: string
  subtitleLine1: string
  subtitleLine2: string
  heroCta: string
  heroFeatures: Array<{ top: string; bottom: string }>
  showcaseCards: {
    products: { title: string; description: string; ctaLabel: string }
    services: { title: string; description: string; ctaLabel: string }
    green: { title: string; description: string; ctaLabel: string }
  }
  howItWorksTitle: string
  howItWorksSteps: Array<{ top: string; bottom: string }>
  bannerTitle: string
  bannerSubtitle: string
  bannerCta: string
  business: {
    name: string
    whatsappNumber: string
    displayPhone: string
    appointmentNotice: string
  }
}

export interface AboutContentData {
  companyName: string
  heading: string
  summary: string
  ecoCommitment: string
  highlights: string[]
  serviceCoverage: string
}

export interface ContactContentData {
  companyName: string
  tagline: string
  address: string
  whatsappNumber: string
  displayPhone: string
  googleMapsUrl: string
  serviceCoverage: string
  appointmentNotice: string
}

export interface FooterContentData {
  companyName: string
  tagline: string
  address: string
  whatsappNumber: string
  displayPhone: string
  googleMapsUrl: string
  serviceCoverage: string
  copyrightHolder: string
  rightsText: string
}
