import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  Search,
  Sparkles,
  X,
} from 'lucide-react'
import { useCategories, useProductDetail, useProducts } from '../hooks/useProducts'
import { WhatsAppIcon } from '../icons'
import type { SupportedLang } from '../types/api'
import type { ProductSummary } from '../types/product'
import { buildWhatsAppUrl } from '../utils/whatsapp'

const FALLBACK_IMG = '/assets/product-fallback.svg'

interface Props {
  lang: SupportedLang
  selectedCategory: string
  onSelectCategory: (slug: string) => void
  whatsappNumber?: string
}

const UI_TEXT: Record<
  SupportedLang,
  {
    kicker: string
    heading: string
    sub: string
    allCategories: string
    searchPlaceholder: string
    sortOrder: string
    sortFeatured: string
    sortNameAsc: string
    featuredBadge: string
    sampleBadge: string
    viewDetails: string
    enquireWa: string
    quoteNote: string
    emptyCatalogTitle: string
    emptyCatalogDesc: string
    emptySearchTitle: string
    emptySearchDesc: string
    clearFilters: string
    dbUnavailableTitle: string
    dbUnavailableDesc: string
    networkErrorTitle: string
    retry: string
    specsHeading: string
    featuresHeading: string
    close: string
    prev: string
    next: string
  }
> = {
  en: {
    kicker: 'RO PRODUCT CATALOGUE',
    heading: 'Explore Our Water Purifiers',
    sub: 'Quotation-based pricing tailored to your Chennai water TDS. Tap any model for details or direct WhatsApp enquiry.',
    allCategories: 'All Solutions',
    searchPlaceholder: 'Search RO models or category...',
    sortOrder: 'Recommended',
    sortFeatured: 'Featured first',
    sortNameAsc: 'Name (A-Z)',
    featuredBadge: 'Featured',
    sampleBadge: 'Sample Listing',
    viewDetails: 'View Details',
    enquireWa: 'Enquire on WhatsApp',
    quoteNote: 'Quotation provided directly on WhatsApp',
    emptyCatalogTitle: 'Products are being updated',
    emptyCatalogDesc: 'Products are being updated. Contact us for available RO systems.',
    emptySearchTitle: 'No matching RO systems found',
    emptySearchDesc: 'Try another search term or message us directly on WhatsApp for available RO systems.',
    clearFilters: 'Reset filters',
    dbUnavailableTitle: 'Product Catalogue Unavailable',
    dbUnavailableDesc: 'Our product catalogue is temporarily unavailable. Please contact us on WhatsApp.',
    networkErrorTitle: 'Unable to Connect to Catalogue',
    retry: 'Try again',
    specsHeading: 'Available Specifications',
    featuresHeading: 'Key Highlights',
    close: 'Close details',
    prev: 'Previous',
    next: 'Next',
  },
  ta: {
    kicker: 'RO தயாரிப்பு தொகுப்பு',
    heading: 'எங்கள் RO சுத்திகரிப்பான்களைப் பார்க்கவும்',
    sub: 'உங்கள் சென்னை நீர் TDS-க்கு ஏற்ப நேரடி விலை விபரம். விவரங்கள் அல்லது WhatsApp விசாரணைக்கு தட்டவும்.',
    allCategories: 'அனைத்து தீர்வுகள்',
    searchPlaceholder: 'RO மாடல்களைத் தேடுங்கள்...',
    sortOrder: 'பரிந்துரைக்கப்பட்டது',
    sortFeatured: 'சிறப்பு முதலில்',
    sortNameAsc: 'பெயர் (A-Z)',
    featuredBadge: 'சிறப்பு',
    sampleBadge: 'மாதிரி பட்டியல்',
    viewDetails: 'விவரங்களைப் பார்க்க',
    enquireWa: 'WhatsApp-ல் விசாரிக்கவும்',
    quoteNote: 'விலை விபரம் WhatsApp-ல் நேரடியாக வழங்கப்படும்',
    emptyCatalogTitle: 'தயாரிப்புகள் புதுப்பிக்கப்படுகின்றன',
    emptyCatalogDesc: 'தயாரிப்புகள் புதுப்பிக்கப்படுகின்றன. கிடைக்கும் RO அமைப்புகளுக்கு எங்களைத் தொடர்பு கொள்ளவும்.',
    emptySearchTitle: 'பொருத்தமான RO மாடல்கள் இல்லை',
    emptySearchDesc: 'வேறு தேடலை முயற்சிக்கவும் அல்லது WhatsApp-ல் எங்களை தொடர்பு கொள்ளவும்.',
    clearFilters: 'வடிகட்டிகளை மீட்டமை',
    dbUnavailableTitle: 'தயாரிப்பு பட்டியல் தற்காலிகமாக கிடைக்கவில்லை',
    dbUnavailableDesc: 'எங்கள் தயாரிப்பு பட்டியல் தற்காலிகமாக கிடைக்கவில்லை. தயவுசெய்து WhatsApp-ல் எங்களைத் தொடர்பு கொள்ளவும்.',
    networkErrorTitle: 'இணைப்பு பிழை',
    retry: 'மீண்டும் முயற்சிக்கவும்',
    specsHeading: 'கிடைக்கும் விவரக்குறிப்புகள்',
    featuresHeading: 'முக்கிய அம்சங்கள்',
    close: 'மூடு',
    prev: 'முந்தைய',
    next: 'அடுத்த',
  },
  hi: {
    kicker: 'RO प्रोडक्ट कैटलॉग',
    heading: 'हमारे वाटर प्यूरीफायर देखें',
    sub: 'आपके चेन्नई के पानी के TDS के अनुसार सीधा कोटेशन। विवरण या WhatsApp पूछताछ के लिए किसी भी मॉडल पर टैप करें।',
    allCategories: 'सभी समाधान',
    searchPlaceholder: 'RO मॉडल या श्रेणी खोजें...',
    sortOrder: 'अनुशंसित',
    sortFeatured: 'फ़ीचर्ड पहले',
    sortNameAsc: 'नाम (A-Z)',
    featuredBadge: 'फ़ीचर्ड',
    sampleBadge: 'सैंपल लिस्टिंग',
    viewDetails: 'विवरण देखें',
    enquireWa: 'WhatsApp पर पूछताछ करें',
    quoteNote: 'कोटेशन सीधे WhatsApp पर उपलब्ध है',
    emptyCatalogTitle: 'प्रोडक्ट्स अपडेट किए जा रहे हैं',
    emptyCatalogDesc: 'प्रोडक्ट्स अपडेट किए जा रहे हैं। उपलब्ध RO सिस्टम के लिए हमसे संपर्क करें।',
    emptySearchTitle: 'कोई मिलते-जुलते RO सिस्टम नहीं मिले',
    emptySearchDesc: 'दूसरा शब्द खोजें या उपलब्ध RO सिस्टम के लिए सीधे WhatsApp पर संदेश भेजें।',
    clearFilters: 'फ़िल्टर रीसेट करें',
    dbUnavailableTitle: 'प्रोडक्ट कैटलॉग अस्थायी रूप से अनुपलब्ध है',
    dbUnavailableDesc: 'हमारा प्रोडक्ट कैटलॉग अस्थायी रूप से अनुपलब्ध है। कृपया WhatsApp पर हमसे संपर्क करें।',
    networkErrorTitle: 'कनेक्शन त्रुटि',
    retry: 'पुनः प्रयास करें',
    specsHeading: 'उपलब्ध विवरण',
    featuresHeading: 'मुख्य विशेषताएँ',
    close: 'बंद करें',
    prev: 'पिछला',
    next: 'अगला',
  },
}

export function ProductCatalogueSection({
  lang,
  selectedCategory,
  onSelectCategory,
  whatsappNumber,
}: Props) {
  const [searchInput, setSearchInput] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [sort, setSort] = useState<'order' | 'featured' | 'name_asc'>('order')
  const [page, setPage] = useState(1)
  const [activeSlug, setActiveSlug] = useState<string | null>(null)
  const [activeImageIdx, setActiveImageIdx] = useState(0)

  const ui = UI_TEXT[lang]

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim())
      setPage(1)
    }, 300)
    return () => window.clearTimeout(timer)
  }, [searchInput])

  useEffect(() => {
    setPage(1)
  }, [selectedCategory, sort, lang])

  // Sync product detail modal with URL hash (#product/<slug>) without page reload
  useEffect(() => {
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#product\/([a-z0-9-]+)$/i)
      if (match) {
        setActiveSlug(match[1].toLowerCase())
      }
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  useEffect(() => {
    setActiveImageIdx(0)
  }, [activeSlug])

  const openDetail = (slug: string) => {
    setActiveSlug(slug)
    window.history.replaceState(null, '', `#product/${slug}`)
  }

  const closeDetail = () => {
    setActiveSlug(null)
    if (window.location.hash.startsWith('#product/')) {
      window.history.replaceState(null, '', '#catalogue')
    }
  }

  const { categories } = useCategories(lang)
  const { products, pagination, loading, error, errorCode, retry } = useProducts({
    search: debouncedSearch || undefined,
    category: selectedCategory || undefined,
    page,
    limit: 6,
    sort,
    lang,
  })
  const detailState = useProductDetail(activeSlug, lang)
  const isDbUnavailable = errorCode === 'DATABASE_UNAVAILABLE'
  const isFilteredSearch = Boolean(debouncedSearch || selectedCategory)

  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.currentTarget
    if (!target.dataset.fallbackApplied) {
      target.dataset.fallbackApplied = '1'
      target.src = FALLBACK_IMG
      target.removeAttribute('srcset')
    }
  }

  return (
    <section className="kp-dynamic-section kp-catalogue-section" id="catalogue" aria-label="Product Catalogue">
      <div className="kp-container">
        <div className="kp-section-head">
          <div>
            <p className="kp-section-kicker">{ui.kicker}</p>
            <h2 className="kp-section-title">{ui.heading}</h2>
            <p className="kp-section-sub">{ui.sub}</p>
          </div>
        </div>

        {/* Category Filter Pills (Mobile scrollable, 44px touch targets) */}
        <div className="kp-filter-bar" role="tablist" aria-label="Filter by product category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === ''}
            className={`kp-filter-pill ${selectedCategory === '' ? 'active' : ''}`}
            onClick={() => onSelectCategory('')}
          >
            {ui.allCategories}
          </button>
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.slug}
              className={`kp-filter-pill ${selectedCategory === cat.slug ? 'active' : ''}`}
              onClick={() => onSelectCategory(cat.slug)}
            >
              <span>{cat.name}</span>
              {cat.productCount > 0 && <small>({cat.productCount})</small>}
            </button>
          ))}
        </div>

        {/* Search & Sort Controls */}
        <div className="kp-catalogue-controls">
          <label className="kp-search-box">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={ui.searchPlaceholder}
              aria-label={ui.searchPlaceholder}
            />
            {searchInput && (
              <button
                type="button"
                className="kp-search-clear"
                aria-label="Clear search"
                onClick={() => setSearchInput('')}
              >
                <X size={16} />
              </button>
            )}
          </label>

          <select
            className="kp-sort-select"
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value as 'order' | 'featured' | 'name_asc')}
          >
            <option value="order">{ui.sortOrder}</option>
            <option value="featured">{ui.sortFeatured}</option>
            <option value="name_asc">{ui.sortNameAsc}</option>
          </select>
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="kp-product-grid" aria-busy="true" aria-label="Loading products">
            {[1, 2, 3].map((n) => (
              <div key={n} className="kp-product-card kp-skeleton-card">
                <div className="kp-skeleton-media" />
                <div className="kp-skeleton-line wide" />
                <div className="kp-skeleton-line" />
                <div className="kp-skeleton-line short" />
              </div>
            ))}
          </div>
        )}

        {/* State 1: Database Unavailable (503 DATABASE_UNAVAILABLE) vs State 4: API/Network Error */}
        {!loading && error && (
          <div className="kp-state-box" role="alert" data-error-code={errorCode || 'ERROR'}>
            <h3>{isDbUnavailable ? ui.dbUnavailableTitle : ui.networkErrorTitle}</h3>
            <p>{isDbUnavailable ? ui.dbUnavailableDesc : error}</p>
            <div className="kp-state-actions">
              <button type="button" className="kp-outline-btn" onClick={retry}>
                <RefreshCw size={16} />
                <span>{ui.retry}</span>
              </button>
              <a
                className="kp-btn-whatsapp kp-btn-sm"
                href={buildWhatsAppUrl({ type: 'product', phoneNumber: whatsappNumber })}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="kp-wa-svg" />
                <span>{ui.enquireWa}</span>
              </a>
            </div>
          </div>
        )}

        {/* State 2: Empty Catalogue (never displayed as a database failure) */}
        {!loading && !error && products.length === 0 && (
          <div className="kp-state-box" data-state="empty-catalogue">
            <h3>{isFilteredSearch ? ui.emptySearchTitle : ui.emptyCatalogTitle}</h3>
            <p>{isFilteredSearch ? ui.emptySearchDesc : ui.emptyCatalogDesc}</p>
            <div className="kp-state-actions">
              {isFilteredSearch && (
                <button
                  type="button"
                  className="kp-outline-btn"
                  onClick={() => {
                    onSelectCategory('')
                    setSearchInput('')
                  }}
                >
                  {ui.clearFilters}
                </button>
              )}
              <a
                className="kp-btn-whatsapp kp-btn-sm"
                href={buildWhatsAppUrl({ type: 'product', phoneNumber: whatsappNumber })}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon className="kp-wa-svg" />
                <span>{ui.enquireWa}</span>
              </a>
            </div>
          </div>
        )}

        {/* Product Grid */}
        {!loading && !error && products.length > 0 && (
          <>
            <div className="kp-product-grid">
              {products.map((item: ProductSummary) => {
                const primaryImg = item.images?.[0]
                const src = primaryImg?.variants?.mobile || primaryImg?.url || FALLBACK_IMG
                const srcSet =
                  primaryImg?.variants && primaryImg.variants.mobile !== primaryImg.variants.desktop
                    ? `${primaryImg.variants.thumbnail} 320w, ${primaryImg.variants.mobile} 640w, ${primaryImg.variants.desktop} 1200w`
                    : undefined

                return (
                  <article key={item.slug} className="kp-product-card">
                    <div className="kp-product-media" onClick={() => openDetail(item.slug)}>
                      <img
                        src={src}
                        srcSet={srcSet}
                        sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        alt={primaryImg?.alt || item.name}
                        loading="lazy"
                        decoding="async"
                        onError={handleImgError}
                      />
                      {item.isFeatured && (
                        <span className="kp-product-badge">
                          <Sparkles size={12} /> {ui.featuredBadge}
                        </span>
                      )}
                      {item.isSampleData && (
                        <span className="kp-sample-badge">{ui.sampleBadge}</span>
                      )}
                    </div>

                    <div className="kp-product-body">
                      <span className="kp-product-cat">{item.category}</span>
                      <h3>{item.name}</h3>
                      <p>{item.shortDescription}</p>

                      {(item.mountingType || item.storageCapacity || item.purificationConfiguration) && (
                        <ul className="kp-spec-chips">
                          {item.mountingType && <li>{item.mountingType}</li>}
                          {item.storageCapacity && <li>{item.storageCapacity}</li>}
                          {item.purificationConfiguration && <li>{item.purificationConfiguration}</li>}
                        </ul>
                      )}

                      <div className="kp-product-actions">
                        <button
                          type="button"
                          className="kp-outline-btn kp-btn-block-sm"
                          onClick={() => openDetail(item.slug)}
                        >
                          <span>{ui.viewDetails}</span>
                          <ArrowRight size={15} />
                        </button>
                        <a
                          className="kp-wa-card-btn"
                          href={buildWhatsAppUrl({
                            type: 'product',
                            productName: item.name,
                            modelNumber: item.modelNumber,
                            phoneNumber: whatsappNumber,
                          })}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <WhatsAppIcon className="kp-wa-svg" />
                          <span>{ui.enquireWa}</span>
                        </a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
              <nav className="kp-pagination" aria-label="Product pages">
                <button
                  type="button"
                  className="kp-outline-btn"
                  disabled={pagination.page <= 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft size={16} />
                  <span>{ui.prev}</span>
                </button>
                <span className="kp-page-indicator">
                  {pagination.page} / {pagination.totalPages}
                </span>
                <button
                  type="button"
                  className="kp-outline-btn"
                  disabled={pagination.page >= pagination.totalPages}
                  onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                >
                  <span>{ui.next}</span>
                  <ChevronRight size={16} />
                </button>
              </nav>
            )}
          </>
        )}
      </div>

      {/* Product Detail Modal */}
      {activeSlug && (
        <div
          className="kp-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Product Details"
          onClick={closeDetail}
        >
          <div className="kp-modal-panel kp-product-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="kp-modal-close"
              aria-label={ui.close}
              onClick={closeDetail}
            >
              <X size={22} />
            </button>

            {detailState.loading && (
              <div className="kp-modal-loading">
                <div className="kp-skeleton-media" />
                <div className="kp-skeleton-line wide" />
                <div className="kp-skeleton-line" />
              </div>
            )}

            {!detailState.loading && detailState.error && (
              <div className="kp-state-box">
                <h3>{ui.dbUnavailableTitle}</h3>
                <p>{detailState.error}</p>
              </div>
            )}

            {!detailState.loading && detailState.product && (
              <div className="kp-detail-layout">
                <div className="kp-detail-gallery">
                  <div className="kp-detail-main-img">
                    <img
                      src={
                        detailState.product.images[activeImageIdx]?.variants?.desktop ||
                        detailState.product.images[activeImageIdx]?.url ||
                        FALLBACK_IMG
                      }
                      alt={
                        detailState.product.images[activeImageIdx]?.alt ||
                        detailState.product.name
                      }
                      onError={handleImgError}
                    />
                  </div>
                  {detailState.product.images.length > 1 && (
                    <div className="kp-detail-thumbs">
                      {detailState.product.images.map((img, idx) => (
                        <button
                          key={`${img.url}-${idx}`}
                          type="button"
                          className={`kp-thumb-btn ${idx === activeImageIdx ? 'active' : ''}`}
                          onClick={() => setActiveImageIdx(idx)}
                        >
                          <img
                            src={img.variants?.thumbnail || img.url}
                            alt={img.alt}
                            loading="lazy"
                            onError={handleImgError}
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="kp-detail-info">
                  <span className="kp-product-cat">{detailState.product.category}</span>
                  <h3>{detailState.product.name}</h3>
                  {detailState.product.modelNumber && (
                    <p className="kp-detail-model">Model: {detailState.product.modelNumber}</p>
                  )}
                  <p className="kp-detail-desc">{detailState.product.description}</p>

                  {(detailState.product.purificationConfiguration ||
                    detailState.product.storageCapacity ||
                    detailState.product.mountingType ||
                    detailState.product.availableColours.length > 0) && (
                    <div className="kp-detail-block">
                      <h4>{ui.specsHeading}</h4>
                      <dl className="kp-spec-list">
                        {detailState.product.purificationConfiguration && (
                          <div>
                            <dt>Purification</dt>
                            <dd>{detailState.product.purificationConfiguration}</dd>
                          </div>
                        )}
                        {detailState.product.storageCapacity && (
                          <div>
                            <dt>Storage Capacity</dt>
                            <dd>{detailState.product.storageCapacity}</dd>
                          </div>
                        )}
                        {detailState.product.mountingType && (
                          <div>
                            <dt>Mounting</dt>
                            <dd>{detailState.product.mountingType}</dd>
                          </div>
                        )}
                        {detailState.product.availableColours.length > 0 && (
                          <div>
                            <dt>Available Colours</dt>
                            <dd>{detailState.product.availableColours.join(', ')}</dd>
                          </div>
                        )}
                      </dl>
                    </div>
                  )}

                  {detailState.product.features.length > 0 && (
                    <div className="kp-detail-block">
                      <h4>{ui.featuresHeading}</h4>
                      <ul className="kp-detail-features">
                        {detailState.product.features.map((feat) => (
                          <li key={feat}>{feat}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <p className="kp-quote-note">{ui.quoteNote}</p>

                  <a
                    className="kp-btn-whatsapp kp-detail-cta"
                    href={buildWhatsAppUrl({
                      type: 'product',
                      productName: detailState.product.name,
                      modelNumber: detailState.product.modelNumber,
                      phoneNumber: whatsappNumber,
                    })}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon className="kp-wa-svg" />
                    <span>{ui.enquireWa}</span>
                    <ArrowRight size={17} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
