// Domain model for the travel-agency template. Human-readable labels render via
// i18n keys (booking type, status, amenities, includes); raw values (names,
// codes, prices, photos) live in the mock data and stores.

/** A travel destination (city + country). */
export interface Destination {
  id: number
  slug: string
  city: string
  country: string
  /** marketing description */
  description: string
  /** lowest package/flight price anchor (BRL) */
  fromPrice: number
  /** number of gallery photos; URLs derived from slug via photoUrl() */
  photos: number
  featured: boolean
  /** broad region tag for filtering */
  region: 'nacional' | 'americas' | 'europa' | 'asia' | 'africa' | 'oceania'
}

/** One day of a package itinerary. */
export interface ItineraryDay {
  day: number
  title: string
  description: string
  /** i18n key suffixes under `itineraryTags.<tag>` */
  tags: string[]
}

/** A bundled travel package (flight + hotel + activities). */
export interface Package {
  id: number
  slug: string
  title: string
  /** destination slug */
  destinationSlug: string
  /** trip length in days */
  durationDays: number
  durationNights: number
  /** i18n key suffixes under `includes.<key>` */
  includes: string[]
  /** total package price per person (BRL) */
  price: number
  /** strike-through original price for offers (BRL); 0 = no discount */
  oldPrice: number
  /** average rating 0-5 */
  rating: number
  reviews: number
  photos: number
  featured: boolean
  /** day-by-day plan */
  itinerary: ItineraryDay[]
}

export type CabinClass = 'economica' | 'executiva' | 'primeira'

/** A single flight search result. */
export interface Flight {
  id: number
  airline: string
  /** IATA-like code shown on the result row */
  airlineCode: string
  origin: string
  originCode: string
  destination: string
  destinationCode: string
  /** local times HH:MM */
  departTime: string
  arriveTime: string
  /** total duration in minutes */
  durationMin: number
  stops: number
  cabin: CabinClass
  /** round-trip price per person (BRL) */
  price: number
  /** baggage allowance label i18n suffix under `baggage.<key>` */
  baggage: string
}

/** A hotel search result. */
export interface Hotel {
  id: number
  slug: string
  name: string
  /** destination slug */
  destinationSlug: string
  stars: number
  /** nightly rate (BRL) */
  nightly: number
  rating: number
  reviews: number
  /** i18n key suffixes under `hotelAmenities.<key>` */
  amenities: string[]
  /** number of gallery photos; URLs derived from slug via photoUrl() */
  photos?: number
}

export type BookingType = 'pacote' | 'voo' | 'hotel'
export type BookingStatus = 'confirmada' | 'pendente' | 'cancelada' | 'concluida'

export interface Booking {
  id: number
  /** human-friendly locator, e.g. "TV-2041" */
  code: string
  type: BookingType
  clientId: number
  /** slug of the booked package / hotel, or flight id reference label */
  refSlug: string
  /** display title (package title, hotel name or route) */
  title: string
  /** destination slug */
  destinationSlug: string
  /** ISO date yyyy-mm-dd */
  startDate: string
  endDate: string
  travelers: number
  status: BookingStatus
  /** total value (BRL) */
  total: number
  /** amount already paid (BRL) */
  paid: number
  createdAt: string
}

export type ClientTier = 'bronze' | 'prata' | 'ouro'

export interface Client {
  id: number
  name: string
  email: string
  phone: string
  /** document (CPF / passport) */
  document: string
  country: string
  tier: ClientTier
  /** number of past trips */
  trips: number
  notes: string
}
