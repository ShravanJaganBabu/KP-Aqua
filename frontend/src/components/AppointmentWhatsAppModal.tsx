import { useEffect, useState } from 'react'
import { ArrowRight, Info, X } from 'lucide-react'
import { WhatsAppIcon } from '../icons'
import type { SupportedLang } from '../types/api'
import {
  APPOINTMENT_CONFIRMATION_NOTICE,
  buildWhatsAppUrl,
} from '../utils/whatsapp'

interface Props {
  open: boolean
  lang: SupportedLang
  presetIssue?: string
  whatsappNumber?: string
  noticeText?: string
  onClose: () => void
}

const LABELS: Record<
  SupportedLang,
  {
    title: string
    sub: string
    date: string
    time: string
    location: string
    locationPlaceholder: string
    brand: string
    brandPlaceholder: string
    issue: string
    issuePlaceholder: string
    submit: string
    notice: string
  }
> = {
  en: {
    title: 'Request an RO Appointment on WhatsApp',
    sub: 'Fill in your preferred visit details below to open a prefilled WhatsApp message to KP Aqua System.',
    date: 'Preferred Date',
    time: 'Preferred Time',
    location: 'Location (Area in Chennai)',
    locationPlaceholder: 'e.g., Alandur, Velachery, Adyar...',
    brand: 'RO Brand',
    brandPlaceholder: 'e.g., Kent, Aquaguard, Pureit, Custom RO...',
    issue: 'Issue / Service Description',
    issuePlaceholder: 'e.g., Low water flow, filter change, new installation...',
    submit: 'Open Prefilled WhatsApp Message',
    notice: APPOINTMENT_CONFIRMATION_NOTICE,
  },
  ta: {
    title: 'WhatsApp-ல் RO முன்பதிவு கோரிக்கை',
    sub: 'உங்கள் விருப்ப நேர விவரங்களை நிரப்பினால் KP Aqua System-க்கு தயார் செய்யப்பட்ட WhatsApp செய்தி திறக்கும்.',
    date: 'விருப்பத் தேதி',
    time: 'விருப்ப நேரம்',
    location: 'இடம் (சென்னை பகுதி)',
    locationPlaceholder: 'எ.கா. ஆலந்தூர், வேளச்சேரி, அடையாறு...',
    brand: 'RO பிராண்ட்',
    brandPlaceholder: 'எ.கா. Kent, Aquaguard, Pureit...',
    issue: 'சேவை / பிரச்சனை விபரம்',
    issuePlaceholder: 'எ.கா. வடிகட்டி மாற்றம், புதிய நிறுவல், பழுது...',
    submit: 'WhatsApp செய்தியைத் திறக்கவும்',
    notice: 'முன்பதிவு கோரிக்கைகள் KP Aqua System-இன் உறுதிப்படுத்தலுக்கு உட்பட்டவை.',
  },
  hi: {
    title: 'WhatsApp पर RO अपॉइंटमेंट अनुरोध',
    sub: 'अपनी पसंदीदा विजिट जानकारी भरें — KP Aqua System के लिए पहले से तैयार WhatsApp संदेश खुल जाएगा।',
    date: 'पसंदीदा तारीख',
    time: 'पसंदीदा समय',
    location: 'लोकेशन (चेन्नई क्षेत्र)',
    locationPlaceholder: 'जैसे: आलंदूर, वेलाचेरी, अडयार...',
    brand: 'RO ब्रांड',
    brandPlaceholder: 'जैसे: Kent, Aquaguard, Pureit...',
    issue: 'समस्या / सेवा विवरण',
    issuePlaceholder: 'जैसे: फ़िल्टर बदलना, नया इंस्टॉलेशन, कम फ्लो...',
    submit: 'WhatsApp संदेश खोलें',
    notice: 'अपॉइंटमेंट अनुरोध KP Aqua System द्वारा पुष्टि के अधीन हैं।',
  },
}

export function AppointmentWhatsAppModal({
  open,
  lang,
  presetIssue,
  whatsappNumber,
  noticeText,
  onClose,
}: Props) {
  const [preferredDate, setPreferredDate] = useState('')
  const [preferredTime, setPreferredTime] = useState('Morning (10 AM - 1 PM)')
  const [location, setLocation] = useState('')
  const [roBrand, setRoBrand] = useState('')
  const [issueDescription, setIssueDescription] = useState(presetIssue || '')

  useEffect(() => {
    if (presetIssue) setIssueDescription(presetIssue)
  }, [presetIssue])

  if (!open) return null

  const l = LABELS[lang]
  const notice = noticeText || l.notice

  const whatsappUrl = buildWhatsAppUrl({
    type: 'appointment',
    phoneNumber: whatsappNumber,
    appointment: {
      preferredDate,
      preferredTime,
      location,
      roBrand,
      issueDescription,
    },
  })

  return (
    <div
      className="kp-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={l.title}
      onClick={onClose}
    >
      <div className="kp-modal-panel kp-appt-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="kp-modal-close"
          aria-label="Close"
          onClick={onClose}
        >
          <X size={22} />
        </button>

        <h3 className="kp-appt-title">{l.title}</h3>
        <p className="kp-appt-sub">{l.sub}</p>

        <div className="kp-appt-fields">
          <div className="kp-appt-row">
            <label>
              <span>{l.date}</span>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
              />
            </label>
            <label>
              <span>{l.time}</span>
              <select value={preferredTime} onChange={(e) => setPreferredTime(e.target.value)}>
                <option value="Morning (10 AM - 1 PM)">Morning (10 AM - 1 PM)</option>
                <option value="Afternoon (1 PM - 4 PM)">Afternoon (1 PM - 4 PM)</option>
                <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
              </select>
            </label>
          </div>

          <label>
            <span>{l.location}</span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder={l.locationPlaceholder}
            />
          </label>

          <label>
            <span>{l.brand}</span>
            <input
              type="text"
              value={roBrand}
              onChange={(e) => setRoBrand(e.target.value)}
              placeholder={l.brandPlaceholder}
            />
          </label>

          <label>
            <span>{l.issue}</span>
            <textarea
              rows={3}
              value={issueDescription}
              onChange={(e) => setIssueDescription(e.target.value)}
              placeholder={l.issuePlaceholder}
            />
          </label>
        </div>

        <div className="kp-appt-notice" role="note">
          <Info size={16} aria-hidden="true" />
          <span>{notice}</span>
        </div>

        <a
          className="kp-btn-whatsapp kp-detail-cta"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          onClick={onClose}
        >
          <WhatsAppIcon className="kp-wa-svg" />
          <span>{l.submit}</span>
          <ArrowRight size={17} />
        </a>
      </div>
    </div>
  )
}
