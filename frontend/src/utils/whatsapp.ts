import type { WhatsAppEnquiryType } from '../types/service'

export const KP_AQUA_WHATSAPP_NUMBER = '918122001346'
export const KP_AQUA_DISPLAY_PHONE = '+91 81220 01346'
export const APPOINTMENT_CONFIRMATION_NOTICE =
  'Appointment requests are subject to confirmation by KP Aqua System.'

export interface AppointmentRequestDetails {
  preferredDate?: string
  preferredTime?: string
  location?: string
  roBrand?: string
  issueDescription?: string
}

export interface WhatsAppEnquiryInput {
  type: WhatsAppEnquiryType
  productName?: string
  modelNumber?: string
  serviceName?: string
  appointment?: AppointmentRequestDetails
  phoneNumber?: string
}

export function buildWhatsAppMessage(input: WhatsAppEnquiryInput): string {
  switch (input.type) {
    case 'product': {
      const productLabel = input.productName?.trim()
        ? input.modelNumber?.trim()
          ? `${input.productName.trim()} (${input.modelNumber.trim()})`
          : input.productName.trim()
        : 'your RO water purifiers'
      return `Hello KP Aqua System, I would like to enquire about ${productLabel}. Please share specifications and quotation details.`
    }

    case 'installation':
      return 'Hello KP Aqua System, I would like to enquire about RO purifier installation at my location in Chennai.'

    case 'service_repair': {
      const serviceLabel = input.serviceName?.trim() || 'RO service and repair'
      return `Hello KP Aqua System, I would like to enquire about ${serviceLabel}. Please let me know available slots.`
    }

    case 'filter_replacement':
      return 'Hello KP Aqua System, I need RO filter replacement service. Please let me know the details and available visit times.'

    case 'amc':
      return 'Hello KP Aqua System, I would like to know more about your Annual Maintenance Contract (AMC) options for RO purifiers.'

    case 'commercial_ro':
      return 'Hello KP Aqua System, I am interested in Commercial RO Systems for my workplace/facility. Please advise on suitable options.'

    case 'industrial_ro':
      return 'Hello KP Aqua System, I would like to discuss an Industrial RO System requirement for our application.'

    case 'appointment': {
      const a = input.appointment ?? {}
      const lines = [
        'Hello KP Aqua System, I would like to request an RO service appointment:',
        `- Preferred Date: ${a.preferredDate?.trim() || 'To be discussed'}`,
        `- Preferred Time: ${a.preferredTime?.trim() || 'To be discussed'}`,
        `- Location: ${a.location?.trim() || 'Chennai'}`,
        `- RO Brand: ${a.roBrand?.trim() || 'Not specified'}`,
        `- Issue Description: ${a.issueDescription?.trim() || 'General service / inspection'}`,
        '',
        `Note: ${APPOINTMENT_CONFIRMATION_NOTICE}`,
      ]
      return lines.join('\n')
    }

    case 'general':
    default:
      return 'Hello KP Aqua System, I would like to enquire about your RO purifiers and services.'
  }
}

export function buildWhatsAppUrl(input: WhatsAppEnquiryInput): string {
  const digits = (input.phoneNumber || KP_AQUA_WHATSAPP_NUMBER).replace(/[^\d]/g, '')
  const message = buildWhatsAppMessage(input)
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
