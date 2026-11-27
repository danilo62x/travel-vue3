import type {
  Booking,
  BookingStatus,
  BookingType,
  Client,
  Destination,
  Flight,
  Hotel,
  Package,
} from './types'

// ---- Lookups ------------------------------------------------------------

export function destinationBySlug(list: Destination[], slug: string): Destination | undefined {
  return list.find((d) => d.slug === slug)
}

export function packageBySlug(list: Package[], slug: string): Package | undefined {
  return list.find((p) => p.slug === slug)
}

export function hotelBySlug(list: Hotel[], slug: string): Hotel | undefined {
  return list.find((h) => h.slug === slug)
}

export function clientById(list: Client[], id: number): Client | undefined {
  return list.find((c) => c.id === id)
}

export function bookingByCode(list: Booking[], code: string): Booking | undefined {
  return list.find((b) => b.code === code)
}

// ---- Search params (public flight/hotel/package search) -----------------

export interface SearchParams {
  /** destination slug or free-text destination */
  destino: string
  /** ISO start date */
  ida: string
  /** ISO end date */
  volta: string
  viajantes: number
}

// ---- Result filters -----------------------------------------------------

export interface ResultFilters {
  /** max price (BRL); 0 = no cap */
  maxPrice?: number
  /** minimum hotel/package stars or rating */
  minStars?: number
  /** flights: 'any' | 'direct' (stops === 0) */
  stops?: 'any' | 'direct'
  /** package duration buckets */
  maxDuration?: number
}

/** Match a destination slug from a free-text or slug query. */
function matchesDestination(slug: string, destinations: Destination[], destino: string): boolean {
  if (!destino) return true
  const q = destino.trim().toLowerCase()
  if (slug === q) return true
  const d = destinations.find((x) => x.slug === slug)
  if (!d) return false
  return d.slug.includes(q) || d.city.toLowerCase().includes(q) || d.country.toLowerCase().includes(q)
}

export function filterPackages(
  list: Package[],
  destinations: Destination[],
  destino: string,
  f: ResultFilters
): Package[] {
  let out = list.filter((p) => matchesDestination(p.destinationSlug, destinations, destino))
  if (f.maxPrice) out = out.filter((p) => p.price <= f.maxPrice!)
  if (f.minStars) out = out.filter((p) => p.rating >= f.minStars!)
  if (f.maxDuration) out = out.filter((p) => p.durationDays <= f.maxDuration!)
  return out
}

export function filterHotels(
  list: Hotel[],
  destinations: Destination[],
  destino: string,
  f: ResultFilters
): Hotel[] {
  let out = list.filter((h) => matchesDestination(h.destinationSlug, destinations, destino))
  if (f.maxPrice) out = out.filter((h) => h.nightly <= f.maxPrice!)
  if (f.minStars) out = out.filter((h) => h.stars >= f.minStars!)
  return out
}

export function filterFlights(
  list: Flight[],
  destinations: Destination[],
  destino: string,
  f: ResultFilters
): Flight[] {
  let out = list
  if (destino) {
    const q = destino.trim().toLowerCase()
    const d = destinations.find((x) => x.slug === q)
    const cityNeedle = d ? d.city.toLowerCase() : q
    out = out.filter(
      (fl) =>
        fl.destination.toLowerCase().includes(cityNeedle) ||
        fl.destinationCode.toLowerCase().includes(cityNeedle) ||
        fl.origin.toLowerCase().includes(cityNeedle)
    )
  }
  if (f.maxPrice) out = out.filter((fl) => fl.price <= f.maxPrice!)
  if (f.stops === 'direct') out = out.filter((fl) => fl.stops === 0)
  return out
}

/** Generic dispatch used by the search page tabs. */
export function filterResults(
  type: BookingType,
  data: { packages: Package[]; hotels: Hotel[]; flights: Flight[]; destinations: Destination[] },
  destino: string,
  f: ResultFilters
): { packages: Package[]; hotels: Hotel[]; flights: Flight[] } {
  return {
    packages: type === 'pacote' ? filterPackages(data.packages, data.destinations, destino, f) : [],
    hotels: type === 'hotel' ? filterHotels(data.hotels, data.destinations, destino, f) : [],
    flights: type === 'voo' ? filterFlights(data.flights, data.destinations, destino, f) : [],
  }
}

// ---- Booking search / filter / paginate ---------------------------------

export interface BookingFilters {
  query?: string
  type?: BookingType | ''
  status?: BookingStatus | ''
  /** ISO date — bookings active on/after this date */
  from?: string
  /** ISO date — bookings starting on/before this date */
  to?: string
}

export function searchBookings(list: Booking[], clients: Client[], query: string): Booking[] {
  const q = query.trim().toLowerCase()
  if (!q) return list
  return list.filter((b) => {
    const c = clientById(clients, b.clientId)
    return (
      b.code.toLowerCase().includes(q) ||
      b.title.toLowerCase().includes(q) ||
      (c ? c.name.toLowerCase().includes(q) : false) ||
      (c ? c.email.toLowerCase().includes(q) : false)
    )
  })
}

export function filterBookings(list: Booking[], clients: Client[], f: BookingFilters): Booking[] {
  let out = list
  if (f.query) out = searchBookings(out, clients, f.query)
  if (f.type) out = out.filter((b) => b.type === f.type)
  if (f.status) out = out.filter((b) => b.status === f.status)
  if (f.from) out = out.filter((b) => b.endDate >= f.from!)
  if (f.to) out = out.filter((b) => b.startDate <= f.to!)
  return out
}

export interface Paged<T> {
  items: T[]
  page: number
  pageCount: number
  total: number
}

export function paginate<T>(list: T[], page: number, pageSize: number): Paged<T> {
  const total = list.length
  const pageCount = Math.max(1, Math.ceil(total / pageSize))
  const safe = Math.min(Math.max(1, page), pageCount)
  const start = (safe - 1) * pageSize
  return { items: list.slice(start, start + pageSize), page: safe, pageCount, total }
}

// ---- Client trips -------------------------------------------------------

export function bookingsForClient(list: Booking[], clientId: number): Booking[] {
  return list
    .filter((b) => b.clientId === clientId)
    .sort((a, b) => b.startDate.localeCompare(a.startDate))
}

/** Split a client's bookings into upcoming vs. past relative to `today`. */
export function splitTrips(bookings: Booking[], today: string): { upcoming: Booking[]; past: Booking[] } {
  const upcoming: Booking[] = []
  const past: Booking[] = []
  for (const b of bookings) {
    if (b.status === 'cancelada') {
      past.push(b)
    } else if (b.endDate >= today && b.status !== 'concluida') {
      upcoming.push(b)
    } else {
      past.push(b)
    }
  }
  upcoming.sort((a, b) => a.startDate.localeCompare(b.startDate))
  past.sort((a, b) => b.startDate.localeCompare(a.startDate))
  return { upcoming, past }
}

// ---- Dashboard metrics --------------------------------------------------

const REALIZED: BookingStatus[] = ['confirmada', 'concluida', 'pendente']

function isRealized(b: Booking): boolean {
  return b.status !== 'cancelada'
}

export interface TravelMetrics {
  /** count of non-cancelled bookings */
  bookings: number
  /** sum of realized booking totals (BRL) */
  revenue: number
  /** average ticket (BRL) */
  avgTicket: number
  /** number of distinct destinations sold */
  destinations: number
  /** total travelers across realized bookings */
  travelers: number
  /** outstanding balance to receive (BRL) */
  pending: number
}

export function computeMetrics(bookings: Booking[]): TravelMetrics {
  const realized = bookings.filter(isRealized)
  const revenue = realized.reduce((s, b) => s + b.total, 0)
  const dests = new Set(realized.map((b) => b.destinationSlug))
  const pending = realized.reduce((s, b) => s + Math.max(0, b.total - b.paid), 0)
  const travelers = realized.reduce((s, b) => s + b.travelers, 0)
  return {
    bookings: realized.length,
    revenue,
    avgTicket: realized.length ? Math.round(revenue / realized.length) : 0,
    destinations: dests.size,
    travelers,
    pending,
  }
}

const TYPES: BookingType[] = ['pacote', 'voo', 'hotel']

/** Booking count grouped by type (excludes cancelled). */
export function byType(bookings: Booking[]): Record<BookingType, number> {
  const out: Record<BookingType, number> = { pacote: 0, voo: 0, hotel: 0 }
  for (const b of bookings) {
    if (!isRealized(b)) continue
    out[b.type]++
  }
  return out
}

export function typeOrder(): BookingType[] {
  return TYPES
}

export interface PopularDestination {
  slug: string
  bookings: number
  revenue: number
}

/** Destinations ranked by realized booking count (then revenue). */
export function popularDestinations(bookings: Booking[], limit = 5): PopularDestination[] {
  const map = new Map<string, PopularDestination>()
  for (const b of bookings) {
    if (!isRealized(b)) continue
    const entry = map.get(b.destinationSlug) ?? { slug: b.destinationSlug, bookings: 0, revenue: 0 }
    entry.bookings++
    entry.revenue += b.total
    map.set(b.destinationSlug, entry)
  }
  return Array.from(map.values())
    .sort((a, b) => b.bookings - a.bookings || b.revenue - a.revenue)
    .slice(0, limit)
}

export interface RevenuePoint {
  label: string
  bookings: number
  revenue: number
}

/**
 * Revenue / bookings series over a period. Uses the pre-built monthly series
 * from mock data (kept stable for charts).
 */
export function revenueSeries(
  series: { categories: string[]; bookings: number[]; revenue: number[] }
): RevenuePoint[] {
  return series.categories.map((label, i) => ({
    label,
    bookings: series.bookings[i] ?? 0,
    revenue: series.revenue[i] ?? 0,
  }))
}

/** Recent bookings sorted by creation date (newest first). */
export function recentBookings(bookings: Booking[], limit = 6): Booking[] {
  return [...bookings].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, limit)
}
