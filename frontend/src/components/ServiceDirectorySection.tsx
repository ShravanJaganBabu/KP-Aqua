import { useState } from 'react'
import { ArrowRight, CalendarCheck2, Check, RefreshCw, Wrench, X } from 'lucide-react'
import { useServiceDetail, useServices } from '../hooks/useServices'
import { WhatsAppIcon } from '../icons'
import type { SupportedLang } from '../types/api'
import type { ServiceItem } from '../types/service'
import { buildWhatsAppUrl } from '../utils/whatsapp'

interface Props {
  lang: SupportedLang
  whatsappNumber?: string
  onOpenAppointment: (presetIssue?: string) => void
}

const TEXT: Record<
  SupportedLang,
  {
    kicker: string
    title: string
    sub: string
    details: string
    enquire: string
    scheduleVisit: string
    errorTitle: string
    retry: string
  }
> = {
  en: {
    kicker: 'COMPLETE RO SERVICES',
    title: 'Sales, Installation, Service & AMC Across Chennai',
    sub: 'Service for all RO brands with doorstep technician visits by appointment.',
    details: 'Details',
    enquire: 'Enquire on WhatsApp',
    scheduleVisit: 'Request Appointment',
    errorTitle: 'Services temporarily offline',
    retry: 'Try again',
  },
  ta: {
    kicker: 'முழுமையான RO சேவைகள்',
    title: 'சென்னை முழுவதும் விற்பனை, நிறுவல், சேவை & AMC',
    sub: 'முன் பதிவின் மூலம் அனைத்து RO பிராண்டுகளுக்கும் வீட்டு வாசல் தொழில்நுட்ப சேவை.',
    details: 'விவரங்கள்',
    enquire: 'WhatsApp-ல் விசாரிக்கவும்',
    scheduleVisit: 'முன்பதிவு கோரிக்கை',
    errorTitle: 'சேவைகள் தற்காலிகமாக கிடைக்கவில்லை',
    retry: 'மீண்டும் முயற்சிக்கவும்',
  },
  hi: {
    kicker: 'संपूर्ण RO सेवाएं',
    title: 'चेन्नई भर में बिक्री, इंस्टॉलेशन, सर्विस और AMC',
    sub: 'अपॉइंटमेंट द्वारा सभी RO ब्रांड्स के लिए डोरस्टेप टेक्नीशियन विजिट।',
    details: 'विवरण',
    enquire: 'WhatsApp पर पूछताछ करें',
    scheduleVisit: 'अपॉइंटमेंट अनुरोध',
    errorTitle: 'सेवाएं अस्थायी रूप से उपलब्ध नहीं हैं',
    retry: 'पुनः प्रयास करें',
  },
}

export function ServiceDirectorySection({ lang, whatsappNumber, onOpenAppointment }: Props) {
  const { services, loading, error, retry } = useServices(lang)
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const detail = useServiceDetail(activeSlug, lang)
  const ui = TEXT[lang]

  return (
    <section className="kp-dynamic-section kp-services-directory" id="services-list" aria-label="RO Services Directory">
      <div className="kp-container">
        <div className="kp-section-head kp-section-head-split">
          <div>
            <p className="kp-section-kicker">{ui.kicker}</p>
            <h2 className="kp-section-title">{ui.title}</h2>
            <p className="kp-section-sub">{ui.sub}</p>
          </div>
          <button
            type="button"
            className="kp-btn-whatsapp kp-btn-sm"
            onClick={() => onOpenAppointment()}
          >
            <CalendarCheck2 size={18} />
            <span>{ui.scheduleVisit}</span>
          </button>
        </div>

        {loading && (
          <div className="kp-service-grid" aria-busy="true">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="kp-service-tile kp-skeleton-card">
                <div className="kp-skeleton-line wide" />
                <div className="kp-skeleton-line" />
                <div className="kp-skeleton-line short" />
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="kp-state-box" role="alert">
            <h3>{ui.errorTitle}</h3>
            <p>{error}</p>
            <div className="kp-state-actions">
              <button type="button" className="kp-outline-btn" onClick={retry}>
                <RefreshCw size={16} />
                <span>{ui.retry}</span>
              </button>
              <a
                className="kp-btn-whatsapp kp-btn-sm"
                href={buildWhatsAppUrl({ type: 'service_repair', phoneNumber: whatsappNumber })}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="kp-wa-svg" />
                <span>{ui.enquire}</span>
              </a>
            </div>
          </div>
        )}

        {!loading && !error && services.length > 0 && (
          <div className="kp-service-grid">
            {services.map((svc: ServiceItem) => (
              <article key={svc.slug} className="kp-service-tile">
                <div className="kp-service-tile-top">
                  <span className="kp-service-icon">
                    <Wrench size={18} />
                  </span>
                  <h3>{svc.name}</h3>
                </div>
                <p>{svc.shortDescription}</p>
                {svc.features.length > 0 && (
                  <ul className="kp-service-points">
                    {svc.features.slice(0, 2).map((f) => (
                      <li key={f}>
                        <Check size={14} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="kp-service-tile-actions">
                  <button
                    type="button"
                    className="kp-text-action"
                    onClick={() => setActiveSlug(svc.slug)}
                  >
                    {ui.details} <ArrowRight size={14} />
                  </button>
                  <a
                    className="kp-wa-link-pill"
                    href={buildWhatsAppUrl({
                      type: svc.enquiryType,
                      serviceName: svc.name,
                      phoneNumber: whatsappNumber,
                    })}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon className="kp-wa-svg-xs" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Service Detail Modal */}
      {activeSlug && (
        <div
          className="kp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Service Details"
          onClick={() => setActiveSlug(null)}
        >
          <div className="kp-modal-panel kp-service-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="kp-modal-close"
              aria-label="Close"
              onClick={() => setActiveSlug(null)}
            >
              <X size={22} />
            </button>

            {detail.loading && <div className="kp-skeleton-line wide" />}
            {!detail.loading && detail.service && (
              <div className="kp-service-modal-body">
                <h3>{detail.service.name}</h3>
                <p>{detail.service.fullDescription || detail.service.shortDescription}</p>
                {detail.service.features.length > 0 && (
                  <ul className="kp-detail-features">
                    {detail.service.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                )}
                <div className="kp-state-actions">
                  <a
                    className="kp-btn-whatsapp kp-btn-sm"
                    href={buildWhatsAppUrl({
                      type: detail.service.enquiryType,
                      serviceName: detail.service.name,
                      phoneNumber: whatsappNumber,
                    })}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon className="kp-wa-svg" />
                    <span>{ui.enquire}</span>
                  </a>
                  <button
                    type="button"
                    className="kp-outline-btn"
                    onClick={() => {
                      const svcName = detail.service?.name
                      setActiveSlug(null)
                      onOpenAppointment(svcName)
                    }}
                  >
                    <CalendarCheck2 size={16} />
                    <span>{ui.scheduleVisit}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
