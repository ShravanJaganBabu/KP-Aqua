import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  Droplet,
  ExternalLink,
  Factory,
  Home,
  Layers,
  Leaf,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react'
import heroBg from './assets/hero-bg.jpg'
import cardProductsImg from './assets/card-products.jpg'
import cardServicesImg from './assets/card-services.jpg'
import cardGreenImg from './assets/card-green.jpg'
import waterBannerImg from './assets/water-banner.jpg'
import { AppointmentWhatsAppModal } from './components/AppointmentWhatsAppModal'
import { ProductCatalogueSection } from './components/ProductCatalogueSection'
import { ServiceDirectorySection } from './components/ServiceDirectorySection'
import { useWebsiteContent } from './hooks/useWebsiteContent'
import { BrandDropletIcon, HeroLeafAccent, TechnicianIcon, WhatsAppIcon } from './icons'
import type { SupportedLang } from './types/api'
import {
  APPOINTMENT_CONFIRMATION_NOTICE,
  buildWhatsAppUrl,
  KP_AQUA_DISPLAY_PHONE,
  KP_AQUA_WHATSAPP_NUMBER,
} from './utils/whatsapp'

const LANG_STORAGE_KEY = 'kp_aqua_lang'

const LANG_OPTIONS: Array<{ code: SupportedLang; label: string }> = [
  { code: 'en', label: 'EN' },
  { code: 'ta', label: 'தமிழ்' },
  { code: 'hi', label: 'हिंदी' },
]

interface StaticCopyDict {
  nav: {
    home: string
    products: string
    services: string
    amc: string
    about: string
    contact: string
    whatsapp: string
  }
  eyebrow: string
  h1Line1: string
  h1Line2: string
  h1Green: string
  subtitleLine1: string
  subtitleLine2: string
  heroCta: string
  features: [string, string][]
  solutions: {
    short: string
    line1: string
    line2: string
    categorySlug: string
    enquiryType: 'product' | 'commercial_ro' | 'industrial_ro'
  }[]
  cards: {
    products: { title: string; desc: string; cta: string }
    services: { title: string; desc: string; cta: string }
    green: { title: string; desc: string; cta: string }
  }
  howTitle: string
  steps: [string, string][]
  bannerTitle: string
  bannerSub: string
  bannerCta: string
  appointmentNotice: string
  requestAppointment: string
  viewMap: string
}

const FALLBACK_COPY: Record<SupportedLang, StaticCopyDict> = {
  en: {
    nav: {
      home: 'Home',
      products: 'Products',
      services: 'Services',
      amc: 'AMC',
      about: 'About Us',
      contact: 'Contact',
      whatsapp: 'WhatsApp',
    },
    eyebrow: "CHENNAI'S TRUSTED RO EXPERTS",
    h1Line1: 'Pure Water',
    h1Line2: 'for a Healthier',
    h1Green: 'Greener Life',
    subtitleLine1: 'Advanced RO Purifiers | Expert Service |',
    subtitleLine2: 'Installation | Annual Maintenance (AMC)',
    heroCta: 'Message on WhatsApp',
    features: [
      ['Crystal Clear', 'Purification'],
      ['Eco-Friendly', 'Technology'],
      ['Multi-Stage', 'RO Filtration'],
      ['Safe & Healthy', 'Drinking Water'],
    ],
    solutions: [
      { short: 'Home RO', line1: 'Home RO', line2: 'Solutions', categorySlug: 'home-ro-purifiers', enquiryType: 'product' },
      { short: 'Office RO', line1: 'Office RO', line2: 'Solutions', categorySlug: 'tabletop-ro-purifiers', enquiryType: 'commercial_ro' },
      { short: 'Commercial RO', line1: 'Commercial RO', line2: 'Solutions', categorySlug: 'commercial-ro-systems', enquiryType: 'commercial_ro' },
      { short: 'Industrial RO', line1: 'Industrial RO', line2: 'Solutions', categorySlug: 'industrial-ro-systems', enquiryType: 'industrial_ro' },
    ],
    cards: {
      products: {
        title: 'Our RO Products',
        desc: 'Choose from a range of high performance RO purifiers.',
        cta: 'Explore Products',
      },
      services: {
        title: 'Our Services',
        desc: 'Professional service and end-to-end RO support',
        cta: 'View Services',
      },
      green: {
        title: 'Go Green with KP',
        desc: 'Pure water for you, a safer planet for tomorrow.',
        cta: 'Learn More',
      },
    },
    howTitle: 'How It Works ?',
    steps: [
      ['Enquire', 'on WhatsApp'],
      ['Schedule', 'Service'],
      ['Technician', 'Visit'],
      ['Enjoy', 'Pure Water'],
    ],
    bannerTitle: 'Book Your RO Service Today !',
    bannerSub: 'Quick, Reliable and Hassle-Free Support at Your Doorstep.',
    bannerCta: 'Message on WhatsApp',
    appointmentNotice: APPOINTMENT_CONFIRMATION_NOTICE,
    requestAppointment: 'Request Appointment',
    viewMap: 'Open in Google Maps',
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      products: 'தயாரிப்புகள்',
      services: 'சேவைகள்',
      amc: 'AMC',
      about: 'எங்களைப் பற்றி',
      contact: 'தொடர்பு',
      whatsapp: 'WhatsApp',
    },
    eyebrow: 'சென்னையின் நம்பகமான RO நிபுணர்கள்',
    h1Line1: 'தூய நீர்',
    h1Line2: 'ஆரோக்கியமான &',
    h1Green: 'பசுமையான வாழ்விற்கு',
    subtitleLine1: 'நவீன RO சுத்திகரிப்பான்கள் | நிபுணர் சேவை |',
    subtitleLine2: 'நிறுவல் | வருடாந்திர பராமரிப்பு (AMC)',
    heroCta: 'WhatsApp-ல் செய்தி அனுப்பவும்',
    features: [
      ['பளிங்கு போன்ற', 'சுத்திகரிப்பு'],
      ['சுற்றுச்சூழல் நட்பு', 'தொழில்நுட்பம்'],
      ['பல-நிலை', 'RO வடிகட்டல்'],
      ['பாதுகாப்பான', 'குடிநீர்'],
    ],
    solutions: [
      { short: 'வீட்டு RO', line1: 'வீட்டு RO', line2: 'தீர்வுகள்', categorySlug: 'home-ro-purifiers', enquiryType: 'product' },
      { short: 'அலுவலக RO', line1: 'அலுவலக RO', line2: 'தீர்வுகள்', categorySlug: 'tabletop-ro-purifiers', enquiryType: 'commercial_ro' },
      { short: 'வணிக RO', line1: 'வணிக RO', line2: 'தீர்வுகள்', categorySlug: 'commercial-ro-systems', enquiryType: 'commercial_ro' },
      { short: 'தொழிற்சாலை RO', line1: 'தொழிற்சாலை RO', line2: 'தீர்வுகள்', categorySlug: 'industrial-ro-systems', enquiryType: 'industrial_ro' },
    ],
    cards: {
      products: {
        title: 'எங்கள் RO தயாரிப்புகள்',
        desc: 'உயர் தர RO நீர் சுத்திகரிப்பான்களின் சிறந்த தொகுப்பு.',
        cta: 'தயாரிப்புகளைப் பார்க்க',
      },
      services: {
        title: 'எங்கள் சேவைகள்',
        desc: 'தொழில்முறை சேவை மற்றும் முழுமையான RO ஆதரவு',
        cta: 'சேவைகளைப் பார்க்க',
      },
      green: {
        title: 'KP உடன் பசுமைப் பயணம்',
        desc: 'உங்களுக்கு தூய நீர், நாளைக்கு பாதுகாப்பான பூமி.',
        cta: 'மேலும் அறிய',
      },
    },
    howTitle: 'எப்படி செயல்படுகிறது ?',
    steps: [
      ['விசாரிக்கவும்', 'WhatsApp-ல்'],
      ['நேரம் பதிவு', 'செய்யவும்'],
      ['தொழில்நுட்ப', 'வருகை'],
      ['தூய நீரை', 'அனுபவிக்கவும்'],
    ],
    bannerTitle: 'இன்றே RO சேவையை பதிவு செய்யுங்கள் !',
    bannerSub: 'உங்கள் வீட்டு வாசலிலேயே விரைவான, நம்பகமான சேவை.',
    bannerCta: 'WhatsApp-ல் செய்தி அனுப்பவும்',
    appointmentNotice: 'முன்பதிவு கோரிக்கைகள் KP Aqua System-இன் உறுதிப்படுத்தலுக்கு உட்பட்டவை.',
    requestAppointment: 'முன்பதிவு கோரிக்கை',
    viewMap: 'Google Maps-ல் பார்க்க',
  },
  hi: {
    nav: {
      home: 'होम',
      products: 'प्रोडक्ट्स',
      services: 'सेवाएं',
      amc: 'AMC',
      about: 'हमारे बारे में',
      contact: 'संपर्क',
      whatsapp: 'WhatsApp',
    },
    eyebrow: 'चेन्नई के विश्वसनीय RO विशेषज्ञ',
    h1Line1: 'शुद्ध जल',
    h1Line2: 'स्वस्थ और',
    h1Green: 'हरित जीवन के लिए',
    subtitleLine1: 'एडवांस्ड RO प्यूरीफायर | विशेषज्ञ सेवा |',
    subtitleLine2: 'इंस्टॉलेशन | वार्षिक रखरखाव (AMC)',
    heroCta: 'WhatsApp पर संदेश भेजें',
    features: [
      ['क्रिस्टल क्लियर', 'शुद्धिकरण'],
      ['इको-फ्रेंडली', 'टेक्नोलॉजी'],
      ['मल्टी-स्टेज', 'RO फिल्ट्रेशन'],
      ['सुरक्षित और स्वस्थ', 'पेयजल'],
    ],
    solutions: [
      { short: 'होम RO', line1: 'होम RO', line2: 'सॉल्यूशंस', categorySlug: 'home-ro-purifiers', enquiryType: 'product' },
      { short: 'ऑफिस RO', line1: 'ऑफिस RO', line2: 'सॉल्यूशंस', categorySlug: 'tabletop-ro-purifiers', enquiryType: 'commercial_ro' },
      { short: 'कमर्शियल RO', line1: 'कमर्शियल RO', line2: 'सॉल्यूशंस', categorySlug: 'commercial-ro-systems', enquiryType: 'commercial_ro' },
      { short: 'इंडस्ट्रियल RO', line1: 'इंडस्ट्रियल RO', line2: 'सॉल्यूशंस', categorySlug: 'industrial-ro-systems', enquiryType: 'industrial_ro' },
    ],
    cards: {
      products: {
        title: 'हमारे RO प्रोडक्ट्स',
        desc: 'उच्च प्रदर्शन वाले RO प्यूरीफायर की रेंज में से चुनें।',
        cta: 'प्रोडक्ट्स देखें',
      },
      services: {
        title: 'हमारी सेवाएं',
        desc: 'पेशेवर सेवा और संपूर्ण RO सपोर्ट',
        cta: 'सेवाएं देखें',
      },
      green: {
        title: 'KP के साथ गो ग्रीन',
        desc: 'आपके लिए शुद्ध जल, कल के लिए सुरक्षित धरती।',
        cta: 'और जानें',
      },
    },
    howTitle: 'यह कैसे काम करता है ?',
    steps: [
      ['WhatsApp पर', 'पूछताछ करें'],
      ['सेवा शेड्यूल', 'करें'],
      ['टेक्नीशियन', 'विजिट'],
      ['शुद्ध जल का', 'आनंद लें'],
    ],
    bannerTitle: 'आज ही अपनी RO सेवा बुक करें !',
    bannerSub: 'आपके घर पर तेज़, विश्वसनीय और परेशानी-मुक्त सेवा।',
    bannerCta: 'WhatsApp पर संदेश भेजें',
    appointmentNotice: 'अपॉइंटमेंट अनुरोध KP Aqua System द्वारा पुष्टि के अधीन हैं।',
    requestAppointment: 'अपॉइंटमेंट अनुरोध',
    viewMap: 'Google Maps में देखें',
  },
}

function getInitialLang(): SupportedLang {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY)
    if (saved === 'en' || saved === 'ta' || saved === 'hi') {
      return saved
    }
  } catch {
    // Ignore storage errors in private browsing
  }
  return 'en'
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [lang, setLang] = useState<SupportedLang>(getInitialLang)
  const [openDropdown, setOpenDropdown] = useState<'products' | 'services' | null>(null)
  const [selectedCategory, setSelectedCategory] = useState('')
  const [appointmentOpen, setAppointmentOpen] = useState(false)
  const [appointmentPreset, setAppointmentPreset] = useState<string | undefined>(undefined)
  const navRef = useRef<HTMLDivElement>(null)

  const content = useWebsiteContent(lang)
  const fallback = FALLBACK_COPY[lang]
  const home = content.home
  const contact = content.contact
  const footer = content.footer

  const whatsappNumber =
    contact?.whatsappNumber || home?.business?.whatsappNumber || KP_AQUA_WHATSAPP_NUMBER
  const displayPhone =
    contact?.displayPhone || home?.business?.displayPhone || KP_AQUA_DISPLAY_PHONE
  const businessAddress =
    contact?.address || footer?.address || '#48/28, Asharkana Street, Alandur, Chennai - 16'
  const googleMapsUrl =
    contact?.googleMapsUrl ||
    footer?.googleMapsUrl ||
    'https://www.google.com/maps/search/?api=1&query=48%2F28+Asharkana+Street+Alandur+Chennai+600016'
  const appointmentNotice =
    contact?.appointmentNotice || home?.business?.appointmentNotice || fallback.appointmentNotice

  useEffect(() => {
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang)
    } catch {
      // Ignore storage errors
    }
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const openAppointmentModal = (preset?: string) => {
    setAppointmentPreset(preset)
    setAppointmentOpen(true)
    setMenuOpen(false)
    setOpenDropdown(null)
  }

  const jumpToCategory = (categorySlug: string) => {
    setSelectedCategory(categorySlug)
    setOpenDropdown(null)
    setMenuOpen(false)
    const el = document.getElementById('catalogue')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const heroFeatures: [string, string][] =
    home?.heroFeatures && home.heroFeatures.length === 4
      ? home.heroFeatures.map((f) => [f.top, f.bottom])
      : fallback.features

  const howSteps: [string, string][] =
    home?.howItWorksSteps && home.howItWorksSteps.length === 4
      ? home.howItWorksSteps.map((s) => [s.top, s.bottom])
      : fallback.steps

  const featureIcons = [
    <Droplet key="drop" size={24} strokeWidth={1.9} className="feat-icon cyan" />,
    <Leaf key="leaf" size={24} strokeWidth={1.9} className="feat-icon lime" />,
    <Layers key="layers" size={24} strokeWidth={1.9} className="feat-icon ice" />,
    <ShieldCheck key="shield" size={24} strokeWidth={1.9} className="feat-icon lime" />,
  ]

  const solutionIcons = [
    <Home key="home" size={28} strokeWidth={1.75} />,
    <Building2 key="office" size={28} strokeWidth={1.75} />,
    <Factory key="commercial" size={28} strokeWidth={1.75} />,
    <Leaf key="industrial" size={28} strokeWidth={1.75} />,
  ]

  return (
    <div className="kp-page">
      {/* Top Navigation Bar */}
      <header className="kp-header" ref={navRef}>
        <div className="kp-container kp-header-inner">
          <a className="kp-brand" href="#home" aria-label="KP Aqua System Home">
            <BrandDropletIcon className="kp-brand-drop" />
            <span className="kp-brand-text">
              <strong>KP</strong>
              <small>AQUA SYSTEM</small>
            </span>
          </a>

          <nav className="kp-nav" aria-label="Primary Navigation">
            <a href="#home" className="kp-nav-link active">
              {fallback.nav.home}
            </a>

            <div className="kp-nav-dropdown">
              <button
                type="button"
                className="kp-nav-link"
                aria-expanded={openDropdown === 'products'}
                onClick={() => setOpenDropdown(openDropdown === 'products' ? null : 'products')}
              >
                {fallback.nav.products} <ChevronDown size={14} strokeWidth={2.2} />
              </button>
              <AnimatePresence>
                {openDropdown === 'products' && (
                  <motion.div
                    className="kp-dropdown-panel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                  >
                    {fallback.solutions.map((sol) => (
                      <button
                        key={sol.short}
                        type="button"
                        className="kp-dropdown-btn"
                        onClick={() => jumpToCategory(sol.categorySlug)}
                      >
                        {sol.line1} {sol.line2}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="kp-nav-dropdown">
              <button
                type="button"
                className="kp-nav-link"
                aria-expanded={openDropdown === 'services'}
                onClick={() => setOpenDropdown(openDropdown === 'services' ? null : 'services')}
              >
                {fallback.nav.services} <ChevronDown size={14} strokeWidth={2.2} />
              </button>
              <AnimatePresence>
                {openDropdown === 'services' && (
                  <motion.div
                    className="kp-dropdown-panel"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.16 }}
                  >
                    <a
                      href={buildWhatsAppUrl({ type: 'installation', phoneNumber: whatsappNumber })}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setOpenDropdown(null)}
                    >
                      RO Installation
                    </a>
                    <a
                      href={buildWhatsAppUrl({ type: 'service_repair', phoneNumber: whatsappNumber })}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setOpenDropdown(null)}
                    >
                      RO Service &amp; Repair
                    </a>
                    <a
                      href={buildWhatsAppUrl({ type: 'filter_replacement', phoneNumber: whatsappNumber })}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setOpenDropdown(null)}
                    >
                      Filter Replacement
                    </a>
                    <a
                      href={buildWhatsAppUrl({ type: 'amc', phoneNumber: whatsappNumber })}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => setOpenDropdown(null)}
                    >
                      Annual Maintenance (AMC)
                    </a>
                    <button
                      type="button"
                      className="kp-dropdown-btn"
                      onClick={() => openAppointmentModal()}
                    >
                      {fallback.requestAppointment}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a href="#services-list" className="kp-nav-link">
              {fallback.nav.amc}
            </a>
            <a href="#about" className="kp-nav-link">
              {fallback.nav.about}
            </a>
            <a href="#contact" className="kp-nav-link">
              {fallback.nav.contact}
            </a>
          </nav>

          <div className="kp-header-right">
            <div className="kp-lang-pill" role="group" aria-label="Select Language">
              {LANG_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  className={lang === opt.code ? 'active' : ''}
                  onClick={() => setLang(opt.code)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <a
              className="kp-wa-mini"
              href={buildWhatsAppUrl({ type: 'general', phoneNumber: whatsappNumber })}
              target="_blank"
              rel="noreferrer"
            >
              <WhatsAppIcon className="kp-wa-svg" />
              <span>{fallback.nav.whatsapp}</span>
            </a>

            <button
              type="button"
              className="kp-hamburger"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="kp-mobile-drawer"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <a href="#home" onClick={() => setMenuOpen(false)}>{fallback.nav.home}</a>
              <a href="#catalogue" onClick={() => setMenuOpen(false)}>{fallback.nav.products}</a>
              <a href="#services-list" onClick={() => setMenuOpen(false)}>{fallback.nav.services}</a>
              <a
                href={buildWhatsAppUrl({ type: 'amc', phoneNumber: whatsappNumber })}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                {fallback.nav.amc}
              </a>
              <a href="#about" onClick={() => setMenuOpen(false)}>{fallback.nav.about}</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>{fallback.nav.contact}</a>

              <div className="kp-mobile-lang" role="group" aria-label="Mobile language selector">
                {LANG_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    className={lang === opt.code ? 'active' : ''}
                    onClick={() => setLang(opt.code)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="kp-outline-btn kp-mobile-appt"
                onClick={() => openAppointmentModal()}
              >
                <CalendarCheck2 size={17} />
                <span>{fallback.requestAppointment}</span>
              </button>

              <a
                className="kp-btn-whatsapp kp-mobile-wa"
                href={buildWhatsAppUrl({ type: 'general', phoneNumber: whatsappNumber })}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                <WhatsAppIcon className="kp-wa-svg" />
                <span>{home?.heroCta || fallback.heroCta}</span>
                <ArrowRight size={17} />
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main>
        {/* Approved Hero + Solutions + Showcase Unified Aqua Stage */}
        <div className="kp-aqua-backdrop">
          {/* Hero Section */}
          <section className="kp-hero" id="home">
            <img
              src={heroBg}
              alt=""
              aria-hidden="true"
              className="kp-hero-bg-img"
              fetchPriority="high"
            />
            <div className="kp-hero-scrim" aria-hidden="true" />

            <div className="kp-container kp-hero-grid">
              {/* Left Copy */}
              <motion.div
                className="kp-hero-copy"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <p className="kp-eyebrow">{home?.eyebrow || fallback.eyebrow}</p>
                <h1 className="kp-hero-title">
                  <span>{home?.h1Line1 || fallback.h1Line1}</span>
                  <span>{home?.h1Line2 || fallback.h1Line2}</span>
                  <span className="kp-title-green-row">
                    <span className="kp-amp">&amp; </span>
                    <em className="kp-green-text">{home?.h1Green || fallback.h1Green}</em>
                    <HeroLeafAccent className="kp-title-leaf" />
                  </span>
                </h1>
                <p className="kp-hero-subtitle">
                  <span>{home?.subtitleLine1 || fallback.subtitleLine1}</span>
                  <span>{home?.subtitleLine2 || fallback.subtitleLine2}</span>
                </p>

                <div className="kp-hero-cta-wrap">
                  <a
                    className="kp-btn-whatsapp"
                    href={buildWhatsAppUrl({ type: 'general', phoneNumber: whatsappNumber })}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon className="kp-wa-svg" />
                    <span>{home?.heroCta || fallback.heroCta}</span>
                    <ArrowRight size={18} strokeWidth={2.4} />
                  </a>
                </div>
              </motion.div>

              {/* Center Spacer framing the KP Aqua RO Purifier in heroBg */}
              <div className="kp-hero-center-frame">
                <img
                  src={heroBg}
                  alt="KP Aqua System RO Water Purifier pouring crystal clear water"
                  className="kp-hero-mobile-scene"
                />
              </div>

              {/* Right 4 Feature Callouts (Desktop) */}
              <motion.ul
                className="kp-hero-features"
                aria-label="Key purification features"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, delay: 0.1 }}
              >
                {heroFeatures.map(([top, bottom], idx) => (
                  <li key={`${top}-${idx}`} className="kp-hero-feature-item">
                    <span className="kp-feat-icon-wrap">{featureIcons[idx]}</span>
                    <span className="kp-feat-text">
                      <strong>{top}</strong>
                      <span>{bottom}</span>
                    </span>
                  </li>
                ))}
              </motion.ul>
            </div>

            {/* Solutions Bar (Desktop glass pill / Mobile 2x2 glass grid) */}
            <div className="kp-container kp-solutions-wrap">
              <div className="kp-solutions-bar" role="list" aria-label="Water purification solutions">
                {fallback.solutions.map((sol, idx) => (
                  <button
                    key={sol.short}
                    type="button"
                    role="listitem"
                    className="kp-solution-item"
                    onClick={() => jumpToCategory(sol.categorySlug)}
                  >
                    <span className="kp-sol-icon">{solutionIcons[idx]}</span>
                    <span className="kp-sol-label-desktop">
                      <strong>{sol.line1}</strong>
                      <span>{sol.line2}</span>
                    </span>
                    <span className="kp-sol-label-mobile">{sol.short}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Approved 3-Card Showcase Grid */}
          <section className="kp-showcase-section" id="products" aria-label="Products, Services and Eco Mission">
            <div className="kp-container kp-cards-grid">
              {/* Card 1: Our RO Products */}
              <article className="kp-feature-card">
                <img
                  src={cardProductsImg}
                  alt="KP Aqua System range of high performance RO water purifiers"
                  className="kp-card-bg"
                  loading="lazy"
                  decoding="async"
                />
                <div className="kp-card-overlay" aria-hidden="true" />
                <div className="kp-card-content">
                  <h2>{home?.showcaseCards.products.title || fallback.cards.products.title}</h2>
                  <p>{home?.showcaseCards.products.description || fallback.cards.products.desc}</p>
                  <button
                    type="button"
                    className="kp-card-btn"
                    onClick={() => jumpToCategory('')}
                  >
                    <span>{home?.showcaseCards.products.ctaLabel || fallback.cards.products.cta}</span>
                    <ArrowRight size={15} strokeWidth={2.3} />
                  </button>
                </div>
              </article>

              {/* Card 2: Our Services */}
              <article className="kp-feature-card" id="services">
                <img
                  src={cardServicesImg}
                  alt="KP Aqua System technician servicing a wall-mounted RO water purifier"
                  className="kp-card-bg kp-card-bg-service"
                  loading="lazy"
                  decoding="async"
                />
                <div className="kp-card-overlay kp-card-overlay-service" aria-hidden="true" />
                <div className="kp-card-content">
                  <h2>{home?.showcaseCards.services.title || fallback.cards.services.title}</h2>
                  <p>{home?.showcaseCards.services.description || fallback.cards.services.desc}</p>
                  <a className="kp-card-btn" href="#services-list">
                    <span>{home?.showcaseCards.services.ctaLabel || fallback.cards.services.cta}</span>
                    <ArrowRight size={15} strokeWidth={2.3} />
                  </a>
                </div>
              </article>

              {/* Card 3: Go Green with KP */}
              <article className="kp-feature-card" id="about">
                <img
                  src={cardGreenImg}
                  alt="Crystal clear water droplet enclosing a fresh green sapling on moss"
                  className="kp-card-bg"
                  loading="lazy"
                  decoding="async"
                />
                <div className="kp-card-overlay" aria-hidden="true" />
                <div className="kp-card-content">
                  <h2>{home?.showcaseCards.green.title || fallback.cards.green.title}</h2>
                  <p>{home?.showcaseCards.green.description || fallback.cards.green.desc}</p>
                  <a
                    className="kp-card-btn"
                    href={buildWhatsAppUrl({ type: 'general', phoneNumber: whatsappNumber })}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{home?.showcaseCards.green.ctaLabel || fallback.cards.green.cta}</span>
                    <ArrowRight size={15} strokeWidth={2.3} />
                  </a>
                </div>
              </article>
            </div>
          </section>
        </div>

        {/* Approved How It Works ? Band */}
        <section className="kp-how-section" id="how-it-works">
          <div className="kp-container kp-how-inner">
            <h2 className="kp-how-title">{home?.howItWorksTitle || fallback.howTitle}</h2>

            <ol className="kp-steps-row">
              <li className="kp-step-item">
                <a
                  href={buildWhatsAppUrl({ type: 'general', phoneNumber: whatsappNumber })}
                  target="_blank"
                  rel="noreferrer"
                  className="kp-step-trigger"
                >
                  <span className="kp-step-icon kp-step-icon-wa">
                    <WhatsAppIcon className="kp-step-svg" />
                  </span>
                  <span className="kp-step-text">
                    <strong>{howSteps[0][0]}</strong>
                    <span>{howSteps[0][1]}</span>
                  </span>
                </a>
              </li>

              <li className="kp-step-arrow" aria-hidden="true">
                <ArrowRight size={24} strokeWidth={2} />
              </li>

              <li className="kp-step-item">
                <button
                  type="button"
                  className="kp-step-trigger"
                  onClick={() => openAppointmentModal()}
                >
                  <span className="kp-step-icon">
                    <CalendarCheck2 size={32} strokeWidth={1.9} />
                  </span>
                  <span className="kp-step-text">
                    <strong>{howSteps[1][0]}</strong>
                    <span>{howSteps[1][1]}</span>
                  </span>
                </button>
              </li>

              <li className="kp-step-arrow" aria-hidden="true">
                <ArrowRight size={24} strokeWidth={2} />
              </li>

              <li className="kp-step-item">
                <span className="kp-step-icon">
                  <TechnicianIcon className="kp-step-svg-lg" />
                </span>
                <span className="kp-step-text">
                  <strong>{howSteps[2][0]}</strong>
                  <span>{howSteps[2][1]}</span>
                </span>
              </li>

              <li className="kp-step-arrow" aria-hidden="true">
                <ArrowRight size={24} strokeWidth={2} />
              </li>

              <li className="kp-step-item">
                <span className="kp-step-icon">
                  <CheckCircle2 size={32} strokeWidth={1.9} />
                </span>
                <span className="kp-step-text">
                  <strong>{howSteps[3][0]}</strong>
                  <span>{howSteps[3][1]}</span>
                </span>
              </li>
            </ol>
          </div>
        </section>

        {/* Dynamic API-Backed Product Catalogue & Detail View */}
        <ProductCatalogueSection
          lang={lang}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          whatsappNumber={whatsappNumber}
        />

        {/* Dynamic API-Backed Services Directory (All 8 KP Aqua Services) */}
        <ServiceDirectorySection
          lang={lang}
          whatsappNumber={whatsappNumber}
          onOpenAppointment={openAppointmentModal}
        />

        {/* Approved Bottom CTA Water Splash Banner */}
        <section className="kp-cta-banner" id="contact">
          <img
            src={waterBannerImg}
            alt=""
            aria-hidden="true"
            className="kp-cta-banner-bg"
            loading="lazy"
            decoding="async"
          />
          <div className="kp-cta-banner-scrim" aria-hidden="true" />

          <div className="kp-container kp-cta-banner-inner">
            <div className="kp-cta-copy">
              <h2>{home?.bannerTitle || fallback.bannerTitle}</h2>
              <p>{home?.bannerSubtitle || fallback.bannerSub}</p>
              <p className="kp-cta-notice">{appointmentNotice}</p>
            </div>

            <div className="kp-cta-actions">
              <a
                className="kp-btn-whatsapp kp-btn-whatsapp-lg"
                href={buildWhatsAppUrl({ type: 'service_repair', phoneNumber: whatsappNumber })}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="kp-wa-svg" />
                <span>{home?.bannerCta || fallback.bannerCta}</span>
                <ArrowRight size={18} strokeWidth={2.4} />
              </a>
              <button
                type="button"
                className="kp-outline-btn kp-banner-appt-btn"
                onClick={() => openAppointmentModal()}
              >
                <CalendarCheck2 size={18} />
                <span>{fallback.requestAppointment}</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Compact Footer Info Strip */}
      <footer className="kp-footer">
        <div className="kp-container kp-footer-inner">
          <div className="kp-footer-meta">
            <span>
              <MapPin size={14} /> {businessAddress}
            </span>
            <a href={googleMapsUrl} target="_blank" rel="noreferrer">
              <ExternalLink size={14} /> {fallback.viewMap}
            </a>
            <a
              href={buildWhatsAppUrl({ type: 'general', phoneNumber: whatsappNumber })}
              target="_blank"
              rel="noreferrer"
            >
              <Phone size={14} /> WhatsApp: {displayPhone}
            </a>
          </div>
          <small>
            © {new Date().getFullYear()} {footer?.copyrightHolder || 'KP Aqua System'}.{' '}
            {footer?.rightsText || 'All rights reserved.'}
          </small>
        </div>
      </footer>

      {/* WhatsApp Appointment Request Composer Modal */}
      <AppointmentWhatsAppModal
        open={appointmentOpen}
        lang={lang}
        presetIssue={appointmentPreset}
        whatsappNumber={whatsappNumber}
        noticeText={appointmentNotice}
        onClose={() => setAppointmentOpen(false)}
      />
    </div>
  )
}
