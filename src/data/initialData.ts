import {
  GalleryItem,
  SalonService,
  SalonSettings,
  SampleTestimonial,
} from '../types/salon';

export const STUDIO_ASSETS = {
  heroSalon: '/src/assets/images/hero_aura_salon_1797017108351.jpg',
  skinFade: '/src/assets/images/haircut_skin_fade_1797017108192.jpg',
  beardHotTowel: '/src/assets/images/beard_hot_towel_1797017109505.jpg',
  facialSkincare: '/src/assets/images/facial_skincare_1797017109198.jpg',
  afroStyle: '/src/assets/images/afro_classic_style_1797017109029.jpg',
  developerPortrait: '/src/assets/images/developer_nahom_1797017109619.jpg',
} as const;

export const DEMO_TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
  '06:30 PM',
  '08:00 PM',
] as const;

export const INITIAL_SERVICES: SalonService[] = [
  // HAIRCUTS
  {
    id: 'classic-haircut',
    category: 'haircuts',
    nameEn: 'Classic Haircut',
    nameAm: 'ክላሲክ የፀጉር ቆረጣ',
    descriptionEn:
      'Timeless scissor and clipper tailoring calibrated to your head shape, natural texture, and daily styling preference.',
    descriptionAm:
      'ከራስ ቅርፅዎ እና ከተፈጥሮ የፀጉር ባህሪዎ ጋር የተጣጣመ ዘመን የማይሽረው ትክክለኛ የፀጉር ቆረጣ።',
    priceEtb: 650,
    durationMin: 40,
    featured: false,
    imageUrl: STUDIO_ASSETS.afroStyle,
  },
  {
    id: 'modern-fade',
    category: 'haircuts',
    nameEn: 'Modern Fade',
    nameAm: 'ዘመናዊ ፌድ',
    descriptionEn:
      'Seamless graduated blend with crisp temple definition and textured crown work for an effortless contemporary silhouette.',
    descriptionAm:
      'ጥርት ያለ የጠርዝ መስመር እና ለስላሳ ሽግግር ያለው ዘመናዊ የፌድ አቆራረጥ።',
    priceEtb: 750,
    durationMin: 45,
    featured: true,
    imageUrl: STUDIO_ASSETS.skinFade,
  },
  {
    id: 'skin-fade',
    category: 'haircuts',
    nameEn: 'Skin Fade',
    nameAm: 'ስኪን ፌድ',
    descriptionEn:
      'Precision zero-gap foil transition blended cleanly into your top length with razor-sharp hairline detailing.',
    descriptionAm:
      'ከቆዳ ጋር በሚዋሃድ ጥቃቅን ሽግግር እና በሰላ መስመር የሚዘጋጅ የላቀ ስኪን ፌድ።',
    priceEtb: 850,
    durationMin: 50,
    featured: true,
    imageUrl: STUDIO_ASSETS.skinFade,
  },
  {
    id: 'taper-fade',
    category: 'haircuts',
    nameEn: 'Taper Fade',
    nameAm: 'ቴፐር ፌድ',
    descriptionEn:
      'Refined temple and nape graduation that preserves natural volume while maintaining sharp edges around the ear and neck.',
    descriptionAm:
      'የፀጉርዎን ተፈጥሯዊ ውፍረት ጠብቆ የጎንና የኋላ ጠርዞችን የሚያስውብ ቴፐር ፌድ።',
    priceEtb: 750,
    durationMin: 45,
    featured: false,
    imageUrl: STUDIO_ASSETS.afroStyle,
  },
  {
    id: 'buzz-cut',
    category: 'haircuts',
    nameEn: 'Buzz Cut',
    nameAm: 'ባዝ ከት',
    descriptionEn:
      'Uniform, architectural short cut finished with a precise perimeter line-up and soothing scalp tonic.',
    descriptionAm:
      'ጥርት ያለ የጠርዝ ማስተካከያ እና የራስ ቆዳ እንክብካቤን ያካተተ እኩል አጭር ቆረጣ።',
    priceEtb: 500,
    durationMin: 30,
    featured: false,
    imageUrl: STUDIO_ASSETS.skinFade,
  },
  {
    id: 'premium-hair-styling',
    category: 'haircuts',
    nameEn: 'Premium Hair Styling',
    nameAm: 'ልዩ የፀጉር ስታይሊንግ',
    descriptionEn:
      'Editorial blow-dry, curl or wave definition, and luxury matte or satin pomade finishing tailored for events.',
    descriptionAm:
      'ለልዩ ዝግጅቶች እና ለዕለት ተዕለት ውበት የሚዘጋጅ የባለሙያ የፀጉር አሰራር እና ውበት ማስጌጫ።',
    priceEtb: 900,
    durationMin: 45,
    featured: false,
    imageUrl: STUDIO_ASSETS.afroStyle,
  },

  // BEARD CARE
  {
    id: 'beard-trimming',
    category: 'beard',
    nameEn: 'Beard Trimming',
    nameAm: 'የጢም ማሳጠር',
    descriptionEn:
      'Balanced length reduction and stray-hair cleanup finished with conditioning botanical beard oil.',
    descriptionAm:
      'ሚዛናዊ የጢም መጠን ማስተካከል እና ተፈጥሯዊ የጢም ዘይት እንክብካቤ።',
    priceEtb: 450,
    durationMin: 25,
    featured: false,
    imageUrl: STUDIO_ASSETS.beardHotTowel,
  },
  {
    id: 'beard-shaping',
    category: 'beard',
    nameEn: 'Beard Shaping',
    nameAm: 'የጢም ቅርፅ ማውጣት',
    descriptionEn:
      'Detailed cheek-line and jawline sculpting designed to sharpen facial symmetry and complement your haircut.',
    descriptionAm:
      'የፊትዎን ቅርፅ የሚያጎላ ትክክለኛ የጉንጭ እና የአገጭ መስመር ቅርፅ ማውጣት።',
    priceEtb: 550,
    durationMin: 30,
    featured: false,
    imageUrl: STUDIO_ASSETS.beardHotTowel,
  },
  {
    id: 'beard-styling',
    category: 'beard',
    nameEn: 'Beard Styling',
    nameAm: 'የጢም ስታይሊንግ',
    descriptionEn:
      'Sculpted grooming with warm balm infusion, brush alignment, and subtle sheen for fuller, softer texture.',
    descriptionAm:
      'ጢምዎን የሚያለሰልስ እና ሙሉ ውበት የሚሰጥ ልዩ ቅባት እና የማስዋብ አገልግሎት።',
    priceEtb: 600,
    durationMin: 35,
    featured: false,
    imageUrl: STUDIO_ASSETS.skinFade,
  },
  {
    id: 'hot-towel-shave',
    category: 'beard',
    nameEn: 'Hot Towel Shave',
    nameAm: 'የሞቀ ፎጣ ላጨት',
    descriptionEn:
      'Traditional steam-infused essential oil towels, rich lather, precision straight-razor shave, and cooling alum finish.',
    descriptionAm:
      'በሞቀ እንፋሎት ፎጣ፣ በለስላሳ አረፋ እና በጥንቃቄ በሚከናወን ልዩ የላጨት ሥነ-ሥርዓት።',
    priceEtb: 800,
    durationMin: 40,
    featured: true,
    imageUrl: STUDIO_ASSETS.beardHotTowel,
  },

  // FACIAL CARE
  {
    id: 'mens-facial-treatment',
    category: 'facial',
    nameEn: "Men's Facial Treatment",
    nameAm: 'የወንዶች የፊት እንክብካቤ',
    descriptionEn:
      'Restorative multi-step facial tailored for men’s skin, combining gentle exfoliation, hydration mask, and tone balance.',
    descriptionAm:
      'የወንዶችን ቆዳ የሚያድስ፣ የሚያጸዳ እና እርጥበት የሚሰጥ የተሟላ የፊት እንክብካቤ።',
    priceEtb: 1400,
    durationMin: 50,
    featured: true,
    imageUrl: STUDIO_ASSETS.facialSkincare,
  },
  {
    id: 'deep-cleansing',
    category: 'facial',
    nameEn: 'Deep Cleansing',
    nameAm: 'ጥልቅ የፊት ጽዳት',
    descriptionEn:
      'Steam-assisted pore purification and charcoal botanical extraction to clear urban impurities and refresh dull skin.',
    descriptionAm:
      'የቆዳ ቀዳዳዎችን በእንፋሎት እና በተፈጥሮ ማጽጃዎች በጥልቀት የሚያጸዳ አገልግሎት።',
    priceEtb: 1200,
    durationMin: 45,
    featured: false,
    imageUrl: STUDIO_ASSETS.facialSkincare,
  },
  {
    id: 'skin-care',
    category: 'facial',
    nameEn: 'Skin Care',
    nameAm: 'የቆዳ እንክብካቤ',
    descriptionEn:
      'Targeted hydration and barrier-repair serum ritual formulated to soothe razor irritation and restore natural radiance.',
    descriptionAm:
      'ከላጨት በኋላ የሚፈጠር መቆጣትን የሚያስታግስ እና የቆዳ ብርሃንን የሚመልስ እንክብካቤ።',
    priceEtb: 1100,
    durationMin: 40,
    featured: false,
    imageUrl: STUDIO_ASSETS.facialSkincare,
  },
  {
    id: 'facial-massage',
    category: 'facial',
    nameEn: 'Facial Massage',
    nameAm: 'የፊት ማሳጅ',
    descriptionEn:
      'Tension-releasing acupressure and lymphatic facial massage with warm aromatic oils for calm focus and circulation.',
    descriptionAm:
      'ድካምን የሚያስወግድ እና የደም ዝውውርን የሚያሻሽል ዘና የሚያደርግ የፊት ማሳጅ።',
    priceEtb: 950,
    durationMin: 35,
    featured: false,
    imageUrl: STUDIO_ASSETS.facialSkincare,
  },

  // GROOMING
  {
    id: 'hair-washing',
    category: 'grooming',
    nameEn: 'Hair Washing',
    nameAm: 'የፀጉር እጥበት',
    descriptionEn:
      'Invigorating warm cleanse with sulfate-free botanical shampoo and a relaxing pressure-point scalp massage.',
    descriptionAm:
      'በተፈጥሯዊ ሻምፖ እና ዘና በሚያደርግ የራስ ቆዳ ማሳጅ የታጀበ የፀጉር እጥበት።',
    priceEtb: 350,
    durationMin: 20,
    featured: false,
    imageUrl: STUDIO_ASSETS.heroSalon,
  },
  {
    id: 'hair-treatment',
    category: 'grooming',
    nameEn: 'Hair Treatment',
    nameAm: 'የፀጉር ሕክምና እና ማለስለሻ',
    descriptionEn:
      'Deep moisture and protein infusion designed to strengthen natural curls, coils, and dry scalp texture.',
    descriptionAm:
      'የፀጉርን ጥንካሬ እና ለስላሳነት የሚመልስ ጥልቅ የእርጥበት እና የንጥረ-ነገር እንክብካቤ።',
    priceEtb: 900,
    durationMin: 40,
    featured: false,
    imageUrl: STUDIO_ASSETS.afroStyle,
  },
  {
    id: 'grooming-hair-styling',
    category: 'grooming',
    nameEn: 'Hair Styling',
    nameAm: 'የፀጉር ማስጌጥ',
    descriptionEn:
      'Clean finish styling using lightweight holding clay, curl sponge definition, or brushed executive polish.',
    descriptionAm:
      'ለስራ ወይም ለልዩ ፕሮግራም የሚሆን ንፁህ እና ዘመናዊ የፀጉር አሰራር ማስተካከያ።',
    priceEtb: 550,
    durationMin: 25,
    featured: false,
    imageUrl: STUDIO_ASSETS.skinFade,
  },
  {
    id: 'complete-grooming-package',
    category: 'grooming',
    nameEn: 'Complete Grooming Package',
    nameAm: 'ሙሉ የውበት እና ግሩሚንግ ፓኬጅ',
    descriptionEn:
      'The signature AURA HABESHA ritual: precision haircut, hot towel beard sculpting, relaxing hair wash, and restorative facial treatment.',
    descriptionAm:
      'የአውራ ሀበሻ ልዩ ሙሉ አገልግሎት፤ የፀጉር ቆረጣ፣ የሞቀ ፎጣ የጢም ማስተካከያ፣ እጥበት እና የፊት እንክብካቤን ያካትታል።',
    priceEtb: 2800,
    durationMin: 110,
    featured: true,
    imageUrl: STUDIO_ASSETS.heroSalon,
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    titleEn: 'Architectural Skin Fade & Sculpted Beard',
    titleAm: 'ዘመናዊ ስኪን ፌድ እና የተስተካከለ ጢም',
    category: 'Modern Fades',
    captionEn: 'Zero-gap transition paired with razor-defined cheek geometry.',
    captionAm: 'ከቆዳ ጋር የተዋሃደ ስኪን ፌድ እና ጥርት ያለ የጢም መስመር።',
    imageUrl: STUDIO_ASSETS.skinFade,
    imageFocus: 'object-top',
    aspectClass: 'tall',
  },
  {
    id: 'gal-2',
    titleEn: 'Sculpted Crown Afro Taper',
    titleAm: 'ዘመናዊ የአፍሮ ቴፐር ቅርፅ',
    category: 'Afro Hairstyles',
    captionEn: 'Natural textured crown balanced by clean temple tapering.',
    captionAm: 'ተፈጥሯዊ የአፍሮ ውበትን ከጥርት ያለ ቴፐር ጋር ያጣመረ።',
    imageUrl: STUDIO_ASSETS.afroStyle,
    imageFocus: 'object-top',
    aspectClass: 'tall',
  },
  {
    id: 'gal-3',
    titleEn: 'Hot Towel Straight-Razor Ritual',
    titleAm: 'የሞቀ ፎጣ እና የጢም ማስዋብ ሥነ-ሥርዓት',
    category: 'Beard Styles',
    captionEn: 'Steamed linen relaxation and precision jawline detailing.',
    captionAm: 'በሞቀ ፎጣ የታገዘ ጥንቃቄ የተሞላበት የጢም ማስተካከያ።',
    imageUrl: STUDIO_ASSETS.beardHotTowel,
    imageFocus: 'object-center',
    aspectClass: 'wide',
  },
  {
    id: 'gal-4',
    titleEn: 'Executive Studio Polish',
    titleAm: 'ለስራ እና ለመደበኛ ፕሮግራም የሚሆን ውበት',
    category: 'Professional Looks',
    captionEn: 'Sharp silhouette crafted for boardrooms and evening events.',
    captionAm: 'ለቢሮ እና ለልዩ መደበኛ ዝግጅቶች የተዘጋጀ ንፁህ ገጽታ።',
    imageUrl: STUDIO_ASSETS.skinFade,
    imageFocus: 'object-center',
    aspectClass: 'square',
  },
  {
    id: 'gal-5',
    titleEn: 'Heritage Classic Taper',
    titleAm: 'ክላሲክ የፀጉር ቅርፅ',
    category: 'Classic Cuts',
    captionEn: 'Timeless symmetry honoring clean Ethiopian masculine elegance.',
    captionAm: 'ዘመን የማይሽረው የኢትዮጵያዊ ወንድ ንፁህ እና ግርማ ሞገስ ያለው አቆራረጥ።',
    imageUrl: STUDIO_ASSETS.afroStyle,
    imageFocus: 'object-center',
    aspectClass: 'square',
  },
  {
    id: 'gal-6',
    titleEn: 'Botanical Skin & Grooming Suite',
    titleAm: 'ዘመናዊ የፊት እና የቆዳ እንክብካቤ',
    category: 'Trending Hairstyles',
    captionEn: 'Complete look refinement pairing crisp cuts with radiant skin.',
    captionAm: 'ንፁህ የፀጉር አቆራረጥን ከጤናማ የፊት ቆዳ ጋር የሚያጣምር ዘመናዊ ውበት።',
    imageUrl: STUDIO_ASSETS.facialSkincare,
    imageFocus: 'object-center',
    aspectClass: 'wide',
  },
];

export const INITIAL_SETTINGS: SalonSettings = {
  businessName: 'AURA HABESHA',
  amharicName: 'አውራ ሀበሻ',
  locationEn: 'Addis Ababa, Ethiopia',
  locationAm: 'አዲስ አበባ፣ ኢትዮጵያ',
  phone: '+251993253633',
  whatsappNumber: '251993253633',
  email: 'concierge@aurahabesha.et',
  openingHours: [
    {
      id: 'mon-fri',
      daysEn: 'Monday – Friday',
      daysAm: 'ሰኞ – ዓርብ',
      hoursEn: '09:00 AM – 09:00 PM',
      hoursAm: 'ጠዋት 3:00 – ምሽት 3:00 (09:00 – 21:00)',
    },
    {
      id: 'sat',
      daysEn: 'Saturday',
      daysAm: 'ቅዳሜ',
      hoursEn: '08:30 AM – 09:30 PM',
      hoursAm: 'ጠዋት 2:30 – ምሽት 3:30 (08:30 – 21:30)',
    },
    {
      id: 'sun',
      daysEn: 'Sunday',
      daysAm: 'እሁድ',
      hoursEn: '10:00 AM – 07:00 PM',
      hoursAm: 'ጠዋት 4:00 – ምሽት 1:00 (10:00 – 19:00)',
    },
  ],
  developerGithub: 'https://github.com/nahomdebebe',
  developerEmail: 'contact@ramodatechnologies.com',
};

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    sampleLabelEn: 'Sample Testimonial · Demonstration',
    sampleLabelAm: 'የናሙና አስተያየት · ለማሳያ የቀረበ',
    clientLabelEn: 'Sample Client Profile A — Addis Ababa',
    clientLabelAm: 'የናሙና ደንበኛ ሀ — አዲስ አበባ',
    serviceEn: 'Skin Fade & Hot Towel Shave',
    serviceAm: 'ስኪን ፌድ እና የሞቀ ፎጣ ላጨት',
    quoteEn:
      '“Calm atmosphere, meticulous fade lines, and a hot towel finish that makes every appointment feel unhurried and restorative.”',
    quoteAm:
      '“ረጋ ያለ ድባብ፣ ጥርት ያለ የፌድ አቆራረጥ እና ዘና የሚያደርግ የሞቀ ፎጣ እንክብካቤ ልዩ ስሜት ይሰጣል።”',
  },
  {
    id: 'sample-2',
    sampleLabelEn: 'Sample Testimonial · Demonstration',
    sampleLabelAm: 'የናሙና አስተያየት · ለማሳያ የቀረበ',
    clientLabelEn: 'Sample Client Profile B — Addis Ababa',
    clientLabelAm: 'የናሙና ደንበኛ ለ — አዲስ አበባ',
    serviceEn: 'Complete Grooming Package',
    serviceAm: 'ሙሉ የውበት እና ግሩሚንግ ፓኬጅ',
    quoteEn:
      '“From the scalp wash to the facial care and beard sculpting, every detail feels intentional, hygienic, and tailored for modern Ethiopian style.”',
    quoteAm:
      '“ከፀጉር እጥበት እስከ ፊት እንክብካቤ እና የጢም ማስተካከያ ድረስ ሁሉም ነገር በንጽህና እና በጥራት የተዘጋጀ ነው።”',
  },
  {
    id: 'sample-3',
    sampleLabelEn: 'Sample Testimonial · Demonstration',
    sampleLabelAm: 'የናሙና አስተያየት · ለማሳያ የቀረበ',
    clientLabelEn: 'Sample Client Profile C — Addis Ababa',
    clientLabelAm: 'የናሙና ደንበኛ ሐ — አዲስ አበባ',
    serviceEn: "Afro Taper & Men's Facial Treatment",
    serviceAm: 'አፍሮ ቴፐር እና የወንዶች የፊት እንክብካቤ',
    quoteEn:
      '“The barbers take time to consult on hair texture and facial symmetry before starting. Subtle luxury without pretension.”',
    quoteAm:
      '“ባለሙያዎቹ ከመጀመራቸው በፊት የፀጉርዎን ባህሪ እና ቅርፅ በሚገባ ያማክራሉ። ቀላል ግን የላቀ የቅንጦት አገልግሎት።”',
  },
];
