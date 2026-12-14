/**
 * Verified KP Aqua System initial dataset.
 * Rules followed strictly:
 * - No invented prices (quotation-based business).
 * - No invented warranties, certifications, or fake customer reviews.
 * - Optional product specifications remain omitted when unverified.
 * - Complete English (en), Tamil (ta), and Hindi (hi) translations.
 */

export const SEED_CATEGORIES = [
  {
    name: {
      en: 'Home RO Purifiers',
      ta: 'வீட்டு RO சுத்திகரிப்பான்கள்',
      hi: 'होम RO प्यूरीफायर',
    },
    slug: 'home-ro-purifiers',
    description: {
      en: 'Drinking water purification solutions tailored for everyday household use across Chennai.',
      ta: 'சென்னை வீடுகளின் அன்றாட குடிநீர் தேவைகளுக்கான RO சுத்திகரிப்பு தீர்வுகள்.',
      hi: 'चेन्नई के घरों के रोज़ाना पेयजल के लिए उपयुक्त RO शुद्धिकरण समाधान।',
    },
    image: '/images/products-lineup.jpg',
    isActive: true,
    hasVerifiedOffering: true,
    displayOrder: 1,
  },
  {
    name: {
      en: 'Wall-mounted RO Purifiers',
      ta: 'சுவரில் பொருத்தும் RO சுத்திகரிப்பான்கள்',
      hi: 'वॉल-माउंटेड RO प्यूरीफायर',
    },
    slug: 'wall-mounted-ro-purifiers',
    description: {
      en: 'Space-saving wall-mounted domestic RO units with professional installation support.',
      ta: 'சமையலறையில் இடத்தை மிச்சப்படுத்தும் சுவரில் பொருத்தும் RO சுத்திகரிப்பான்கள்.',
      hi: 'रसोई में जगह बचाने वाले वॉल-माउंटेड RO प्यूरीफायर, प्रोफेशनल इंस्टॉलेशन के साथ।',
    },
    image: '/images/products-lineup.jpg',
    isActive: true,
    hasVerifiedOffering: true,
    displayOrder: 2,
  },
  {
    name: {
      en: 'Tabletop RO Purifiers',
      ta: 'மேசை RO சுத்திகரிப்பான்கள்',
      hi: 'टेबलटॉप RO प्यूरीफायर',
    },
    slug: 'tabletop-ro-purifiers',
    description: {
      en: 'Compact countertop RO purifiers suited for modern kitchens and small offices.',
      ta: 'நவீன சமையலறைகள் மற்றும் சிறிய அலுவலகங்களுக்கான காம்பாக்ட் மேசை RO மாடல்கள்.',
      hi: 'आधुनिक रसोई और छोटे ऑफिस के लिए कॉम्पैक्ट काउंटरटॉप RO प्यूरीफायर।',
    },
    image: '/images/products-lineup.jpg',
    isActive: true,
    hasVerifiedOffering: true,
    displayOrder: 3,
  },
  {
    name: {
      en: 'Commercial RO Systems',
      ta: 'வணிக RO அமைப்புகள்',
      hi: 'कमर्शियल RO सिस्टम',
    },
    slug: 'commercial-ro-systems',
    description: {
      en: 'Reliable water purification systems for offices, clinics, schools, and hospitality spaces.',
      ta: 'அலுவலகங்கள், மருத்துவமனைகள், பள்ளிகள் மற்றும் வணிக இடங்களுக்கான RO அமைப்புகள்.',
      hi: 'ऑफिस, क्लीनिक, स्कूल और कमर्शियल परिसरों के लिए विश्वसनीय RO सिस्टम।',
    },
    image: '/images/products-lineup.jpg',
    isActive: true,
    hasVerifiedOffering: true,
    displayOrder: 4,
  },
  {
    name: {
      en: 'Industrial RO Systems',
      ta: 'தொழிற்சாலை RO அமைப்புகள்',
      hi: 'इंडस्ट्रियल RO सिस्टम',
    },
    slug: 'industrial-ro-systems',
    description: {
      en: 'Custom-configured water treatment and RO plants discussed directly for your site requirements.',
      ta: 'உங்கள் தொழிற்சாலை தேவைகளுக்கு ஏற்ப நேரடியாக ஆலோசித்து வடிவமைக்கப்படும் RO அமைப்புகள்.',
      hi: 'आपकी औद्योगिक आवश्यकताओं के अनुसार सीधे परामर्श द्वारा तैयार RO प्लांट समाधान।',
    },
    image: '/images/products-lineup.jpg',
    isActive: true,
    hasVerifiedOffering: true,
    displayOrder: 5,
  },
]

export const SEED_PRODUCTS = [
  {
    name: 'KP Aqua Domestic RO Purifier (Standard)',
    localizedName: {
      en: 'KP Aqua Domestic RO Purifier (Standard)',
      ta: 'KP Aqua வீட்டு RO சுத்திகரிப்பான் (ஸ்டாண்டர்ட்)',
      hi: 'KP Aqua डोमेस्टिक RO प्यूरीफायर (स्टैंडर्ड)',
    },
    slug: 'kp-aqua-domestic-ro-standard',
    modelNumber: '',
    category: 'Home RO Purifiers',
    categorySlug: 'home-ro-purifiers',
    shortDescription: {
      en: 'Everyday home RO purifier configured to suit local Chennai water conditions. Specifications and quotation available on WhatsApp.',
      ta: 'சென்னையின் நீர் நிலைக்கு ஏற்ப அமைக்கப்பட்ட அன்றாட வீட்டு RO சுத்திகரிப்பான். விவரங்கள் மற்றும் விலைக்கு WhatsApp-ல் விசாரிக்கவும்.',
      hi: 'चेन्नई के पानी की स्थिति के अनुरूप रोज़ाना घरेलू उपयोग का RO प्यूरीफायर। विवरण और कोटेशन के लिए WhatsApp पर पूछताछ करें।',
    },
    description: {
      en: 'Designed for everyday household drinking water needs in Chennai. Our technicians assess your source water TDS during enquiry or visit and recommend the appropriate multi-stage configuration. Contact KP Aqua System on WhatsApp for available models and quotation.',
      ta: 'சென்னை வீடுகளின் அன்றாட குடிநீர் தேவைக்காக உருவாக்கப்பட்டது. உங்கள் வீட்டு நீரின் TDS அளவை ஆய்வு செய்து சரியான பல-நிலை சுத்திகரிப்பு அமைப்பை எங்கள் நிபுணர்கள் பரிந்துரைப்பார்கள். கிடைக்கும் மாடல்கள் மற்றும் விலைக்கு WhatsApp-ல் தொடர்பு கொள்ளவும்.',
      hi: 'चेन्नई के घरों के दैनिक पेयजल के लिए उपयुक्त। हमारे तकनीशियन आपके पानी के TDS स्तर की जांच करके सही मल्टी-स्टेज कॉन्फ़िगरेशन की सलाह देते हैं। उपलब्ध मॉडल और कोटेशन के लिए WhatsApp पर संपर्क करें।',
    },
    images: [
      {
        url: '/images/products-lineup.jpg',
        alt: 'KP Aqua System Domestic RO Purifier showcase',
        aspectRatio: '16/9',
        isPrimary: true,
      },
    ],
    mountingType: 'Wall-mounted / Countertop (model dependent)',
    availableColours: [],
    features: [
      {
        en: 'Multi-stage RO filtration configured for local water quality',
        ta: 'உள்ளூர் நீர் தரத்திற்கு ஏற்ப பல-நிலை RO வடிகட்டல்',
        hi: 'स्थानीय पानी की गुणवत्ता के अनुसार मल्टी-स्टेज RO फिल्ट्रेशन',
      },
      {
        en: 'Professional doorstep installation across Chennai',
        ta: 'சென்னை முழுவதும் தொழில்முறை வீட்டு நிறுவல்',
        hi: 'चेन्नई भर में प्रोफेशनल डोरस्टेप इंस्टॉलेशन',
      },
      {
        en: 'Backed by KP Aqua System service and AMC support',
        ta: 'KP Aqua System சேவை மற்றும் AMC ஆதரவுடன்',
        hi: 'KP Aqua System सर्विस और AMC सपोर्ट के साथ',
      },
    ],
    isFeatured: true,
    isAvailable: true,
    isSampleData: true,
    sortOrder: 1,
  },
  {
    name: 'KP Aqua Wall-Mounted Home RO System',
    localizedName: {
      en: 'KP Aqua Wall-Mounted Home RO System',
      ta: 'KP Aqua சுவரில் பொருத்தும் வீட்டு RO அமைப்பு',
      hi: 'KP Aqua वॉल-माउंटेड होम RO सिस्टम',
    },
    slug: 'kp-aqua-wall-mounted-home-ro',
    modelNumber: '',
    category: 'Wall-mounted RO Purifiers',
    categorySlug: 'wall-mounted-ro-purifiers',
    shortDescription: {
      en: 'Compact wall-mounted purifier that keeps kitchen counters free while delivering clean drinking water.',
      ta: 'சமையலறை மேசையை காலியாக வைத்திருக்கும் சுவரில் பொருத்தும் RO சுத்திகரிப்பான்.',
      hi: 'किचन काउंटर को खाली रखते हुए शुद्ध पेयजल देने वाला वॉल-माउंटेड RO प्यूरीफायर।',
    },
    description: {
      en: 'Space-efficient wall-mounted domestic RO purifier suitable for apartments and independent homes. Exact filter stage options, storage capacity, and colour availability are shared directly by KP Aqua System based on current stock.',
      ta: 'அடுக்குமாடி குடியிருப்புகள் மற்றும் தனி வீடுகளுக்கு ஏற்ற சுவரில் பொருத்தும் RO சுத்திகரிப்பான். தற்போதைய கையிருப்புக்கு ஏற்ப வடிகட்டி அமைப்பு மற்றும் கொள்ளளவு விவரங்கள் WhatsApp-ல் வழங்கப்படும்.',
      hi: 'अपार्टमेंट और घरों के लिए जगह बचाने वाला वॉल-माउंटेड RO प्यूरीफायर। सटीक फ़िल्टर स्टेज, स्टोरेज क्षमता और उपलब्ध रंगों की जानकारी WhatsApp पर साझा की जाती है।',
    },
    images: [
      {
        url: '/images/products-lineup.jpg',
        alt: 'KP Aqua System Wall-Mounted RO Purifier',
        aspectRatio: '16/9',
        isPrimary: true,
      },
    ],
    mountingType: 'Wall-mounted',
    availableColours: [],
    features: [
      {
        en: 'Neat wall-mounted footprint for compact kitchens',
        ta: 'சிறிய சமையலறைகளுக்கு ஏற்ற நேர்த்தியான சுவர் பொருத்தம்',
        hi: 'कॉम्पैक्ट किचन के लिए साफ-सुथरा वॉल-माउंटेड डिज़ाइन',
      },
      {
        en: 'Easy service access for routine filter changes',
        ta: 'வழக்கமான வடிகட்டி மாற்றத்திற்கு எளிதான பராமரிப்பு',
        hi: 'नियमित फ़िल्टर बदलने के लिए आसान सर्विस एक्सेस',
      },
      {
        en: 'Quotation and model guidance on WhatsApp',
        ta: 'WhatsApp-ல் மாடல் வழிகாட்டுதல் மற்றும் விலை விபரம்',
        hi: 'WhatsApp पर मॉडल मार्गदर्शन और कोटेशन उपलब्ध',
      },
    ],
    isFeatured: true,
    isAvailable: true,
    isSampleData: true,
    sortOrder: 2,
  },
  {
    name: 'KP Aqua Tabletop Countertop RO Purifier',
    localizedName: {
      en: 'KP Aqua Tabletop Countertop RO Purifier',
      ta: 'KP Aqua மேசை RO சுத்திகரிப்பான்',
      hi: 'KP Aqua टेबलटॉप काउंटरटॉप RO प्यूरीफायर',
    },
    slug: 'kp-aqua-tabletop-ro-purifier',
    modelNumber: '',
    category: 'Tabletop RO Purifiers',
    categorySlug: 'tabletop-ro-purifiers',
    shortDescription: {
      en: 'Countertop RO drinking water purifier suited for homes, pantries, and small workplaces.',
      ta: 'வீடுகள், பேன்ட்ரி மற்றும் சிறிய அலுவலகங்களுக்கு ஏற்ற மேசை RO சுத்திகரிப்பான்.',
      hi: 'घरों, पैंट्री और छोटे ऑफिस के लिए उपयुक्त काउंटरटॉप RO प्यूरीफायर।',
    },
    description: {
      en: 'Convenient tabletop RO purifier option for spaces where wall drilling is not preferred. Reach out on WhatsApp to confirm currently available countertop models and installation requirements.',
      ta: 'சுவரில் துளையிட விரும்பாத இடங்களுக்கு ஏற்ற மேசை RO சுத்திகரிப்பான். தற்போது கிடைக்கும் மாடல்கள் மற்றும் நிறுவல் விவரங்களுக்கு WhatsApp-ல் தொடர்பு கொள்ளவும்.',
      hi: 'उन स्थानों के लिए सुविधाजनक टेबलटॉप RO प्यूरीफायर जहाँ दीवार पर ड्रिलिंग संभव नहीं है। उपलब्ध मॉडल और इंस्टॉलेशन जानकारी के लिए WhatsApp करें।',
    },
    images: [
      {
        url: '/images/products-lineup.jpg',
        alt: 'KP Aqua System Tabletop RO Purifier',
        aspectRatio: '16/9',
        isPrimary: true,
      },
    ],
    mountingType: 'Tabletop / Countertop',
    availableColours: [],
    features: [
      {
        en: 'Countertop placement with minimal kitchen alteration',
        ta: 'சமையலறையில் குறைந்த மாற்றத்துடன் மேசை பொருத்தம்',
        hi: 'किचन में बिना अधिक बदलाव के काउंटरटॉप प्लेसमेंट',
      },
      {
        en: 'Suitable for homes and small office pantries',
        ta: 'வீடுகள் மற்றும் சிறிய அலுவலக பேன்ட்ரிகளுக்கு ஏற்றது',
        hi: 'घरों और छोटे ऑफिस पैंट्री के लिए उपयुक्त',
      },
    ],
    isFeatured: true,
    isAvailable: true,
    isSampleData: true,
    sortOrder: 3,
  },
  {
    name: 'KP Aqua Office & Commercial RO System',
    localizedName: {
      en: 'KP Aqua Office & Commercial RO System',
      ta: 'KP Aqua அலுவலகம் & வணிக RO அமைப்பு',
      hi: 'KP Aqua ऑफिस और कमर्शियल RO सिस्टम',
    },
    slug: 'kp-aqua-commercial-ro-system',
    modelNumber: '',
    category: 'Commercial RO Systems',
    categorySlug: 'commercial-ro-systems',
    shortDescription: {
      en: 'Higher-capacity RO purification systems for offices, clinics, restaurants, and institutions.',
      ta: 'அலுவலகங்கள், மருத்துவமனைகள், உணவகங்கள் மற்றும் நிறுவனங்களுக்கான வணிக RO அமைப்புகள்.',
      hi: 'ऑफिस, क्लीनिक, रेस्तरां और संस्थानों के लिए उच्च-क्षमता वाले कमर्शियल RO सिस्टम।',
    },
    description: {
      en: 'Commercial RO purification solutions sized to your daily drinking water consumption and raw water quality. Share your headcount and usage on WhatsApp for a site-appropriate recommendation and quotation.',
      ta: 'உங்கள் தினசரி குடிநீர் பயன்பாடு மற்றும் மூல நீரின் தரத்திற்கு ஏற்ப வணிக RO தீர்வுகள் வழங்கப்படுகின்றன. சரியான பரிந்துரை மற்றும் விலைக்கு WhatsApp-ல் எங்களை தொடர்பு கொள்ளவும்.',
      hi: 'आपके दैनिक पेयजल उपयोग और कच्चे पानी की गुणवत्ता के अनुसार कमर्शियल RO समाधान। सही सिस्टम और कोटेशन के लिए WhatsApp पर अपनी आवश्यकता साझा करें।',
    },
    images: [
      {
        url: '/images/products-lineup.jpg',
        alt: 'KP Aqua System Commercial RO System',
        aspectRatio: '16/9',
        isPrimary: true,
      },
    ],
    availableColours: [],
    features: [
      {
        en: 'Capacity sized to your workplace or commercial volume',
        ta: 'உங்கள் அலுவலகம் அல்லது வணிக பயன்பாட்டிற்கு ஏற்ப திறன் தேர்வு',
        hi: 'आपके कार्यस्थल की दैनिक खपत के अनुसार क्षमता चयन',
      },
      {
        en: 'Scheduled maintenance and AMC options across Chennai',
        ta: 'சென்னை முழுவதும் திட்டமிட்ட பராமரிப்பு மற்றும் AMC விருப்பங்கள்',
        hi: 'चेन्नई भर में नियमित मेंटेनेंस और AMC विकल्प',
      },
    ],
    isFeatured: true,
    isAvailable: true,
    isSampleData: true,
    sortOrder: 4,
  },
  {
    name: 'KP Aqua Industrial RO Plant Solution',
    localizedName: {
      en: 'KP Aqua Industrial RO Plant Solution',
      ta: 'KP Aqua தொழிற்சாலை RO பிளாண்ட் தீர்வு',
      hi: 'KP Aqua इंडस्ट्रियल RO प्लांट समाधान',
    },
    slug: 'kp-aqua-industrial-ro-system',
    modelNumber: '',
    category: 'Industrial RO Systems',
    categorySlug: 'industrial-ro-systems',
    shortDescription: {
      en: 'Custom industrial RO water treatment systems engineered around your application and flow needs.',
      ta: 'உங்கள் தொழிற்சாலை பயன்பாடு மற்றும் நீர் தேவைக்கு ஏற்ப தனிப்பயன் RO அமைப்புகள்.',
      hi: 'आपके औद्योगिक उपयोग और जल आवश्यकता के अनुसार कस्टम इंडस्ट्रियल RO सिस्टम।',
    },
    description: {
      en: 'Industrial RO systems are scoped individually based on feed water analysis, required output, and operating hours. Message KP Aqua System on WhatsApp to discuss your industrial application directly with our technical team.',
      ta: 'மூல நீர் பரிசோதனை, தேவையான வெளியீடு மற்றும் இயக்க நேரத்தின் அடிப்படையில் தொழிற்சாலை RO அமைப்புகள் திட்டமிடப்படும். எங்கள் தொழில்நுட்ப குழுவுடன் WhatsApp-ல் நேரடியாக ஆலோசிக்கவும்.',
      hi: 'इंडस्ट्रियल RO सिस्टम फीड वाटर विश्लेषण, आवश्यक आउटपुट और संचालन समय के आधार पर तैयार किए जाते हैं। हमारी तकनीकी टीम से सीधे WhatsApp पर चर्चा करें।',
    },
    images: [
      {
        url: '/images/products-lineup.jpg',
        alt: 'KP Aqua System Industrial RO Plant',
        aspectRatio: '16/9',
        isPrimary: true,
      },
    ],
    availableColours: [],
    features: [
      {
        en: 'Consultation-driven sizing based on raw water profile',
        ta: 'மூல நீர் தரத்தின் அடிப்படையில் தொழில்நுட்ப ஆலோசனை',
        hi: 'कच्चे पानी के विश्लेषण के आधार पर तकनीकी परामर्श',
      },
      {
        en: 'Installation, commissioning, and ongoing servicing',
        ta: 'நிறுவல், இயக்கம் மற்றும் தொடர்ச்சியான பராமரிப்பு',
        hi: 'इंस्टॉलेशन, कमीशनिंग और निरंतर सर्विसिंग',
      },
    ],
    isFeatured: false,
    isAvailable: true,
    isSampleData: true,
    sortOrder: 5,
  },
]

export const SEED_SERVICES = [
  {
    name: {
      en: 'RO Purifier Sales',
      ta: 'RO சுத்திகரிப்பான் விற்பனை',
      hi: 'RO प्यूरीफायर बिक्री',
    },
    slug: 'ro-purifier-sales',
    enquiryType: 'product',
    shortDescription: {
      en: 'Guidance and supply of reliable domestic, office, and commercial RO water purifiers.',
      ta: 'வீடு, அலுவலகம் மற்றும் வணிக பயன்பாட்டிற்கான தரமான RO சுத்திகரிப்பான் விற்பனை.',
      hi: 'घरेलू, ऑफिस और कमर्शियल उपयोग के लिए विश्वसनीय RO प्यूरीफायर की बिक्री और मार्गदर्शन।',
    },
    fullDescription: {
      en: 'We help families and businesses in Chennai select the right RO purifier based on local water quality and daily usage, with transparent quotation directly over WhatsApp.',
      ta: 'சென்னையில் உள்ள உள்ளூர் நீர் தரம் மற்றும் தினசரி பயன்பாட்டின் அடிப்படையில் சரியான RO சுத்திகரிப்பானை தேர்வு செய்ய உதவுகிறோம்.',
      hi: 'हम चेन्नई में स्थानीय पानी की गुणवत्ता और दैनिक उपयोग के अनुसार सही RO प्यूरीफायर चुनने में आपकी मदद करते हैं।',
    },
    image: '/images/products-lineup.jpg',
    features: [
      { en: 'Water quality guidance before purchase', ta: 'வாங்கும் முன் நீர் தர வழிகாட்டுதல்', hi: 'खरीद से पहले पानी की गुणवत्ता का मार्गदर्शन' },
      { en: 'Home, office & commercial options', ta: 'வீடு, அலுவலகம் மற்றும் வணிக விருப்பங்கள்', hi: 'होम, ऑफिस और कमर्शियल विकल्प' },
    ],
    isActive: true,
    displayOrder: 1,
  },
  {
    name: {
      en: 'RO Installation',
      ta: 'RO நிறுவல்',
      hi: 'RO इंस्टॉलेशन',
    },
    slug: 'ro-installation',
    enquiryType: 'installation',
    shortDescription: {
      en: 'Neat, leak-free installation and re-installation for new and relocated RO water purifiers.',
      ta: 'புதிய மற்றும் இடமாற்றம் செய்யப்பட்ட RO சுத்திகரிப்பான்களுக்கு பாதுகாப்பான நிறுவல்.',
      hi: 'नए और शिफ्ट किए गए RO प्यूरीफायर के लिए साफ और लीक-फ्री इंस्टॉलेशन।',
    },
    fullDescription: {
      en: 'Complete wall-mounted or tabletop RO installation including inlet connection, reject-water routing, pressure check, and output TDS verification. Home visits are by appointment.',
      ta: 'நீர் இணைப்பு, கழிவுநீர் குழாய் அமைப்பு, அழுத்த பரிசோதனை மற்றும் TDS சோதனையுடன் முழுமையான RO நிறுவல். வீட்டு வருகைகள் முன் பதிவின் மூலம்.',
      hi: 'इनलेट कनेक्शन, रिजेक्ट वाटर पाइपिंग, प्रेशर चेक और आउटपुट TDS जांच के साथ संपूर्ण RO इंस्टॉलेशन। होम विजिट अपॉइंटमेंट द्वारा।',
    },
    image: '/images/service-technician.jpg',
    features: [
      { en: 'New setup & home-shifting re-installation', ta: 'புதிய நிறுவல் & வீடு மாற்ற மறு-நிறுவல்', hi: 'नया सेटअप और री-इंस्टॉलेशन' },
      { en: 'Leakage & TDS output verification', ta: 'கசிவு மற்றும் TDS வெளியீட்டு சோதனை', hi: 'लीकेज और TDS आउटपुट जांच' },
    ],
    isActive: true,
    displayOrder: 2,
  },
  {
    name: {
      en: 'RO Service and Repair',
      ta: 'RO சேவை மற்றும் பழுதுபார்ப்பு',
      hi: 'RO सर्विस और रिपेयर',
    },
    slug: 'ro-service-and-repair',
    enquiryType: 'service_repair',
    shortDescription: {
      en: 'Doorstep troubleshooting, servicing, and repair for all RO purifier brands across Chennai.',
      ta: 'சென்னை முழுவதும் அனைத்து RO பிராண்டுகளுக்கும் வீட்டு வாசல் சேவை மற்றும் பழுதுபார்ப்பு.',
      hi: 'चेन्नई भर में सभी RO ब्रांड्स के लिए डोरस्टेप सर्विसिंग और रिपेयर।',
    },
    fullDescription: {
      en: 'Whether your RO has low water flow, unusual taste, leakage, or pump issues, our experienced technicians service all major domestic and commercial RO brands by appointment across Chennai.',
      ta: 'நீர் ஓட்டம் குறைவு, சுவை மாற்றம், கசிவு அல்லது பம்ப் கோளாறு எதுவாக இருந்தாலும் சென்னை முழுவதும் அனைத்து RO பிராண்டுகளுக்கும் நிபுணர் சேவை.',
      hi: 'कम पानी का फ्लो, स्वाद में बदलाव, लीकेज या पंप की समस्या — हमारे अनुभवी तकनीशियन चेन्नई में सभी प्रमुख RO ब्रांड्स की सर्विस करते हैं।',
    },
    image: '/images/service-technician.jpg',
    features: [
      { en: 'Service for all RO brands', ta: 'அனைத்து RO பிராண்டுகளுக்கும் சேவை', hi: 'सभी RO ब्रांड्स के लिए सर्विस' },
      { en: 'Appointment-based doorstep visits in Chennai', ta: 'சென்னையில் முன் பதிவு வீட்டு சேவை', hi: 'चेन्नई में अपॉइंटमेंट आधारित होम विजिट' },
    ],
    isActive: true,
    displayOrder: 3,
  },
  {
    name: {
      en: 'Filter Replacement',
      ta: 'வடிகட்டி மாற்றம்',
      hi: 'फ़िल्टर रिप्लेसमेंट',
    },
    slug: 'filter-replacement',
    enquiryType: 'filter_replacement',
    shortDescription: {
      en: 'Timely sediment, carbon, membrane, and post-carbon cartridge replacement.',
      ta: 'செடிமென்ட், கார்பன், மெம்பிரேன் மற்றும் போஸ்ட்-கார்பன் வடிகட்டிகளின் சரியான நேர மாற்றம்.',
      hi: 'सेडिमेंट, कार्बन, मेम्ब्रेन और पोस्ट-कार्बन फ़िल्टर का समय पर बदलाव।',
    },
    fullDescription: {
      en: 'Keep drinking water safe and fresh-tasting with timely replacement of pre-filters, sediment filters, activated carbon filters, and RO membranes tailored to your purifier model.',
      ta: 'குடிநீரின் தூய்மையையும் சுவையையும் பாதுகாக்க உங்கள் RO மாடலுக்கு ஏற்ற வடிகட்டிகள் மற்றும் மெம்பிரேன் மாற்றம்.',
      hi: 'अपने पेयजल को सुरक्षित और स्वादिष्ट बनाए रखने के लिए आपके RO मॉडल के अनुसार फ़िल्टर और मेम्ब्रेन का सही समय पर बदलाव।',
    },
    image: '/images/service-technician.jpg',
    features: [
      { en: 'Pre-filter, sediment, carbon & RO membrane', ta: 'ப்ரீ-ஃபில்டர், செடிமென்ட், கார்பன் & RO மெம்பிரேன்', hi: 'प्री-फ़िल्टर, सेडिमेंट, कार्बन और RO मेम्ब्रेन' },
      { en: 'Post-replacement TDS check', ta: 'மாற்றத்திற்குப் பின் TDS சோதனை', hi: 'बदलाव के बाद TDS जांच' },
    ],
    isActive: true,
    displayOrder: 4,
  },
  {
    name: {
      en: 'Spare Parts Replacement',
      ta: 'உதிரி பாகங்கள் மாற்றம்',
      hi: 'स्पेयर पार्ट्स रिप्लेसमेंट',
    },
    slug: 'spare-parts-replacement',
    enquiryType: 'service_repair',
    shortDescription: {
      en: 'Replacement of booster pumps, SMPS adapters, solenoid valves, float switches, and fittings.',
      ta: 'பூஸ்டர் பம்ப், SMPS அடாப்டர், சோலனாய்டு வால்வு மற்றும் குழாய் இணைப்புகள் மாற்றம்.',
      hi: 'बूस्टर पंप, SMPS एडाप्टर, सोलेनॉइड वाल्व, फ्लोट स्विच और फिटिंग्स का बदलाव।',
    },
    fullDescription: {
      en: 'Accurate fault diagnosis and replacement of worn electrical and hydraulic RO components so you only replace what is genuinely required.',
      ta: 'துல்லியமான கோளாறு கண்டறிதல் மூலம் உண்மையிலேயே தேவையான மின்சார மற்றும் நீர் பாகங்களை மட்டும் மாற்றித் தருகிறோம்.',
      hi: 'सटीक जांच के साथ केवल वास्तव में आवश्यक इलेक्ट्रिकल और हाइड्रोलिक RO स्पेयर पार्ट्स का बदलाव।',
    },
    image: '/images/service-technician.jpg',
    features: [
      { en: 'Booster pump, SMPS, SV & flow restrictors', ta: 'பூஸ்டர் பம்ப், SMPS, SV & இணைப்புகள்', hi: 'बूस्टर पंप, SMPS, SV और फिटिंग्स' },
      { en: 'Transparent quotation before replacement', ta: 'மாற்றத்திற்கு முன் வெளிப்படையான மதிப்பீடு', hi: 'बदलाव से पहले स्पष्ट कोटेशन' },
    ],
    isActive: true,
    displayOrder: 5,
  },
  {
    name: {
      en: 'Annual Maintenance Contracts',
      ta: 'வருடாந்திர பராமரிப்பு ஒப்பந்தம் (AMC)',
      hi: 'वार्षिक रखरखाव अनुबंध (AMC)',
    },
    slug: 'annual-maintenance-contracts',
    enquiryType: 'amc',
    shortDescription: {
      en: 'Scheduled periodic maintenance plans for uninterrupted pure drinking water all year round.',
      ta: 'ஆண்டு முழுவதும் தடையின்றி தூய குடிநீர் கிடைக்க திட்டமிட்ட பராமரிப்பு திட்டங்கள்.',
      hi: 'साल भर निर्बाध शुद्ध पेयजल के लिए नियमित वार्षिक रखरखाव योजनाएं।',
    },
    fullDescription: {
      en: 'Avoid sudden breakdowns with planned periodic servicing, filter inspections, and priority support for domestic and office RO purifiers. Contact us on WhatsApp to discuss AMC plan options.',
      ta: 'திடீர் பழுதுகளைத் தவிர்க்க வீடு மற்றும் அலுவலக RO சுத்திகரிப்பான்களுக்கு திட்டமிட்ட சேவை மற்றும் முன்னுரிமை ஆதரவு. AMC திட்ட விவரங்களுக்கு WhatsApp-ல் தொடர்பு கொள்ளவும்.',
      hi: 'घरेलू और ऑफिस RO प्यूरीफायर के लिए नियमित सर्विसिंग और प्राथमिकता सहायता के साथ अचानक खराबी से बचें। AMC विकल्पों के लिए WhatsApp करें।',
    },
    image: '/images/service-technician.jpg',
    features: [
      { en: 'Planned periodic checkups & cleaning', ta: 'திட்டமிட்ட காலமுறை பரிசோதனை & சுத்தம்', hi: 'नियमित जांच और सफाई' },
      { en: 'Domestic & office AMC options on enquiry', ta: 'வீடு & அலுவலக AMC திட்டங்கள்', hi: 'घरेलू और ऑफिस AMC विकल्प' },
    ],
    isActive: true,
    displayOrder: 6,
  },
  {
    name: {
      en: 'Commercial RO Systems',
      ta: 'வணிக RO அமைப்புகள்',
      hi: 'कमर्शियल RO सिस्टम',
    },
    slug: 'commercial-ro-systems',
    enquiryType: 'commercial_ro',
    shortDescription: {
      en: 'Supply, installation, and maintenance of RO plants for offices, schools, clinics, and hotels.',
      ta: 'அலுவலகங்கள், பள்ளிகள், மருத்துவமனைகள் மற்றும் ஹோட்டல்களுக்கான வணிக RO அமைப்புகள்.',
      hi: 'ऑफिस, स्कूल, क्लीनिक और होटलों के लिए कमर्शियल RO सिस्टम की सप्लाई और सर्विस।',
    },
    fullDescription: {
      en: 'End-to-end commercial RO support from capacity selection and piping layout to scheduled preventive maintenance across Chennai.',
      ta: 'திறன் தேர்வு மற்றும் நிறுவல் முதல் தொடர் பராமரிப்பு வரை சென்னை முழுவதும் முழுமையான வணிக RO ஆதரவு.',
      hi: 'क्षमता चयन और इंस्टॉलेशन से लेकर नियमित प्रिवेंटिव मेंटेनेंस तक चेन्नई में संपूर्ण कमर्शियल RO सपोर्ट।',
    },
    image: '/images/products-lineup.jpg',
    features: [
      { en: 'Offices, clinics, hostels & eateries', ta: 'அலுவலகங்கள், மருத்துவமனைகள் & உணவகங்கள்', hi: 'ऑफिस, क्लीनिक, हॉस्टल और रेस्तरां' },
      { en: 'Ongoing maintenance & membrane care', ta: 'தொடர்ச்சியான பராமரிப்பு & மெம்பிரேன் பாதுகாப்பு', hi: 'निरंतर मेंटेनेंस और मेम्ब्रेन देखभाल' },
    ],
    isActive: true,
    displayOrder: 7,
  },
  {
    name: {
      en: 'Industrial RO Systems',
      ta: 'தொழிற்சாலை RO அமைப்புகள்',
      hi: 'इंडस्ट्रियल RO सिस्टम',
    },
    slug: 'industrial-ro-systems',
    enquiryType: 'industrial_ro',
    shortDescription: {
      en: 'Consultation, setup, and servicing for industrial RO water treatment requirements.',
      ta: 'தொழிற்சாலை RO நீர் சுத்திகரிப்பு தேவைகளுக்கான ஆலோசனை, நிறுவல் மற்றும் பராமரிப்பு.',
      hi: 'इंडस्ट्रियल RO वाटर ट्रीटमेंट के लिए परामर्श, सेटअप और सर्विसिंग।',
    },
    fullDescription: {
      en: 'Discuss your industrial water treatment specifications, raw water parameters, and servicing needs directly with KP Aqua System over WhatsApp.',
      ta: 'உங்கள் தொழிற்சாலை நீர் சுத்திகரிப்பு தேவைகள் மற்றும் பராமரிப்பு விவரங்களை KP Aqua System குழுவுடன் WhatsApp-ல் நேரடியாக ஆலோசிக்கவும்.',
      hi: 'अपने औद्योगिक जल उपचार विनिर्देशों और सर्विसिंग आवश्यकताओं के लिए सीधे KP Aqua System से WhatsApp पर बात करें।',
    },
    image: '/images/products-lineup.jpg',
    features: [
      { en: 'Application-specific scoping & setup', ta: 'பயன்பாட்டிற்கு ஏற்ப தனிப்பயன் அமைப்பு', hi: 'उपयोग के अनुसार कस्टम स्कोपिंग और सेटअप' },
      { en: 'Scheduled industrial plant servicing', ta: 'திட்டமிட்ட தொழிற்சாலை பிளாண்ட் பராமரிப்பு', hi: 'नियमित इंडस्ट्रियल प्लांट सर्विसिंग' },
    ],
    isActive: true,
    displayOrder: 8,
  },
]

export const SEED_SITE_CONTENT = {
  key: 'primary',
  business: {
    name: 'KP Aqua System',
    tagline: {
      en: 'Pure Water for a Healthier & Greener Life',
      ta: 'ஆரோக்கியமான & பசுமையான வாழ்விற்கு தூய நீர்',
      hi: 'स्वस्थ और हरित जीवन के लिए शुद्ध जल',
    },
    address: '#48/28, Asharkana Street, Alandur, Chennai - 16',
    whatsappNumber: '918122001346',
    displayPhone: '+91 81220 01346',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=48%2F28+Asharkana+Street+Alandur+Chennai+600016',
    serviceCoverage: {
      en: 'Across Chennai (Home visits by appointment)',
      ta: 'சென்னை முழுவதும் (வீட்டு வருகைகள் முன் பதிவின் மூலம்)',
      hi: 'चेन्नई भर में (होम विजिट अपॉइंटमेंट द्वारा)',
    },
    appointmentNotice: {
      en: 'Appointment requests are subject to confirmation by KP Aqua System.',
      ta: 'முன்பதிவு கோரிக்கைகள் KP Aqua System-இன் உறுதிப்படுத்தலுக்கு உட்பட்டவை.',
      hi: 'अपॉइंटमेंट अनुरोध KP Aqua System द्वारा पुष्टि के अधीन हैं।',
    },
  },
  home: {
    eyebrow: {
      en: "CHENNAI'S TRUSTED RO EXPERTS",
      ta: 'சென்னையின் நம்பகமான RO நிபுணர்கள்',
      hi: 'चेन्नई के विश्वसनीय RO विशेषज्ञ',
    },
    h1Line1: {
      en: 'Pure Water',
      ta: 'தூய நீர்',
      hi: 'शुद्ध जल',
    },
    h1Line2: {
      en: 'for a Healthier',
      ta: 'ஆரோக்கியமான &',
      hi: 'स्वस्थ और',
    },
    h1Green: {
      en: 'Greener Life',
      ta: 'பசுமையான வாழ்விற்கு',
      hi: 'हरित जीवन के लिए',
    },
    subtitleLine1: {
      en: 'Advanced RO Purifiers | Expert Service |',
      ta: 'நவீன RO சுத்திகரிப்பான்கள் | நிபுணர் சேவை |',
      hi: 'एडवांस्ड RO प्यूरीफायर | विशेषज्ञ सेवा |',
    },
    subtitleLine2: {
      en: 'Installation | Annual Maintenance (AMC)',
      ta: 'நிறுவல் | வருடாந்திர பராமரிப்பு (AMC)',
      hi: 'इंस्टॉलेशन | वार्षिक रखरखाव (AMC)',
    },
    heroCta: {
      en: 'Message on WhatsApp',
      ta: 'WhatsApp-ல் செய்தி அனுப்பவும்',
      hi: 'WhatsApp पर संदेश भेजें',
    },
    heroFeatures: [
      {
        top: { en: 'Crystal Clear', ta: 'பளிங்கு போன்ற', hi: 'क्रिस्टल क्लियर' },
        bottom: { en: 'Purification', ta: 'சுத்திகரிப்பு', hi: 'शुद्धिकरण' },
      },
      {
        top: { en: 'Eco-Friendly', ta: 'சுற்றுச்சூழல் நட்பு', hi: 'इको-फ्रेंडली' },
        bottom: { en: 'Technology', ta: 'தொழில்நுட்பம்', hi: 'टेक्नोलॉजी' },
      },
      {
        top: { en: 'Multi-Stage', ta: 'பல-நிலை', hi: 'मल्टी-स्टेज' },
        bottom: { en: 'RO Filtration', ta: 'RO வடிகட்டல்', hi: 'RO फिल्ट्रेशन' },
      },
      {
        top: { en: 'Safe & Healthy', ta: 'பாதுகாப்பான', hi: 'सुरक्षित और स्वस्थ' },
        bottom: { en: 'Drinking Water', ta: 'குடிநீர்', hi: 'पेयजल' },
      },
    ],
    showcaseCards: {
      products: {
        title: { en: 'Our RO Products', ta: 'எங்கள் RO தயாரிப்புகள்', hi: 'हमारे RO प्रोडक्ट्स' },
        description: {
          en: 'Choose from a range of high performance RO purifiers.',
          ta: 'உயர் தர RO நீர் சுத்திகரிப்பான்களின் சிறந்த தொகுப்பு.',
          hi: 'उच्च प्रदर्शन वाले RO प्यूरीफायर की रेंज में से चुनें।',
        },
        ctaLabel: { en: 'Explore Products', ta: 'தயாரிப்புகளைப் பார்க்க', hi: 'प्रोडक्ट्स देखें' },
      },
      services: {
        title: { en: 'Our Services', ta: 'எங்கள் சேவைகள்', hi: 'हमारी सेवाएं' },
        description: {
          en: 'Professional service and end-to-end RO support',
          ta: 'தொழில்முறை சேவை மற்றும் முழுமையான RO ஆதரவு',
          hi: 'पेशेवर सेवा और संपूर्ण RO सपोर्ट',
        },
        ctaLabel: { en: 'View Services', ta: 'சேவைகளைப் பார்க்க', hi: 'सेवाएं देखें' },
      },
      green: {
        title: { en: 'Go Green with KP', ta: 'KP உடன் பசுமைப் பயணம்', hi: 'KP के साथ गो ग्रीन' },
        description: {
          en: 'Pure water for you, a safer planet for tomorrow.',
          ta: 'உங்களுக்கு தூய நீர், நாளைக்கு பாதுகாப்பான பூமி.',
          hi: 'आपके लिए शुद्ध जल, कल के लिए सुरक्षित धरती।',
        },
        ctaLabel: { en: 'Learn More', ta: 'மேலும் அறிய', hi: 'और जानें' },
      },
    },
    howItWorksTitle: {
      en: 'How It Works ?',
      ta: 'எப்படி செயல்படுகிறது ?',
      hi: 'यह कैसे काम करता है ?',
    },
    howItWorksSteps: [
      {
        top: { en: 'Enquire', ta: 'விசாரிக்கவும்', hi: 'WhatsApp पर' },
        bottom: { en: 'on WhatsApp', ta: 'WhatsApp-ல்', hi: 'पूछताछ करें' },
      },
      {
        top: { en: 'Schedule', ta: 'நேரம் பதிவு', hi: 'सेवा शेड्यूल' },
        bottom: { en: 'Service', ta: 'செய்யவும்', hi: 'करें' },
      },
      {
        top: { en: 'Technician', ta: 'தொழில்நுட்ப', hi: 'टेक्नीशियन' },
        bottom: { en: 'Visit', ta: 'வருகை', hi: 'विजिट' },
      },
      {
        top: { en: 'Enjoy', ta: 'தூய நீரை', hi: 'शुद्ध जल का' },
        bottom: { en: 'Pure Water', ta: 'அனுபவிக்கவும்', hi: 'आनंद लें' },
      },
    ],
    bannerTitle: {
      en: 'Book Your RO Service Today !',
      ta: 'இன்றே RO சேவையை பதிவு செய்யுங்கள் !',
      hi: 'आज ही अपनी RO सेवा बुक करें !',
    },
    bannerSubtitle: {
      en: 'Quick, Reliable and Hassle-Free Support at Your Doorstep.',
      ta: 'உங்கள் வீட்டு வாசலிலேயே விரைவான, நம்பகமான சேவை.',
      hi: 'आपके घर पर तेज़, विश्वसनीय और परेशानी-मुक्त सेवा।',
    },
    bannerCta: {
      en: 'Message on WhatsApp',
      ta: 'WhatsApp-ல் செய்தி அனுப்பவும்',
      hi: 'WhatsApp पर संदेश भेजें',
    },
  },
  about: {
    heading: {
      en: 'Trusted RO Sales, Installation & Service in Chennai',
      ta: 'சென்னையில் நம்பகமான RO விற்பனை, நிறுவல் மற்றும் சேவை',
      hi: 'चेन्नई में विश्वसनीय RO बिक्री, इंस्टॉलेशन और सर्विस',
    },
    summary: {
      en: 'Based in Alandur, Chennai, KP Aqua System provides domestic, office, commercial, and industrial RO purification solutions along with multi-brand doorstep servicing and Annual Maintenance Contracts.',
      ta: 'சென்னை ஆலந்தூரை மையமாகக் கொண்ட KP Aqua System, வீடு, அலுவலகம், வணிகம் மற்றும் தொழிற்சாலை RO தீர்வுகள் மற்றும் அனைத்து பிராண்ட் RO சேவைகளையும் வழங்குகிறது.',
      hi: 'आलंदूर, चेन्नई में स्थित KP Aqua System घरेलू, ऑफिस, कमर्शियल और इंडस्ट्रियल RO समाधान तथा सभी ब्रांड्स की डोरस्टेप सर्विस और AMC प्रदान करता है।',
    },
    ecoCommitment: {
      en: 'By maintaining purifiers properly and replacing filters on schedule, we help households reduce single-use plastic water cans and extend purifier life.',
      ta: 'சுத்திகரிப்பான்களை முறையாகப் பராமரித்து நேரத்திற்கு வடிகட்டிகளை மாற்றுவதன் மூலம் பிளாஸ்டிக் குடிநீர் கேன்களின் பயன்பாட்டைக் குறைக்க உதவுகிறோம்.',
      hi: 'प्यूरीफायर की सही देखभाल और समय पर फ़िल्टर बदलकर हम सिंगल-यूज़ प्लास्टिक पानी के कैन कम करने में मदद करते हैं।',
    },
    highlights: [
      { en: 'Service for all RO brands across Chennai', ta: 'சென்னை முழுவதும் அனைத்து RO பிராண்டுகளுக்கும் சேவை', hi: 'चेन्नई भर में सभी RO ब्रांड्स के लिए सर्विस' },
      { en: 'Direct WhatsApp quotations & support', ta: 'WhatsApp-ல் நேரடி மதிப்பீடு மற்றும் ஆதரவு', hi: 'WhatsApp पर सीधा कोटेशन और सपोर्ट' },
      { en: 'Appointment-based home & workplace visits', ta: 'முன் பதிவின் மூலம் வீடு மற்றும் அலுவலக வருகைகள்', hi: 'अपॉइंटमेंट आधारित होम और ऑफिस विजिट' },
    ],
  },
  footer: {
    copyrightHolder: 'KP Aqua System',
    rightsText: {
      en: 'All rights reserved.',
      ta: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      hi: 'सर्वाधिकार सुरक्षित।',
    },
  },
}
