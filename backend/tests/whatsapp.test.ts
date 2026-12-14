import { describe, expect, it } from 'vitest'
import {
  APPOINTMENT_CONFIRMATION_NOTICE,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from '../../frontend/src/utils/whatsapp.js'

describe('WhatsApp URL & Message Generation (All 9 Enquiry Types)', () => {
  it('generates valid wa.me URL for business number +91 8122001346', () => {
    const url = buildWhatsAppUrl({ type: 'general' })
    expect(url.startsWith('https://wa.me/918122001346?text=')).toBe(true)
  })

  it('automatically includes product name in product enquiries', () => {
    const msg = buildWhatsAppMessage({
      type: 'product',
      productName: 'KP Aqua Wall-Mounted Home RO System',
    })
    expect(msg).toContain('KP Aqua Wall-Mounted Home RO System')
  })

  it('automatically includes service type in service enquiries', () => {
    const msg = buildWhatsAppMessage({
      type: 'service_repair',
      serviceName: 'Spare Parts Replacement',
    })
    expect(msg).toContain('Spare Parts Replacement')
  })

  it('generates distinct enquiry messages for installation, filter replacement, AMC, commercial, and industrial RO', () => {
    expect(buildWhatsAppMessage({ type: 'installation' })).toContain('installation')
    expect(buildWhatsAppMessage({ type: 'filter_replacement' })).toContain('filter replacement')
    expect(buildWhatsAppMessage({ type: 'amc' })).toContain('Annual Maintenance Contract')
    expect(buildWhatsAppMessage({ type: 'commercial_ro' })).toContain('Commercial RO')
    expect(buildWhatsAppMessage({ type: 'industrial_ro' })).toContain('Industrial RO')
  })

  it('builds structured appointment request with all fields and mandatory confirmation notice', () => {
    const msg = buildWhatsAppMessage({
      type: 'appointment',
      appointment: {
        preferredDate: '2026-12-15',
        preferredTime: 'Morning (10 AM - 1 PM)',
        location: 'Alandur, Chennai',
        roBrand: 'Kent',
        issueDescription: 'Low water flow',
      },
    })

    expect(msg).toContain('2026-12-15')
    expect(msg).toContain('Morning (10 AM - 1 PM)')
    expect(msg).toContain('Alandur, Chennai')
    expect(msg).toContain('Kent')
    expect(msg).toContain('Low water flow')
    expect(msg).toContain(APPOINTMENT_CONFIRMATION_NOTICE)
    expect(msg.toLowerCase()).not.toContain('booking is confirmed')
  })
})
