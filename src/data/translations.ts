import { Language } from '../types/salon';

export interface TranslationDictionary {
  brand: {
    name: string;
    amharicName: string;
    tagline: string;
    category: string;
    location: string;
  };
  nav: {
    home: string;
    services: string;
    gallery: string;
    about: string;
    contact: string;
    admin: string;
    bookNow: string;
    languageName: string;
    switchLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    supporting: string;
    bookBtn: string;
    exploreBtn: string;
    callLabel: string;
  };
  home: {
    featuredEyebrow: string;
    featuredTitle: string;
    featuredSubtitle: string;
    viewAllServices: string;
    demoPriceBadge: string;
    experienceEyebrow: string;
    experienceTitle: string;
    experienceBody: string;
    pillar1Title: string;
    pillar1Desc: string;
    pillar2Title: string;
    pillar2Desc: string;
    pillar3Title: string;
    pillar3Desc: string;
    pillar4Title: string;
    pillar4Desc: string;
    stylesEyebrow: string;
    stylesTitle: string;
    stylesSubtitle: string;
    viewFullGallery: string;
    testimonialsEyebrow: string;
    testimonialsTitle: string;
    testimonialsNotice: string;
    ctaTitle: string;
    ctaBody: string;
    ctaButton: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoNotice: string;
    allCategories: string;
    categories: {
      haircuts: string;
      beard: string;
      facial: string;
      grooming: string;
    };
    minutes: string;
    etb: string;
    bookService: string;
    emptyState: string;
  };
  booking: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoDisclaimer: string;
    stepService: string;
    stepSchedule: string;
    stepDetails: string;
    selectServiceLabel: string;
    selectDateLabel: string;
    selectTimeLabel: string;
    demoTimeNote: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneHint: string;
    requestsLabel: string;
    requestsPlaceholder: string;
    summaryTitle: string;
    summaryService: string;
    summaryDate: string;
    summaryTime: string;
    summaryPrice: string;
    summaryLocation: string;
    submitButton: string;
    directCallText: string;
    confirmedTitle: string;
    confirmedSubtitle: string;
    confirmedReference: string;
    confirmedDemoNote: string;
    bookAnother: string;
    savedBookingsTitle: string;
    noSavedBookings: string;
    validationError: string;
    phoneError: string;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    all: string;
    categories: {
      'Modern Fades': string;
      'Classic Cuts': string;
      'Beard Styles': string;
      'Afro Hairstyles': string;
      'Professional Looks': string;
      'Trending Hairstyles': string;
    };
    bookThisLook: string;
    close: string;
    prev: string;
    next: string;
  };
  about: {
    eyebrow: string;
    title: string;
    subtitle: string;
    storyEyebrow: string;
    storyTitle: string;
    storyParagraph1: string;
    storyParagraph2: string;
    philosophyTitle: string;
    philosophy1Title: string;
    philosophy1Desc: string;
    philosophy2Title: string;
    philosophy2Desc: string;
    philosophy3Title: string;
    philosophy3Desc: string;
    standardsTitle: string;
    standardsBody: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    infoTitle: string;
    locationLabel: string;
    locationNote: string;
    phoneLabel: string;
    whatsappBtn: string;
    emailLabel: string;
    hoursTitle: string;
    hoursNote: string;
    formTitle: string;
    formName: string;
    formPhone: string;
    formEmail: string;
    formMessage: string;
    formSubmit: string;
    formSuccessTitle: string;
    formSuccessBody: string;
    mapTitle: string;
    mapOpenLink: string;
  };
  developer: {
    eyebrow: string;
    title: string;
    role: string;
    brand: string;
    intro: string;
    expertiseLabel: string;
    portfolioBtn: string;
    githubBtn: string;
    emailBtn: string;
  };
  admin: {
    eyebrow: string;
    title: string;
    warningBanner: string;
    tabs: {
      services: string;
      bookings: string;
      gallery: string;
      settings: string;
    };
    addServiceTitle: string;
    saveChanges: string;
    add: string;
    edit: string;
    delete: string;
    cancel: string;
    resetDemo: string;
    resetConfirm: string;
    bookingsEmpty: string;
    statusLabels: {
      pending: string;
      confirmed: string;
      completed: string;
      cancelled: string;
    };
  };
  footer: {
    navigation: string;
    contactTitle: string;
    hoursTitle: string;
    craftedBy: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brand: {
      name: 'AURA HABESHA',
      amharicName: 'አውራ ሀበሻ',
      tagline: 'Your Style. Your Confidence. Your Aura.',
      category: "Men's Beauty Salon & Grooming Studio",
      location: 'Addis Ababa, Ethiopia',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      gallery: 'Gallery',
      about: 'About',
      contact: 'Contact',
      admin: 'Admin',
      bookNow: 'Book Appointment',
      languageName: 'English',
      switchLabel: 'አማርኛ',
    },
    hero: {
      eyebrow: "Addis Ababa · Men's Grooming Studio",
      headline: 'Look Sharp. Feel Exceptional.',
      supporting:
        "Experience premium men's grooming, modern hairstyles, expert barbering and personalized care at AURA HABESHA.",
      bookBtn: 'Book an Appointment',
      exploreBtn: 'Explore Our Services',
      callLabel: 'Concierge Desk',
    },
    home: {
      featuredEyebrow: 'Curated Rituals',
      featuredTitle: 'Signature Services',
      featuredSubtitle:
        'Precision hair tailoring, hot towel beard sculpting, and restorative facial care crafted for the modern Ethiopian gentleman.',
      viewAllServices: 'View All 18 Services',
      demoPriceBadge: 'Demonstration price in ETB until confirmed by the studio',
      experienceEyebrow: 'Why Choose AURA HABESHA',
      experienceTitle: 'Modern Barbering Meets Ethiopian Hospitality',
      experienceBody:
        'Every appointment is structured around calm unhurried precision—combining tailored consultation, sanitized studio instruments, and botanical grooming formulations.',
      pillar1Title: 'Tailored Consultations',
      pillar1Desc:
        'Every cut and beard shape starts with assessing head structure, curl density, and personal style goals.',
      pillar2Title: 'Sanitized Studio Discipline',
      pillar2Desc:
        'Hospital-grade instrument sterilization, fresh linen hot towels, and dedicated single-use blades for every guest.',
      pillar3Title: 'Restorative Skin & Beard Care',
      pillar3Desc:
        'Steamed hot-towel rituals and soothing botanical serums formulated to protect skin from razor irritation.',
      pillar4Title: 'Unrushed Addis Sanctuary',
      pillar4Desc:
        'Designed in dark architectural stone and warm brass tones so your grooming session becomes a genuine reset.',
      stylesEyebrow: 'Lookbook Selection',
      stylesTitle: 'Featured Hairstyles & Finishes',
      stylesSubtitle:
        'Explore sharp fades, sculpted Afro tapers, and executive cuts designed for lasting shape between visits.',
      viewFullGallery: 'Open Hairstyle Gallery',
      testimonialsEyebrow: 'Client Experience Showcase',
      testimonialsTitle: 'Guest Perspectives',
      testimonialsNotice:
        'Sample testimonials shown below for website demonstration purposes only.',
      ctaTitle: 'Reserve Your Chair at AURA HABESHA',
      ctaBody:
        'Schedule a tailored haircut, beard ritual, or full grooming session in Addis Ababa.',
      ctaButton: 'Request Demonstration Booking',
    },
    services: {
      eyebrow: 'Service Catalog',
      title: 'Precision Grooming & Care Menu',
      subtitle:
        'Comprehensive haircut, beard, facial, and complete grooming services curated for clean modern style.',
      demoNotice:
        'Demonstration Pricing Notice: Prices listed in Ethiopian Birr (ETB) are configurable sample rates until confirmed by AURA HABESHA.',
      allCategories: 'All Services',
      categories: {
        haircuts: 'Haircuts',
        beard: 'Beard Care',
        facial: 'Facial Care',
        grooming: 'Grooming',
      },
      minutes: 'min',
      etb: 'ETB',
      bookService: 'Book Service',
      emptyState: 'No services match this category.',
    },
    booking: {
      eyebrow: 'Appointment Reservation',
      title: 'Book Your Grooming Session',
      subtitle:
        'Choose your preferred treatment, date, and demonstration time slot below.',
      demoDisclaimer:
        'Demonstration Mode: Submitted bookings are saved locally in your browser (LocalStorage) and do not connect to a live salon scheduling server. Call +251993253633 to reach the salon directly.',
      stepService: '1. Select Treatment',
      stepSchedule: '2. Preferred Date & Time',
      stepDetails: '3. Guest Details',
      selectServiceLabel: 'Service',
      selectDateLabel: 'Preferred Date',
      selectTimeLabel: 'Available Demonstration Time',
      demoTimeNote: 'Demonstration slots for preview',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your full name',
      phoneLabel: 'Ethiopian Phone Number',
      phonePlaceholder: '+251 9X XXX XXXX or 09XXXXXXXX',
      phoneHint: 'Accepted formats: +2519XXXXXXXX or 09XXXXXXXX / 07XXXXXXXX',
      requestsLabel: 'Special Requests (Optional)',
      requestsPlaceholder: 'Preferred cut height, skin sensitivity, or beard notes...',
      summaryTitle: 'Booking Review',
      summaryService: 'Selected Service',
      summaryDate: 'Date',
      summaryTime: 'Time Slot',
      summaryPrice: 'Sample Price',
      summaryLocation: 'Studio Location',
      submitButton: 'Submit Demonstration Booking',
      directCallText: 'Prefer to speak directly? Call +251993253633',
      confirmedTitle: 'Demonstration Booking Saved',
      confirmedSubtitle:
        'Your sample appointment request has been recorded locally for review.',
      confirmedReference: 'Reference Code',
      confirmedDemoNote:
        'This confirmation reflects local browser storage only. For an actual appointment in Addis Ababa, please call +251993253633 or reach out via WhatsApp.',
      bookAnother: 'Make Another Request',
      savedBookingsTitle: 'Locally Saved Demonstration Requests',
      noSavedBookings: 'No demonstration bookings recorded yet.',
      validationError: 'Please complete your name, service, date, and time slot.',
      phoneError: 'Please enter a valid Ethiopian phone number (e.g. +251993253633 or 0911234567).',
    },
    gallery: {
      eyebrow: 'Visual Lookbook',
      title: 'Hairstyle & Grooming Gallery',
      subtitle:
        'Browse signature fades, classic tailoring, sculpted beards, and natural Afro finishes.',
      all: 'All Looks',
      categories: {
        'Modern Fades': 'Modern Fades',
        'Classic Cuts': 'Classic Cuts',
        'Beard Styles': 'Beard Styles',
        'Afro Hairstyles': 'Afro Hairstyles',
        'Professional Looks': 'Professional Looks',
        'Trending Hairstyles': 'Trending Hairstyles',
      },
      bookThisLook: 'Book This Look',
      close: 'Close',
      prev: 'Previous',
      next: 'Next',
    },
    about: {
      eyebrow: 'About AURA HABESHA',
      title: 'Crafted for Presence, Precision & Calm',
      subtitle:
        'Your Style. Your Confidence. Your Aura.',
      storyEyebrow: 'Brand Story',
      storyTitle: 'A Contemporary Men’s Grooming Studio in Addis Ababa',
      storyParagraph1:
        'AURA HABESHA (አውራ ሀበሻ) was envisioned to elevate men’s grooming in Addis Ababa into an intentional craft. Moving beyond rushed chair turns, the studio pairs refined architectural atmosphere with disciplined barbering and skincare care.',
      storyParagraph2:
        'Inspired by the timeless geometry of Ethiopian heritage and modern masculine minimalism, every detail—from consultation to hot towel finish—focuses on helping you step out looking composed and feeling confident.',
      philosophyTitle: 'Our Grooming Philosophy',
      philosophy1Title: 'Precision Before Speed',
      philosophy1Desc:
        'Clean fades, balanced crowns, and symmetrical beard lines require unhurried focus and thoughtful proportion.',
      philosophy2Title: 'Personal Identity First',
      philosophy2Desc:
        'Rather than forcing one template on every guest, we tailor cuts and skincare to your natural hair texture and lifestyle.',
      philosophy3Title: 'Considered Atmosphere',
      philosophy3Desc:
        'Deep charcoal spaces, warm champagne accents, and attentive service designed to make grooming restorative.',
      standardsTitle: 'Studio Standards',
      standardsBody:
        'Every appointment prioritizes instrument hygiene, respectful hospitality, and transparent service guidance.',
    },
    contact: {
      eyebrow: 'Get in Touch',
      title: 'Visit or Contact AURA HABESHA',
      subtitle:
        'Connect directly with our Addis Ababa studio desk by phone, WhatsApp, or message.',
      infoTitle: 'Studio Details',
      locationLabel: 'Location',
      locationNote: 'Addis Ababa, Ethiopia (Exact street address to be updated by the studio)',
      phoneLabel: 'Telephone',
      whatsappBtn: 'Message on WhatsApp',
      emailLabel: 'Email',
      hoursTitle: 'Configurable Opening Hours',
      hoursNote: 'Hours can be customized in the Admin Demonstration tab.',
      formTitle: 'Send a Message',
      formName: 'Your Name',
      formPhone: 'Phone Number',
      formEmail: 'Email (Optional)',
      formMessage: 'Your Inquiry',
      formSubmit: 'Send Inquiry',
      formSuccessTitle: 'Inquiry Recorded Locally',
      formSuccessBody:
        'Thank you for reaching out. For immediate scheduling in Addis Ababa, please call +251993253633 or message via WhatsApp.',
      mapTitle: 'Addis Ababa Studio Area',
      mapOpenLink: 'Open Addis Ababa in Google Maps',
    },
    developer: {
      eyebrow: 'Meet the Developer',
      title: 'Nahom Debebe',
      role: 'Full-Stack Web Developer',
      brand: 'RAMODA TECHNOLOGIES',
      intro:
        'Designed and developed by Nahom Debebe, a software developer passionate about creating modern digital experiences, premium interfaces and practical web applications.',
      expertiseLabel: 'Core Technical Expertise',
      portfolioBtn: 'Visit Portfolio',
      githubBtn: 'GitHub Profile',
      emailBtn: 'Email Developer',
    },
    admin: {
      eyebrow: 'Admin Demonstration',
      title: 'Studio Management Workspace',
      warningBanner:
        'Demonstration Interface Only — All edits and bookings persist locally in browser LocalStorage. This interface is not secured production authentication.',
      tabs: {
        services: 'Services & Prices',
        bookings: 'Demonstration Bookings',
        gallery: 'Gallery Manager',
        settings: 'Contact & Hours',
      },
      addServiceTitle: 'Add New Service',
      saveChanges: 'Save Changes',
      add: 'Add',
      edit: 'Edit',
      delete: 'Delete',
      cancel: 'Cancel',
      resetDemo: 'Reset All Demo Data',
      resetConfirm: 'Restore default services, gallery, settings, and clear demo bookings?',
      bookingsEmpty: 'No demonstration booking requests have been submitted yet.',
      statusLabels: {
        pending: 'Pending',
        confirmed: 'Confirmed',
        completed: 'Completed',
        cancelled: 'Cancelled',
      },
    },
    footer: {
      navigation: 'Navigation',
      contactTitle: 'Studio Contact',
      hoursTitle: 'Hours',
      craftedBy: 'Crafted by Nahom Debebe | RAMODA TECHNOLOGIES',
      rights: 'AURA HABESHA · Addis Ababa, Ethiopia',
    },
  },
  am: {
    brand: {
      name: 'AURA HABESHA',
      amharicName: 'አውራ ሀበሻ',
      tagline: 'የእርስዎ ስታይል። የእርስዎ በራስ መተማመን። የእርስዎ አውራ።',
      category: 'የወንዶች የውበት እና ግሩሚንግ ስቱዲዮ',
      location: 'አዲስ አበባ፣ ኢትዮጵያ',
    },
    nav: {
      home: 'መነሻ',
      services: 'አገልግሎቶች',
      gallery: 'ጋለሪ',
      about: 'ስለ እኛ',
      contact: 'ያግኙን',
      admin: 'አስተዳደር',
      bookNow: 'ቀጠሮ ይያዙ',
      languageName: 'አማርኛ',
      switchLabel: 'English',
    },
    hero: {
      eyebrow: 'አዲስ አበባ · የወንዶች ውበት ስቱዲዮ',
      headline: 'ጥርት ብለው ይታዩ። ልዩ ስሜት ይሰማዎት።',
      supporting:
        'በአውራ ሀበሻ ዘመናዊ የወንዶች የፀጉር አቆራረጥ፣ የባለሙያ የጢም ውበት እና የተሟላ የግል እንክብካቤን ያግኙ።',
      bookBtn: 'ቀጠሮ ይያዙ',
      exploreBtn: 'አገልግሎቶችን ይመልከቱ',
      callLabel: 'የቀጠሮ መስመር',
    },
    home: {
      featuredEyebrow: 'የተመረጡ አገልግሎቶች',
      featuredTitle: 'ልዩ የውበት አገልግሎቶች',
      featuredSubtitle:
        'ለዘመናዊ ኢትዮጵያዊ ወንድ የተዘጋጁ ትክክለኛ የፀጉር ቆረጣዎች፣ የሞቀ ፎጣ የጢም እንክብካቤ እና የፊት ቆዳ ሕክምና።',
      viewAllServices: 'ሁሉንም 18 አገልግሎቶች ይመልከቱ',
      demoPriceBadge: 'የናሙና ዋጋ በብር (ETB) — በስቱዲዮው እስኪረጋገጥ ድረስ',
      experienceEyebrow: 'ለምን አውራ ሀበሻን ይመርጣሉ',
      experienceTitle: 'ዘመናዊ የባርበር ጥበብ ከኢትዮጵያዊ እንግዳ ተቀባይነት ጋር',
      experienceBody:
        'እያንዳንዱ ቀጠሮ ረጋ ባለ ትኩረት፣ በባለሙያ ምክክር፣ በንፁህ መሳሪያዎች እና በተመረጡ የተፈጥሮ ውጤቶች ይከናወናል።',
      pillar1Title: 'የግል ምክክር',
      pillar1Desc:
        'እያንዳንዱ ቆረጣ ከፀጉርዎ ተፈጥሮ፣ ከፊት ቅርፅዎ እና ከምርጫዎ ጋር ተጣጥሞ ይጀመራል።',
      pillar2Title: 'ከፍተኛ የንጽህና ደረጃ',
      pillar2Desc:
        'ለእያንዳንዱ ደንበኛ የጸዱ መሳሪያዎች፣ ንፁህ የሞቁ ፎጣዎች እና አዲስ ምላጭ እንጠቀማለን።',
      pillar3Title: 'የቆዳ እና የጢም እንክብካቤ',
      pillar3Desc:
        'ከላጨት በኋላ ቆዳን የሚጠብቁ የሞቀ ፎጣ እና የተፈጥሮ ሴረም እንክብካቤዎች።',
      pillar4Title: 'ረጋ ያለ የአዲስ አበባ ስቱዲዮ',
      pillar4Desc:
        'ከዕለት ድካም የሚያርፉበት ምቹ፣ ዘመናዊ እና ውብ የሆነ የውበት ስቱዲዮ።',
      stylesEyebrow: 'የስታይል ምርጫዎች',
      stylesTitle: 'ተወዳጅ የፀጉር አቆራረጦች',
      stylesSubtitle:
        'ጥርት ያሉ ፌዶች፣ የአፍሮ ቴፐሮች እና መደበኛ የቢሮ ውበት ቅርፆችን ይመልከቱ።',
      viewFullGallery: 'ሙሉውን ጋለሪ ይክፈቱ',
      testimonialsEyebrow: 'የደንበኛ ተሞክሮ ማሳያ',
      testimonialsTitle: 'የእንግዶች ዕይታ',
      testimonialsNotice: 'ከታች የቀረቡት አስተያየቶች ለድረ-ገጽ ማሳያ የተዘጋጁ ናሙናዎች ብቻ ናቸው።',
      ctaTitle: 'በአውራ ሀበሻ ወንበርዎን ያስይዙ',
      ctaBody:
        'በአዲስ አበባ ለፀጉር ቆረጣ፣ ለጢም ውበት ወይም ለሙሉ ግሩሚንግ ዛሬውኑ ቀጠሮ ይጠይቁ።',
      ctaButton: 'የማሳያ ቀጠሮ ይጠይቁ',
    },
    services: {
      eyebrow: 'የአገልግሎት ዝርዝር',
      title: 'የፀጉር፣ የጢም እና የፊት እንክብካቤ ዝርዝር',
      subtitle:
        'ለንፁህ እና ዘመናዊ ገጽታ የተዘጋጁ የፀጉር ቆረጣ፣ የጢም ውበት እና የቆዳ እንክብካቤ አገልግሎቶች።',
      demoNotice:
        'የናሙና ዋጋ ማሳሰቢያ፡ በኢትዮጵያ ብር (ETB) የተቀመጡት ዋጋዎች በአውራ ሀበሻ እስኪረጋገጡ ድረስ ለማሳያ የቀረቡ ናቸው።',
      allCategories: 'ሁሉም አገልግሎቶች',
      categories: {
        haircuts: 'የፀጉር ቆረጣዎች',
        beard: 'የጢም እንክብካቤ',
        facial: 'የፊት እንክብካቤ',
        grooming: 'ግሩሚንግ',
      },
      minutes: 'ደቂቃ',
      etb: 'ብር',
      bookService: 'ይህንን ይያዙ',
      emptyState: 'በዚህ ምድብ ውስጥ አገልግሎት አልተገኘም።',
    },
    booking: {
      eyebrow: 'የቀጠሮ መመዝገቢያ',
      title: 'የውበት ቀጠሮዎን ያስይዙ',
      subtitle: 'አገልግሎት፣ ቀን እና የማሳያ ሰዓት ከታች ይምረጡ።',
      demoDisclaimer:
        'የማሳያ ሁኔታ፡ የተመዘገቡ ቀጠሮዎች በብራውዘርዎ (LocalStorage) ውስጥ ብቻ ይቀመጣሉ፤ ወደ ቀጥታ የሳሎን ሲስተም አይላኩም። በቀጥታ ለመደወል +251993253633 ይጠቀሙ።',
      stepService: '1. አገልግሎት ይምረጡ',
      stepSchedule: '2. ቀን እና ሰዓት ይምረጡ',
      stepDetails: '3. የግል መረጃ',
      selectServiceLabel: 'አገልግሎት',
      selectDateLabel: 'ተመራጭ ቀን',
      selectTimeLabel: 'የማሳያ ሰዓት',
      demoTimeNote: 'ለማሳያ የቀረቡ ሰዓቶች',
      nameLabel: 'ሙሉ ስም',
      namePlaceholder: 'ሙሉ ስምዎን ያስገቡ',
      phoneLabel: 'የኢትዮጵያ ስልክ ቁጥር',
      phonePlaceholder: '+251 9X XXX XXXX ወይም 09XXXXXXXX',
      phoneHint: 'ትክክለኛ ቅርፅ፡ +2519XXXXXXXX ወይም 09XXXXXXXX / 07XXXXXXXX',
      requestsLabel: 'ተጨማሪ ማሳሰቢያ (አማራጭ)',
      requestsPlaceholder: 'ስለ ፀጉር ርዝመት፣ ስለ ቆዳ ወይም ስለ ጢም ልዩ ፍላጎትዎ...',
      summaryTitle: 'የቀጠሮ ማጠቃለያ',
      summaryService: 'የተመረጠ አገልግሎት',
      summaryDate: 'ቀን',
      summaryTime: 'ሰዓት',
      summaryPrice: 'የናሙና ዋጋ',
      summaryLocation: 'ቦታ',
      submitButton: 'የማሳያ ቀጠሮውን ያረጋግጡ',
      directCallText: 'በቀጥታ መደወል ይፈልጋሉ? +251993253633',
      confirmedTitle: 'የማሳያ ቀጠሮ ተመዝግቧል',
      confirmedSubtitle: 'የቀጠሮ ጥያቄዎ በአካባቢያዊ ማስታወሻ (LocalStorage) ተቀምጧል።',
      confirmedReference: 'የማመሳከሪያ ቁጥር',
      confirmedDemoNote:
        'ይህ ማረጋገጫ ለማሳያ ብቻ በብራውዘርዎ የተቀመጠ ነው። ትክክለኛ ቀጠሮ ለማስያዝ በ +251993253633 ይደውሉ ወይም በዋትስአፕ ይላኩ።',
      bookAnother: 'ሌላ ቀጠሮ ይጠይቁ',
      savedBookingsTitle: 'በብራውዘር የተቀመጡ የማሳያ ቀጠሮዎች',
      noSavedBookings: 'እስካሁን የተመዘገበ የማሳያ ቀጠሮ የለም።',
      validationError: 'እባክዎ ስምዎን፣ አገልግሎት፣ ቀን እና ሰዓት በሙሉ ይምረጡ።',
      phoneError: 'እባክዎ ትክክለኛ የኢትዮጵያ ስልክ ቁጥር ያስገቡ (ለምሳሌ +251993253633 ወይም 0911234567)።',
    },
    gallery: {
      eyebrow: 'የስታይል ማዕከል',
      title: 'የፀጉር እና የጢም ስታይል ጋለሪ',
      subtitle: 'ዘመናዊ ፌዶችን፣ ክላሲክ ቆረጣዎችን፣ የጢም ቅርፆችን እና የአፍሮ ውበቶችን ይመልከቱ።',
      all: 'ሁሉም',
      categories: {
        'Modern Fades': 'ዘመናዊ ፌዶች',
        'Classic Cuts': 'ክላሲክ ቆረጣዎች',
        'Beard Styles': 'የጢም ስታይሎች',
        'Afro Hairstyles': 'የአፍሮ ስታይሎች',
        'Professional Looks': 'መደበኛ የቢሮ ውበት',
        'Trending Hairstyles': 'ተወዳጅ ስታይሎች',
      },
      bookThisLook: 'ይህንን ስታይል ይያዙ',
      close: 'ዝጋ',
      prev: 'ቀዳሚ',
      next: 'ቀጣይ',
    },
    about: {
      eyebrow: 'ስለ አውራ ሀበሻ',
      title: 'ለጥራት፣ ለትክክለኛነት እና ለእርጋታ የተገነባ',
      subtitle: 'የእርስዎ ስታይል። የእርስዎ በራስ መተማመን። የእርስዎ አውራ።',
      storyEyebrow: 'የብራንድ ታሪክ',
      storyTitle: 'በአዲስ አበባ ዘመናዊ የወንዶች የውበት ስቱዲዮ',
      storyParagraph1:
        'አውራ ሀበሻ (AURA HABESHA) በአዲስ አበባ የወንዶችን የውበት እንክብካቤ ወደ ላቀ ደረጃ ለማድረስ የተቋቋመ ስቱዲዮ ነው። ከተለመደው ፈጣን ቆረጣ ባለፈ ረጋ ያለ ድባብን ከባለሙያ የፀጉር እና የቆዳ እንክብካቤ ጋር ያጣምራል።',
      storyParagraph2:
        'ከኢትዮጵያዊ የጥበብ ውበት እና ከዘመናዊ ቀላልነት በመነሳት እያንዳንዱ እንግዳ በራስ መተማመን እና ጥርት ያለ ገጽታ ይዞ እንዲወጣ እናደርጋለን።',
      philosophyTitle: 'የእኛ የግሩሚንግ ፍልስፍና',
      philosophy1Title: 'ከፍጥነት በፊት ትክክለኛነት',
      philosophy1Desc:
        'ጥርት ያለ ፌድ እና ሚዛናዊ የጢም ቅርፅ ረጋ ያለ ትኩረት እና ጥንቃቄ ይጠይቃሉ።',
      philosophy2Title: 'የግል ማንነት',
      philosophy2Desc:
        'ለእያንዳንዱ እንግዳ ከተፈጥሮ የፀጉር ባህሪው እና ከአኗኗሩ ጋር የሚስማማ አሰራር እናዘጋጃለን።',
      philosophy3Title: 'ምቹ እና ውብ ከባቢ',
      philosophy3Desc:
        'በጥቁር እና በሻምፓኝ ወርቅ ቀለማት የተዋበ ረጋ ያለ የስቱዲዮ ድባብ።',
      standardsTitle: 'የስቱዲዮ ደረጃዎች',
      standardsBody:
        'እያንዳንዱ አገልግሎት የመሳሪያ ንጽህናን፣ ክብር የተሞላበት መስተንግዶን እና ግልጽ ምክክርን ቅድሚያ ይሰጣል።',
    },
    contact: {
      eyebrow: 'ያግኙን',
      title: 'አውራ ሀበሻን ያግኙ',
      subtitle: 'በስልክ፣ በዋትስአፕ ወይም በመልዕክት ከአዲስ አበባ ስቱዲዮአችን ጋር ይገናኙ።',
      infoTitle: 'የስቱዲዮ መረጃ',
      locationLabel: 'አድራሻ',
      locationNote: 'አዲስ አበባ፣ ኢትዮጵያ (ዝርዝር የመንገድ አድራሻ በስቱዲዮው ይዘመናል)',
      phoneLabel: 'ስልክ',
      whatsappBtn: 'በዋትስአፕ ያነጋግሩን',
      emailLabel: 'ኢሜይል',
      hoursTitle: 'የሥራ ሰዓታት',
      hoursNote: 'ሰዓታቱ በአስተዳደር ማሳያ ገጽ ሊስተካከሉ ይችላሉ።',
      formTitle: 'መልዕክት ይላኩ',
      formName: 'ስምዎ',
      formPhone: 'ስልክ ቁጥር',
      formEmail: 'ኢሜይል (አማራጭ)',
      formMessage: 'መልዕክትዎ',
      formSubmit: 'መልዕክት ይላኩ',
      formSuccessTitle: 'መልዕክትዎ በማሳያ ተቀምጧል',
      formSuccessBody:
        'ስለጻፉልን እናመሰግናለን። በአዲስ አበባ ፈጣን ምላሽ ለማግኘት በ +251993253633 ይደውሉ ወይም ዋትስአፕ ይጠቀሙ።',
      mapTitle: 'የአዲስ አበባ ካርታ',
      mapOpenLink: 'አዲስ አበባን በ Google Maps ይክፈቱ',
    },
    developer: {
      eyebrow: 'ዲቨሎፐሩን ይተዋወቁ',
      title: 'ናሆም ደበበ (Nahom Debebe)',
      role: 'ፉል-ስታክ ዌብ ዲቨሎፐር',
      brand: 'RAMODA TECHNOLOGIES',
      intro:
        'ዘመናዊ ዲጂታል ተሞክሮዎችን፣ ጥራት ያላቸውን ኢንተርፌሶች እና ተግባራዊ የዌብ አፕሊኬሽኖችን በመፍጠር በሚተጋው ሶፍትዌር ዲቨሎፐር ናሆም ደበበ የተነደፈ እና የበለፀገ።',
      expertiseLabel: 'ዋና የቴክኖሎጂ ክህሎቶች',
      portfolioBtn: 'ፖርትፎሊዮ ይመልከቱ',
      githubBtn: 'GitHub ገጽ',
      emailBtn: 'ኢሜይል ይላኩ',
    },
    admin: {
      eyebrow: 'የአስተዳደር ማሳያ',
      title: 'የስቱዲዮ ማስተዳደሪያ ገጽ',
      warningBanner:
        'የማሳያ ገጽ ብቻ — ሁሉም ለውጦች እና ቀጠሮዎች በብራውዘር LocalStorage ውስጥ ብቻ ይቀመጣሉ። ይህ ደህንነቱ የተጠበቀ የምርት ማረጋገጫ አይደለም።',
      tabs: {
        services: 'አገልግሎቶች እና ዋጋ',
        bookings: 'የማሳያ ቀጠሮዎች',
        gallery: 'የጋለሪ ማስተዳደሪያ',
        settings: 'ስልክ እና ሰዓታት',
      },
      addServiceTitle: 'አዲስ አገልግሎት ጨምር',
      saveChanges: 'ለውጦችን አስቀምጥ',
      add: 'ጨምር',
      edit: 'አስተካክል',
      delete: 'አጥፋ',
      cancel: 'ተው',
      resetDemo: 'ሁሉንም ዳታ ወደ መጀመሪያው መልስ',
      resetConfirm: 'ነባሪ አገልግሎቶችን፣ ጋለሪን እና መረጃዎችን መመለስ ይፈልጋሉ?',
      bookingsEmpty: 'እስካሁን የተመዘገበ የማሳያ ቀጠሮ የለም።',
      statusLabels: {
        pending: 'በመጠባበቅ ላይ',
        confirmed: 'የተረጋገጠ',
        completed: 'የተጠናቀቀ',
        cancelled: 'የተሰረዘ',
      },
    },
    footer: {
      navigation: 'ገጾች',
      contactTitle: 'የስቱዲዮ አድራሻ',
      hoursTitle: 'የሥራ ሰዓት',
      craftedBy: 'Crafted by Nahom Debebe | RAMODA TECHNOLOGIES',
      rights: 'አውራ ሀበሻ · አዲስ አበባ፣ ኢትዮጵያ',
    },
  },
};
