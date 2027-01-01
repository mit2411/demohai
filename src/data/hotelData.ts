export interface RoomCategory {
  id: string;
  name: string;
  category: 'Garden Courtyard' | 'Ocean View' | 'Private Villas';
  tagline: string;
  description: string;
  pricePerNight: number;
  sizeSqFt: number;
  bedConfig: string;
  maxGuests: number;
  viewOrientation: string;
  image: string;
  imageAlt: string;
  amenities: string[];
  policyNote: string;
}

export interface HotelPackage {
  id: string;
  title: string;
  durationNights: number;
  savingsLabel: string;
  startingRate: number;
  summary: string;
  inclusions: string[];
  recommendedSuiteId: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Architecture' | 'Suites' | 'Wellness & Dining';
  caption: string;
  image: string;
  alt: string;
  spanClass: string;
}

export interface Testimonial {
  id: string;
  guestName: string;
  roleAndCity: string;
  suiteStayed: string;
  stayDate: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HOTEL_INFO = {
  brandName: 'Vespera House',
  locationLabel: 'Santa Barbara Coast, California',
  address: '1420 Shoreline Terrace, Santa Barbara, CA 93101',
  phoneDisplay: '+1 (805) 555-0194',
  whatsappNumber: '18055550194',
  email: 'concierge@vesperahouse.example',
  checkInTime: '3:00 PM',
  checkOutTime: '12:00 PM',
  coordinates: {
    lat: 34.4133,
    lng: -119.6855,
  },
  heroImage: '/src/assets/images/hero_vespera_pavilion_1798789495010.jpg',
  thermalImage: '/src/assets/images/amenity_thermal_spa_1798789496367.jpg',
  diningImage: '/src/assets/images/amenity_coastal_dining_1798789495815.jpg',
};

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'courtyard-studio',
    name: 'Courtyard Studio',
    category: 'Garden Courtyard',
    tagline: 'Ground-level sanctuary opening directly onto century-old olive trees.',
    description:
      'Designed with hand-troweled limewash walls, pale European oak joinery, and bronze French doors that fold open to a sunlit private garden terrace.',
    pricePerNight: 480,
    sizeSqFt: 485,
    bedConfig: '1 California King Bed',
    maxGuests: 2,
    viewOrientation: 'Olive Courtyard & Fountain',
    image: '/src/assets/images/room_courtyard_studio_1798789495187.jpg',
    imageAlt: 'Courtyard Studio suite with oak bed, Belgian linen, and open doors to an olive courtyard',
    amenities: [
      'Private landscaped patio with café table',
      'Belgian flax linen bedding & down-alternative pillows',
      'Walk-in limestone rain shower',
      'Complimentary morning thermal bathhouse access',
      'Artisanal minibar & Chemex pour-over coffee bar',
      'Radiant heated concrete floors',
    ],
    policyNote: 'Flexible modification up to 72 hours prior to arrival. Daily housekeeping included.',
  },
  {
    id: 'coastal-terrace-loft',
    name: 'Coastal Terrace Loft',
    category: 'Ocean View',
    tagline: 'Expansive Pacific horizon views framed by retractable bronze glazing.',
    description:
      'Perched on the upper limestone ridge, the Coastal Terrace Loft pairs a separate parlor lounge with a deep oceanfront loggia built for golden-hour dining.',
    pricePerNight: 690,
    sizeSqFt: 680,
    bedConfig: '1 King Bed + Lounge Daybed',
    maxGuests: 3,
    viewOrientation: 'Unobstructed Pacific Horizon',
    image: '/src/assets/images/room_ocean_loft_1798789495226.jpg',
    imageAlt: 'Coastal Terrace Loft living area with travertine coffee table and ocean-view balcony',
    amenities: [
      '180-degree Pacific Ocean wraparound terrace',
      'Tailored bouclé parlor sofa & travertine lounge table',
      'Double vanity bath with deep soaking tub',
      'Priority evening reservation at Solis Hearth',
      'Complimentary valet & EV destination charging',
      'Bang & Olufsen spatial acoustic speaker',
    ],
    policyNote: 'Includes complimentary coastal breakfast for two each morning.',
  },
  {
    id: 'canopy-bath-villa',
    name: 'Canopy Bath Villa',
    category: 'Private Villas',
    tagline: 'Vaulted timber ceilings and an architectural carved-stone soaking salon.',
    description:
      'Our signature freestanding ridge villa separates sleeping quarters and a serene wet-stone bathing pavilion with fluted architectural glass and private hillside views.',
    pricePerNight: 940,
    sizeSqFt: 920,
    bedConfig: '1 King Bed',
    maxGuests: 2,
    viewOrientation: 'Coastal Ridge & Cypress Grove',
    image: '/src/assets/images/room_canopy_villa_1798789495796.jpg',
    imageAlt: 'Canopy Bath Villa with vaulted timber beams and carved stone soaking tub behind fluted glass',
    amenities: [
      'Monolithic hand-carved travertine soaking tub',
      'Private outdoor cypress shower garden',
      'Vaulted Douglas fir ceiling & wood-burning hearth',
      'Two 60-minute thermal mineral massages per stay',
      'Dedicated host & bespoke pillow menu',
      'Private courtyard parking & direct spa corridor',
    ],
    policyNote: 'Includes private round-trip transfer from Santa Barbara Airport (SBA).',
  },
  {
    id: 'cliffside-residence',
    name: 'The Cliffside Residence',
    category: 'Private Villas',
    tagline: 'Two-bedroom oceanfront sanctuary with private plunge pool and dining loggia.',
    description:
      'Occupying the southernmost headland of Vespera House, this private residence spans two suites, a full chef pantry, and an infinity-edge terrace cantilevered above the tide.',
    pricePerNight: 1450,
    sizeSqFt: 1480,
    bedConfig: '2 King Bedrooms',
    maxGuests: 4,
    viewOrientation: 'Panoramic Coastline & Channel Islands',
    image: '/src/assets/images/hero_vespera_pavilion_1798789495010.jpg',
    imageAlt: 'The Cliffside Residence colonnade and infinity reflecting pool overlooking the ocean at sunset',
    amenities: [
      'Heated saltwater plunge pool & sun loungers',
      'Two en-suite marble & limestone bedrooms',
      'Private dining pergola for up to 8 guests',
      'Dedicated 24-hour butler & sommelier pairing',
      'Unlimited private thermal bathhouse after-hours access',
      'Custom welcome cellar selection',
    ],
    policyNote: 'Ideal for extended coastal stays and intimate celebrations. Custom itineraries available.',
  },
];

export const ARCHITECTURAL_PILLARS = [
  {
    index: '01.',
    title: 'Intimate 28-Suite Footprint',
    metric: '28 Suites · 4.2 Coastal Acres',
    description:
      'Zero crowded corridors or resort wristbands. Every suite opens directly to coastal air, olive groves, or private limestone terraces.',
  },
  {
    index: '02.',
    title: 'Geothermal Mineral Bathhouse',
    metric: '104°F Basalt Pools · Daily Access',
    description:
      'Our indoor-outdoor thermal sanctuary pairs lithium-rich warm mineral plunges with cold Pacific mist showers and cedar saunas.',
  },
  {
    index: '03.',
    title: 'Coastal Hearth & Cellar',
    metric: '75-Mile Local Sourcing',
    description:
      'Line-caught channel seafood, heirloom orchard produce, and small-lot Santa Ynez biodynamic wines prepared over white oak embers.',
  },
  {
    index: '04.',
    title: 'Human-First Private Concierge',
    metric: '15-Minute WhatsApp Response',
    description:
      'From private vineyard tastings to sunset sailing charters, a dedicated local host handles every detail before you land.',
  },
];

export const AMENITY_GROUPS = [
  {
    title: 'Thermal & Wellness',
    items: [
      'Skylit 104°F Basalt Mineral Pool',
      'Finnish Cedar Dry Sauna & Cold Plunge',
      'Botanical Sound & Breathwork Studio',
      'In-Villa Botanical Body Treatments',
    ],
  },
  {
    title: 'Culinary & Cellar',
    items: [
      'Solis Hearth Coastal Dining Terrace',
      'Complimentary Morning Baker’s Table',
      'Santa Ynez Reserve Wine Cellar',
      '24-Hour Private Suite Dining',
    ],
  },
  {
    title: 'Coastal Mobility',
    items: [
      'Complimentary Tokyobike Coastal Cruisers',
      'Private Tesla & Rivian Chauffeur Transfers',
      'High-Speed Level 2 EV Charging',
      'Guided Morning Coastal Bluff Walks',
    ],
  },
  {
    title: 'Work & Quiet Utility',
    items: [
      'Symmetric 1 Gbps Fiber Wi-Fi Property-Wide',
      'Private Acoustic Reading Library',
      'Same-Day Linen Press & Garment Care',
      'Dog-Friendly Ground Courtyard Suites',
    ],
  },
];

export const SPECIAL_PACKAGES: HotelPackage[] = [
  {
    id: 'coastal-renewal',
    title: 'Coastal Renewal Retreat',
    durationNights: 3,
    savingsLabel: 'Save 15% on 3+ Nights',
    startingRate: 1380,
    summary:
      'Three restorative nights designed around unhurried thermal bathing, guided breathwork, and botanical bodywork.',
    inclusions: [
      '3 nights in a Coastal Terrace Loft or Courtyard Studio',
      'Two 75-minute signature mineral stone massages',
      'Private twilight access to the Thermal Bathhouse',
      'Daily coastal breakfast & afternoon herbal tonic service',
    ],
    recommendedSuiteId: 'coastal-terrace-loft',
  },
  {
    id: 'hearth-vineyard',
    title: 'Hearth & Vineyard Table',
    durationNights: 2,
    durationLabel: '2 Nights',
    savingsLabel: 'Includes Tasting & Chauffeur',
    startingRate: 1520,
    summary:
      'A culinary weekend pairing a private Santa Ynez biodynamic cellar tour with our five-course oak-fire tasting menu.',
    inclusions: [
      '2 nights in a Canopy Bath Villa or Terrace Loft',
      'Five-course dinner with sommelier pairings at Solis Hearth',
      'Half-day private chauffeur to two Santa Ynez estates',
      'Late 2:00 PM Sunday check-out',
    ],
    recommendedSuiteId: 'canopy-bath-villa',
  } as HotelPackage,
  {
    id: 'extended-sabbatical',
    title: 'Seven-Night Coastal Sabbatical',
    durationNights: 7,
    savingsLabel: '7th Night Complimentary',
    startingRate: 2880,
    summary:
      'Settle into Santa Barbara’s coastal rhythm with a full week of ocean mornings, studio workspace access, and laundry care.',
    inclusions: [
      '7 nights with the 7th night complimentary',
      'Round-trip airport transfer from SBA or Santa Barbara Train Depot',
      'Weekly garment pressing & unlimited bike rentals',
      'Private sunset picnic curated by our culinary team',
    ],
    recommendedSuiteId: 'courtyard-studio',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'g-1',
    title: 'West Colonnade & Reflecting Pool',
    category: 'Architecture',
    caption: 'Travertine arches framing the Pacific horizon at dusk.',
    image: '/src/assets/images/hero_vespera_pavilion_1798789495010.jpg',
    alt: 'Travertine arches and reflecting pool at Vespera House overlooking the ocean at sunset',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'g-2',
    title: 'The Thermal Mineral Bathhouse',
    category: 'Wellness & Dining',
    caption: 'Skylit basalt mineral pool flanked by hand-dressed limestone piers.',
    image: '/src/assets/images/amenity_thermal_spa_1798789496367.jpg',
    alt: 'Indoor-outdoor thermal mineral bathhouse pool with rising steam and limestone columns',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'g-3',
    title: 'Coastal Terrace Loft',
    category: 'Suites',
    caption: 'Retractable bronze glass doors opening to sea air and olive planters.',
    image: '/src/assets/images/room_ocean_loft_1798789495226.jpg',
    alt: 'Ocean-view suite living room opening onto a coastal terrace',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'g-4',
    title: 'Canopy Bath Salon',
    category: 'Suites',
    caption: 'Fluted architectural glass separating the soaking salon and timber bedroom.',
    image: '/src/assets/images/room_canopy_villa_1798789495796.jpg',
    alt: 'Timber-beamed hotel villa bedroom and carved stone soaking tub',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'g-5',
    title: 'Courtyard Studio & Olive Grove',
    category: 'Suites',
    caption: 'Morning light across Belgian linen and a private olive garden.',
    image: '/src/assets/images/room_courtyard_studio_1798789495187.jpg',
    alt: 'Courtyard Studio bedroom opening to a sunny olive tree garden patio',
    spanClass: 'md:col-span-1',
  },
  {
    id: 'g-6',
    title: 'Solis Hearth Evening Service',
    category: 'Wellness & Dining',
    caption: 'Candlelit coastal dining under woven pendant lights and stone arches.',
    image: '/src/assets/images/amenity_coastal_dining_1798789495815.jpg',
    alt: 'Boutique hotel dining terrace at twilight with oak tables and warm pendant lighting',
    spanClass: 'md:col-span-2',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    guestName: 'Claire & Henrik Lindqvist',
    roleAndCity: 'Architectural Partners, Copenhagen',
    suiteStayed: 'Canopy Bath Villa',
    stayDate: 'October 2026',
    quote:
      'We booked three nights to decompress after a Los Angeles exhibition and ended up extending to six. The acoustic stillness of the courtyard and the 104°F basalt bathhouse at 7 AM felt genuinely restorative—no resort noise, just limestone, sea mist, and attentive staff who anticipated everything before we asked.',
  },
  {
    id: 't-2',
    guestName: 'Marcus Vance',
    roleAndCity: 'Founder, Vance Industrial Design · San Francisco',
    suiteStayed: 'Coastal Terrace Loft',
    stayDate: 'November 2026',
    quote:
      'Every touchpoint works seamlessly. I coordinated an early check-in and Santa Ynez vineyard transfer over WhatsApp in two minutes while boarding at SFO, arrived to an espresso waiting on the terrace, and held two quiet client calls on flawless fiber Wi-Fi overlooking the Channel Islands.',
  },
  {
    id: 't-3',
    guestName: 'Dr. Priya Nair',
    roleAndCity: 'Cardiologist, Seattle',
    suiteStayed: 'Courtyard Studio',
    stayDate: 'September 2026',
    quote:
      'I rarely write reviews, but Vespera House sets a standard most five-star properties miss: natural materials that age gracefully, genuinely great bed ergonomics, and oak-fired sea bass at Solis Hearth that rivaled our favorite restaurants in Napa.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What are check-in and check-out times, and can we request early arrival?',
    answer:
      'Standard check-in begins at 3:00 PM and check-out is at 12:00 PM. Guests arriving earlier are welcome to leave luggage with our valet, enjoy a complimentary espresso in the courtyard, and use the Thermal Bathhouse while your suite is prepared.',
  },
  {
    id: 'faq-2',
    question: 'Is access to the Geothermal Mineral Bathhouse included in our room rate?',
    answer:
      'Yes. Every overnight reservation includes daily complimentary access to the 104°F basalt mineral pool, cold plunge, and cedar dry sauna from 7:00 AM to 10:00 PM. Private bodywork treatments can be scheduled through our WhatsApp concierge.',
  },
  {
    id: 'faq-3',
    question: 'How close is Vespera House to Santa Barbara Airport and downtown?',
    answer:
      'We are an 18-minute drive (11 miles) east of Santa Barbara Airport (SBA) and a 6-minute walk from the beachfront promenade and Stearns Wharf. Private EV airport transfers can be arranged with 24 hours notice.',
  },
  {
    id: 'faq-4',
    question: 'Are pets permitted at Vespera House?',
    answer:
      'Well-behaved dogs up to 45 lbs are warmly welcomed in our ground-level Courtyard Studios for a one-time $125 deep-cleaning fee per stay. We provide an organic linen dog bed, stoneware water bowls, and coastal trail maps upon arrival.',
  },
  {
    id: 'faq-5',
    question: 'What is your reservation cancellation and modification policy?',
    answer:
      'Standard reservations may be modified or cancelled without penalty up to 72 hours prior to the 3:00 PM check-in date. Special seasonal packages and Cliffside Residence bookings carry a 7-day flexible window.',
  },
  {
    id: 'faq-6',
    question: 'Can I book directly or ask custom questions before confirming dates?',
    answer:
      'Yes. Submitting the online booking enquiry form or messaging our concierge via WhatsApp connects you directly to our Santa Barbara reservations desk with no third-party booking fees and guaranteed best-available suite selection.',
  },
];
