import type {
  Booking,
  Client,
  Destination,
  Flight,
  Hotel,
  ItineraryDay,
  Package,
} from './types'

// Curated Unsplash sets by theme (IDs verified). Travel destinations/beaches/
// landmarks + people for avatars. Deterministic by seed.
const IMG: Record<string, string[]> = {
  travel: ['1507525428034-b723cf961d3e', '1519046904884-53103b34b206', '1469854523086-cc02fe5d8800', '1501854140801-50d01698950b', '1530789253388-582c481c54b0', '1552733407-5d5c46c3bb3b', '1414235077428-338989a2e8c0', '1528360983277-13d401cdc186', '1460317442991-0ec209397118', '1537996194471-e657df975ab4', '1506197603052-3cc9c3a201bd', '1467269204594-9661b134dd2b'],
  people: ['1500648767791-00dcc994a43e', '1494790108377-be9c29b29330', '1507003211169-0a1dd7228f2d', '1438761681033-6461ffad8d80', '1633332755192-727a05c4013d', '1573496359142-b8d87734a5a2'],
}
function imgHash(s: string): number { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h }
function imgCategory(seed: string): string {
  const s = seed.toLowerCase()
  if (/client|user|person|team|member|author|testi|review|avatar|profile|staff/.test(s)) return 'people'
  return 'travel'
}
function unsplash(id: string, w: number, h: number): string {
  return `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=70&auto=format`
}
/** Photo URL for a gallery image (deterministic via seed + index). */
export function photoUrl(seed: string, i: number, w = 800, h = 600): string {
  const ids = IMG[imgCategory(seed)] ?? IMG.travel
  return unsplash(ids[imgHash(`${seed}-${i}`) % ids.length], w, h)
}

// Mock "today" anchor so the dataset stays meaningful regardless of clock.
export const TODAY = '2026-05-31'

function iso(offsetDays: number): string {
  const d = new Date(TODAY + 'T00:00:00')
  d.setDate(d.getDate() + offsetDays)
  return d.toISOString().slice(0, 10)
}

// ---- Destinations (10) --------------------------------------------------

export const DESTINATIONS: Destination[] = [
  {
    id: 1, slug: 'rio-de-janeiro', city: 'Rio de Janeiro', country: 'Brasil', region: 'nacional',
    description: 'Praias icônicas, o Cristo Redentor e a vida vibrante da Cidade Maravilhosa entre o mar e a montanha.',
    fromPrice: 890, photos: 5, featured: true,
  },
  {
    id: 2, slug: 'fernando-de-noronha', city: 'Fernando de Noronha', country: 'Brasil', region: 'nacional',
    description: 'Paraíso ecológico com águas cristalinas, mergulho com golfinhos e praias entre as mais belas do mundo.',
    fromPrice: 2480, photos: 5, featured: true,
  },
  {
    id: 3, slug: 'paris', city: 'Paris', country: 'França', region: 'europa',
    description: 'A cidade-luz com a Torre Eiffel, o Louvre, cafés históricos e a melhor gastronomia da Europa.',
    fromPrice: 4990, photos: 6, featured: true,
  },
  {
    id: 4, slug: 'lisboa', city: 'Lisboa', country: 'Portugal', region: 'europa',
    description: 'Bairros de azulejos, bondinhos amarelos, fado e mirantes com vista para o Tejo.',
    fromPrice: 3890, photos: 5, featured: true,
  },
  {
    id: 5, slug: 'cancun', city: 'Cancún', country: 'México', region: 'americas',
    description: 'Resorts all-inclusive, o azul-turquesa do Caribe e as ruínas maias a poucos quilômetros.',
    fromPrice: 3290, photos: 5, featured: true,
  },
  {
    id: 6, slug: 'nova-york', city: 'Nova York', country: 'Estados Unidos', region: 'americas',
    description: 'A cidade que nunca dorme: Times Square, Central Park, museus e compras na Quinta Avenida.',
    fromPrice: 4290, photos: 6, featured: false,
  },
  {
    id: 7, slug: 'toquio', city: 'Tóquio', country: 'Japão', region: 'asia',
    description: 'O encontro entre tradição e futuro: templos milenares, tecnologia e a culinária mais premiada do mundo.',
    fromPrice: 6890, photos: 5, featured: true,
  },
  {
    id: 8, slug: 'roma', city: 'Roma', country: 'Itália', region: 'europa',
    description: 'Coliseu, Vaticano, fontes barrocas e a dolce vita em cada esquina da Cidade Eterna.',
    fromPrice: 4490, photos: 5, featured: false,
  },
  {
    id: 9, slug: 'buenos-aires', city: 'Buenos Aires', country: 'Argentina', region: 'americas',
    description: 'Tango, parrillas, cafés portenhos e a arquitetura elegante da Paris da América do Sul.',
    fromPrice: 1690, photos: 5, featured: false,
  },
  {
    id: 10, slug: 'maldivas', city: 'Maldivas', country: 'Maldivas', region: 'asia',
    description: 'Bangalôs sobre a água, recifes de coral e o mais puro descanso em meio ao Oceano Índico.',
    fromPrice: 8990, photos: 6, featured: true,
  },
]

// ---- Itinerary builder helpers ------------------------------------------

function days(...entries: [string, string, string[]][]): ItineraryDay[] {
  return entries.map(([title, description, tags], i) => ({ day: i + 1, title, description, tags }))
}

// ---- Packages (12) ------------------------------------------------------

export const PACKAGES: Package[] = [
  {
    id: 1, slug: 'rio-completo-5-dias', title: 'Rio de Janeiro Completo', destinationSlug: 'rio-de-janeiro',
    durationDays: 5, durationNights: 4, price: 2390, oldPrice: 2890, rating: 4.7, reviews: 312, photos: 5, featured: true,
    includes: ['flight', 'hotel', 'breakfast', 'transfer', 'tours'],
    itinerary: days(
      ['Chegada e Copacabana', 'Transfer do aeroporto, check-in no hotel à beira-mar e tarde livre na praia de Copacabana.', ['transfer', 'leisure']],
      ['Cristo Redentor e Santa Teresa', 'Subida ao Corcovado pelo trem e passeio pelo charmoso bairro de Santa Teresa.', ['tour', 'sightseeing']],
      ['Pão de Açúcar e Urca', 'Bondinho do Pão de Açúcar ao pôr do sol e jantar tradicional na Urca.', ['tour', 'food']],
      ['Praias e centro histórico', 'Manhã de praia em Ipanema e tarde no centro histórico com o Theatro Municipal.', ['leisure', 'sightseeing']],
      ['Retorno', 'Café da manhã, manhã livre para compras e transfer de volta ao aeroporto.', ['leisure', 'transfer']],
    ),
  },
  {
    id: 2, slug: 'noronha-mergulho-6-dias', title: 'Noronha — Mergulho & Natureza', destinationSlug: 'fernando-de-noronha',
    durationDays: 6, durationNights: 5, price: 5890, oldPrice: 0, rating: 4.9, reviews: 188, photos: 5, featured: true,
    includes: ['flight', 'hotel', 'breakfast', 'tours', 'insurance'],
    itinerary: days(
      ['Chegada à ilha', 'Recepção, taxa de preservação ambiental e tarde na Praia do Cachorro.', ['transfer', 'leisure']],
      ['Ilha-tour', 'Passeio guiado pelos principais mirantes e a icônica Baía do Sancho.', ['tour', 'sightseeing']],
      ['Mergulho com cilindro', 'Batismo de mergulho nos recifes com instrutor credenciado.', ['activity', 'sea']],
      ['Passeio de barco', 'Navegação pela costa com banho na Baía dos Golfinhos.', ['activity', 'sea']],
      ['Trilha e pôr do sol', 'Trilha do Atalaia e pôr do sol no Forte dos Remédios.', ['activity', 'sightseeing']],
      ['Retorno', 'Manhã livre e voo de regresso ao continente.', ['leisure', 'transfer']],
    ),
  },
  {
    id: 3, slug: 'paris-romantica-7-dias', title: 'Paris Romântica', destinationSlug: 'paris',
    durationDays: 7, durationNights: 6, price: 8990, oldPrice: 9990, rating: 4.8, reviews: 421, photos: 6, featured: true,
    includes: ['flight', 'hotel', 'breakfast', 'transfer', 'tours', 'insurance'],
    itinerary: days(
      ['Bonjour Paris', 'Transfer privativo e jantar de boas-vindas em bistrô parisiense.', ['transfer', 'food']],
      ['Torre Eiffel e Sena', 'Visita à Torre Eiffel e cruzeiro romântico pelo rio Sena.', ['tour', 'sightseeing']],
      ['Louvre e Tuileries', 'Manhã no Museu do Louvre e tarde nos jardins de Tuileries.', ['tour', 'culture']],
      ['Montmartre', 'Sacré-Cœur, ateliês de arte e cafés boêmios de Montmartre.', ['tour', 'culture']],
      ['Versalhes', 'Excursão de dia inteiro ao Palácio de Versalhes.', ['tour', 'sightseeing']],
      ['Dia livre', 'Compras nos Champs-Élysées e tempo livre para a cidade.', ['leisure']],
      ['Au revoir', 'Café da manhã e transfer ao aeroporto.', ['leisure', 'transfer']],
    ),
  },
  {
    id: 4, slug: 'lisboa-porto-8-dias', title: 'Lisboa & Porto', destinationSlug: 'lisboa',
    durationDays: 8, durationNights: 7, price: 7490, oldPrice: 0, rating: 4.6, reviews: 254, photos: 5, featured: false,
    includes: ['flight', 'hotel', 'breakfast', 'tours'],
    itinerary: days(
      ['Chegada a Lisboa', 'Check-in e passeio noturno pelo bairro de Alfama com fado.', ['transfer', 'culture']],
      ['Lisboa histórica', 'Torre de Belém, Mosteiro dos Jerónimos e pastéis de Belém.', ['tour', 'sightseeing']],
      ['Sintra', 'Excursão ao Palácio da Pena e centro histórico de Sintra.', ['tour', 'sightseeing']],
      ['Rumo ao Porto', 'Viagem de trem e tarde na Ribeira do Porto.', ['transfer', 'leisure']],
      ['Vinhos do Douro', 'Degustação em cave de vinho do Porto e cruzeiro no Douro.', ['tour', 'food']],
      ['Porto a pé', 'Livraria Lello, Torre dos Clérigos e ruas históricas.', ['tour', 'culture']],
      ['Dia livre', 'Tempo livre para explorar a cidade.', ['leisure']],
      ['Retorno', 'Transfer ao aeroporto do Porto.', ['transfer']],
    ),
  },
  {
    id: 5, slug: 'cancun-all-inclusive-6-dias', title: 'Cancún All-Inclusive', destinationSlug: 'cancun',
    durationDays: 6, durationNights: 5, price: 5290, oldPrice: 5990, rating: 4.5, reviews: 502, photos: 5, featured: true,
    includes: ['flight', 'hotel', 'allInclusive', 'transfer', 'insurance'],
    itinerary: days(
      ['Bienvenido a Cancún', 'Transfer ao resort all-inclusive e tarde na praia.', ['transfer', 'leisure']],
      ['Chichén Itzá', 'Excursão à pirâmide maia, patrimônio da humanidade.', ['tour', 'sightseeing']],
      ['Isla Mujeres', 'Passeio de catamarã com snorkel em recifes.', ['activity', 'sea']],
      ['Xcaret', 'Dia no parque ecológico Xcaret com show noturno.', ['activity', 'leisure']],
      ['Dia de resort', 'Dia livre de praia e gastronomia no resort.', ['leisure']],
      ['Retorno', 'Transfer ao aeroporto.', ['transfer']],
    ),
  },
  {
    id: 6, slug: 'nova-york-essencial-6-dias', title: 'Nova York Essencial', destinationSlug: 'nova-york',
    durationDays: 6, durationNights: 5, price: 7890, oldPrice: 0, rating: 4.7, reviews: 389, photos: 6, featured: false,
    includes: ['flight', 'hotel', 'transfer', 'tours'],
    itinerary: days(
      ['Welcome to NYC', 'Transfer a Manhattan e caminhada por Times Square iluminada.', ['transfer', 'sightseeing']],
      ['Downtown', 'Estátua da Liberdade, Wall Street e memorial do 11 de setembro.', ['tour', 'sightseeing']],
      ['Museus e Central Park', 'MET, Central Park e arredores do Upper East Side.', ['tour', 'culture']],
      ['Compras e Broadway', 'Quinta Avenida de dia e espetáculo na Broadway à noite.', ['leisure', 'culture']],
      ['Brooklyn', 'Ponte do Brooklyn, DUMBO e vista do skyline.', ['tour', 'sightseeing']],
      ['Retorno', 'Manhã livre e transfer ao aeroporto.', ['leisure', 'transfer']],
    ),
  },
  {
    id: 7, slug: 'toquio-cultura-9-dias', title: 'Tóquio & Kyoto', destinationSlug: 'toquio',
    durationDays: 9, durationNights: 8, price: 12490, oldPrice: 13990, rating: 4.9, reviews: 211, photos: 5, featured: true,
    includes: ['flight', 'hotel', 'breakfast', 'transfer', 'tours', 'insurance'],
    itinerary: days(
      ['Chegada a Tóquio', 'Transfer e primeiro contato com Shinjuku à noite.', ['transfer', 'sightseeing']],
      ['Tóquio tradicional', 'Templo Senso-ji, Asakusa e cruzeiro pelo rio Sumida.', ['tour', 'culture']],
      ['Tóquio moderna', 'Shibuya, Harajuku e o observatório de Roppongi.', ['tour', 'sightseeing']],
      ['Monte Fuji', 'Excursão ao Monte Fuji e lago Kawaguchi.', ['tour', 'sightseeing']],
      ['Trem-bala a Kyoto', 'Viagem de shinkansen e tarde em Gion.', ['transfer', 'culture']],
      ['Kyoto dos templos', 'Fushimi Inari, Kinkaku-ji e floresta de bambu de Arashiyama.', ['tour', 'culture']],
      ['Nara', 'Excursão a Nara com o parque dos cervos e o grande Buda.', ['tour', 'sightseeing']],
      ['Dia livre', 'Tempo livre em Kyoto para compras e gastronomia.', ['leisure', 'food']],
      ['Retorno', 'Transfer ao aeroporto de Osaka.', ['transfer']],
    ),
  },
  {
    id: 8, slug: 'roma-classica-6-dias', title: 'Roma Clássica', destinationSlug: 'roma',
    durationDays: 6, durationNights: 5, price: 6990, oldPrice: 0, rating: 4.6, reviews: 277, photos: 5, featured: false,
    includes: ['flight', 'hotel', 'breakfast', 'tours'],
    itinerary: days(
      ['Chegada a Roma', 'Check-in e passeio noturno pela Fontana di Trevi.', ['transfer', 'sightseeing']],
      ['Roma antiga', 'Coliseu, Fórum Romano e Monte Palatino com guia.', ['tour', 'culture']],
      ['Vaticano', 'Museus do Vaticano, Capela Sistina e Basílica de São Pedro.', ['tour', 'culture']],
      ['Roma barroca', 'Piazza Navona, Pantheon e Praça de Espanha.', ['tour', 'sightseeing']],
      ['Dia livre', 'Tempo livre ou opcional a Florença.', ['leisure']],
      ['Retorno', 'Transfer ao aeroporto de Fiumicino.', ['transfer']],
    ),
  },
  {
    id: 9, slug: 'buenos-aires-tango-4-dias', title: 'Buenos Aires Express', destinationSlug: 'buenos-aires',
    durationDays: 4, durationNights: 3, price: 1990, oldPrice: 2390, rating: 4.4, reviews: 433, photos: 5, featured: false,
    includes: ['flight', 'hotel', 'breakfast', 'tours'],
    itinerary: days(
      ['Chegada portenha', 'Transfer e jantar com show de tango em San Telmo.', ['transfer', 'culture']],
      ['City tour', 'Casa Rosada, La Boca, Recoleta e Puerto Madero.', ['tour', 'sightseeing']],
      ['Compras e cafés', 'Tarde livre na Avenida Florida e cafés portenhos.', ['leisure', 'food']],
      ['Retorno', 'Transfer ao aeroporto.', ['transfer']],
    ),
  },
  {
    id: 10, slug: 'maldivas-luxo-7-dias', title: 'Maldivas — Bangalô sobre o Mar', destinationSlug: 'maldivas',
    durationDays: 7, durationNights: 6, price: 18990, oldPrice: 21990, rating: 5.0, reviews: 96, photos: 6, featured: true,
    includes: ['flight', 'hotel', 'allInclusive', 'transfer', 'insurance', 'tours'],
    itinerary: days(
      ['Chegada ao atol', 'Transfer de hidroavião ao resort e check-in no bangalô sobre a água.', ['transfer', 'leisure']],
      ['Snorkel na casa', 'Mergulho de snorkel no recife particular do bangalô.', ['activity', 'sea']],
      ['Spa e descanso', 'Dia de spa e relaxamento à beira-mar.', ['leisure']],
      ['Mergulho guiado', 'Excursão de mergulho com instrutor a recifes vizinhos.', ['activity', 'sea']],
      ['Pôr do sol', 'Cruzeiro ao pôr do sol com avistamento de golfinhos.', ['activity', 'sea']],
      ['Dia livre', 'Dia livre de praia, paddle e gastronomia.', ['leisure', 'food']],
      ['Retorno', 'Hidroavião ao aeroporto de Malé.', ['transfer']],
    ),
  },
  {
    id: 11, slug: 'rio-carnaval-4-dias', title: 'Rio — Carnaval', destinationSlug: 'rio-de-janeiro',
    durationDays: 4, durationNights: 3, price: 3490, oldPrice: 3990, rating: 4.5, reviews: 167, photos: 5, featured: false,
    includes: ['flight', 'hotel', 'breakfast', 'tours'],
    itinerary: days(
      ['Chegada', 'Check-in e primeira noite de blocos de rua.', ['transfer', 'leisure']],
      ['Sambódromo', 'Desfile das escolas de samba no Sambódromo (setor reservado).', ['activity', 'culture']],
      ['Praia e blocos', 'Dia de praia e tarde de blocos pela cidade.', ['leisure']],
      ['Retorno', 'Transfer ao aeroporto.', ['transfer']],
    ),
  },
  {
    id: 12, slug: 'cancun-familia-7-dias', title: 'Cancún em Família', destinationSlug: 'cancun',
    durationDays: 7, durationNights: 6, price: 6790, oldPrice: 0, rating: 4.6, reviews: 320, photos: 5, featured: false,
    includes: ['flight', 'hotel', 'allInclusive', 'transfer', 'insurance', 'tours'],
    itinerary: days(
      ['Chegada', 'Transfer ao resort com clube infantil.', ['transfer', 'leisure']],
      ['Parque aquático', 'Dia no parque Xel-Há com a família.', ['activity', 'leisure']],
      ['Cenotes', 'Passeio aos cenotes e nado em águas subterrâneas.', ['activity', 'sea']],
      ['Tulum', 'Visita às ruínas maias de Tulum à beira-mar.', ['tour', 'sightseeing']],
      ['Dia de resort', 'Dia livre de praia e atividades no resort.', ['leisure']],
      ['Aventura', 'Tirolesa e veículos anfíbios na selva maia.', ['activity', 'leisure']],
      ['Retorno', 'Transfer ao aeroporto.', ['transfer']],
    ),
  },
]

// ---- Flights (16) -------------------------------------------------------

export const FLIGHTS: Flight[] = [
  { id: 1, airline: 'LATAM', airlineCode: 'LA', origin: 'São Paulo', originCode: 'GRU', destination: 'Rio de Janeiro', destinationCode: 'GIG', departTime: '07:10', arriveTime: '08:15', durationMin: 65, stops: 0, cabin: 'economica', price: 420, baggage: 'carryOn' },
  { id: 2, airline: 'GOL', airlineCode: 'G3', origin: 'São Paulo', originCode: 'CGH', destination: 'Rio de Janeiro', destinationCode: 'SDU', departTime: '09:40', arriveTime: '10:45', durationMin: 65, stops: 0, cabin: 'economica', price: 380, baggage: 'none' },
  { id: 3, airline: 'Azul', airlineCode: 'AD', origin: 'Campinas', originCode: 'VCP', destination: 'Recife', destinationCode: 'REC', departTime: '06:00', arriveTime: '09:20', durationMin: 200, stops: 0, cabin: 'economica', price: 690, baggage: 'checked' },
  { id: 4, airline: 'LATAM', airlineCode: 'LA', origin: 'São Paulo', originCode: 'GRU', destination: 'Paris', destinationCode: 'CDG', departTime: '18:30', arriveTime: '11:40', durationMin: 700, stops: 0, cabin: 'economica', price: 4180, baggage: 'checked' },
  { id: 5, airline: 'Air France', airlineCode: 'AF', origin: 'São Paulo', originCode: 'GRU', destination: 'Paris', destinationCode: 'CDG', departTime: '21:15', arriveTime: '14:05', durationMin: 710, stops: 0, cabin: 'executiva', price: 12980, baggage: 'checked' },
  { id: 6, airline: 'TAP', airlineCode: 'TP', origin: 'Rio de Janeiro', originCode: 'GIG', destination: 'Lisboa', destinationCode: 'LIS', departTime: '22:00', arriveTime: '11:30', durationMin: 630, stops: 0, cabin: 'economica', price: 3490, baggage: 'checked' },
  { id: 7, airline: 'TAP', airlineCode: 'TP', origin: 'São Paulo', originCode: 'GRU', destination: 'Lisboa', destinationCode: 'LIS', departTime: '23:45', arriveTime: '13:20', durationMin: 650, stops: 1, cabin: 'economica', price: 2990, baggage: 'carryOn' },
  { id: 8, airline: 'Aeroméxico', airlineCode: 'AM', origin: 'São Paulo', originCode: 'GRU', destination: 'Cancún', destinationCode: 'CUN', departTime: '08:20', arriveTime: '16:50', durationMin: 690, stops: 1, cabin: 'economica', price: 3120, baggage: 'checked' },
  { id: 9, airline: 'American', airlineCode: 'AA', origin: 'São Paulo', originCode: 'GRU', destination: 'Nova York', destinationCode: 'JFK', departTime: '22:30', arriveTime: '06:40', durationMin: 590, stops: 0, cabin: 'economica', price: 3980, baggage: 'checked' },
  { id: 10, airline: 'United', airlineCode: 'UA', origin: 'Rio de Janeiro', originCode: 'GIG', destination: 'Nova York', destinationCode: 'EWR', departTime: '21:50', arriveTime: '06:10', durationMin: 600, stops: 0, cabin: 'executiva', price: 11200, baggage: 'checked' },
  { id: 11, airline: 'ANA', airlineCode: 'NH', origin: 'São Paulo', originCode: 'GRU', destination: 'Tóquio', destinationCode: 'HND', departTime: '14:10', arriveTime: '20:30', durationMin: 1490, stops: 1, cabin: 'economica', price: 6480, baggage: 'checked' },
  { id: 12, airline: 'Emirates', airlineCode: 'EK', origin: 'São Paulo', originCode: 'GRU', destination: 'Tóquio', destinationCode: 'NRT', departTime: '01:35', arriveTime: '23:55', durationMin: 1620, stops: 1, cabin: 'primeira', price: 28900, baggage: 'checked' },
  { id: 13, airline: 'Alitalia', airlineCode: 'AZ', origin: 'São Paulo', originCode: 'GRU', destination: 'Roma', destinationCode: 'FCO', departTime: '19:00', arriveTime: '12:10', durationMin: 730, stops: 0, cabin: 'economica', price: 4290, baggage: 'checked' },
  { id: 14, airline: 'Aerolíneas', airlineCode: 'AR', origin: 'São Paulo', originCode: 'GRU', destination: 'Buenos Aires', destinationCode: 'EZE', departTime: '11:20', arriveTime: '14:05', durationMin: 165, stops: 0, cabin: 'economica', price: 1190, baggage: 'carryOn' },
  { id: 15, airline: 'GOL', airlineCode: 'G3', origin: 'Rio de Janeiro', originCode: 'GIG', destination: 'Buenos Aires', destinationCode: 'AEP', departTime: '15:40', arriveTime: '18:50', durationMin: 190, stops: 0, cabin: 'economica', price: 1390, baggage: 'none' },
  { id: 16, airline: 'Qatar', airlineCode: 'QR', origin: 'São Paulo', originCode: 'GRU', destination: 'Maldivas', destinationCode: 'MLE', departTime: '02:10', arriveTime: '05:30', durationMin: 1780, stops: 1, cabin: 'executiva', price: 19800, baggage: 'checked' },
]

// ---- Hotels (12) --------------------------------------------------------

const HA = {
  wifi: 'wifi', breakfast: 'breakfast', pool: 'pool', spa: 'spa', gym: 'gym', beach: 'beach',
  restaurant: 'restaurant', bar: 'bar', parking: 'parking', ac: 'ac', allInclusive: 'allInclusive',
  petFriendly: 'petFriendly', seaView: 'seaView', kidsClub: 'kidsClub',
}

export const HOTELS: Hotel[] = [
  { id: 1, slug: 'copacabana-palace', name: 'Copacabana Palace', destinationSlug: 'rio-de-janeiro', stars: 5, nightly: 1290, rating: 4.8, reviews: 1820, amenities: [HA.wifi, HA.breakfast, HA.pool, HA.spa, HA.gym, HA.restaurant, HA.bar, HA.seaView] },
  { id: 2, slug: 'arpoador-inn', name: 'Arpoador Inn', destinationSlug: 'rio-de-janeiro', stars: 3, nightly: 420, rating: 4.3, reviews: 640, amenities: [HA.wifi, HA.breakfast, HA.ac, HA.seaView] },
  { id: 3, slug: 'pousada-maravilha', name: 'Pousada Maravilha', destinationSlug: 'fernando-de-noronha', stars: 5, nightly: 2980, rating: 4.9, reviews: 210, amenities: [HA.wifi, HA.breakfast, HA.pool, HA.spa, HA.restaurant, HA.seaView] },
  { id: 4, slug: 'le-grand-paris', name: 'Le Grand Paris', destinationSlug: 'paris', stars: 5, nightly: 1680, rating: 4.7, reviews: 940, amenities: [HA.wifi, HA.breakfast, HA.spa, HA.gym, HA.restaurant, HA.bar] },
  { id: 5, slug: 'hotel-marais', name: 'Hôtel Marais', destinationSlug: 'paris', stars: 4, nightly: 890, rating: 4.5, reviews: 1120, amenities: [HA.wifi, HA.breakfast, HA.ac, HA.bar] },
  { id: 6, slug: 'tejo-boutique', name: 'Tejo Boutique', destinationSlug: 'lisboa', stars: 4, nightly: 720, rating: 4.6, reviews: 880, amenities: [HA.wifi, HA.breakfast, HA.restaurant, HA.bar, HA.ac] },
  { id: 7, slug: 'riviera-cancun', name: 'Riviera Cancún Resort', destinationSlug: 'cancun', stars: 5, nightly: 1480, rating: 4.6, reviews: 2310, amenities: [HA.wifi, HA.allInclusive, HA.pool, HA.spa, HA.gym, HA.beach, HA.kidsClub, HA.bar] },
  { id: 8, slug: 'maya-beach', name: 'Maya Beach Hotel', destinationSlug: 'cancun', stars: 4, nightly: 980, rating: 4.4, reviews: 1430, amenities: [HA.wifi, HA.breakfast, HA.pool, HA.beach, HA.bar] },
  { id: 9, slug: 'manhattan-central', name: 'Manhattan Central', destinationSlug: 'nova-york', stars: 4, nightly: 1340, rating: 4.3, reviews: 1760, amenities: [HA.wifi, HA.gym, HA.restaurant, HA.bar, HA.ac] },
  { id: 10, slug: 'shinjuku-tower', name: 'Shinjuku Tower Hotel', destinationSlug: 'toquio', stars: 5, nightly: 1190, rating: 4.7, reviews: 980, amenities: [HA.wifi, HA.breakfast, HA.spa, HA.gym, HA.restaurant, HA.bar] },
  { id: 11, slug: 'roma-antica', name: 'Roma Antica Suites', destinationSlug: 'roma', stars: 4, nightly: 860, rating: 4.5, reviews: 760, amenities: [HA.wifi, HA.breakfast, HA.ac, HA.bar, HA.restaurant] },
  { id: 12, slug: 'overwater-maldives', name: 'Overwater Maldives', destinationSlug: 'maldivas', stars: 5, nightly: 4200, rating: 5.0, reviews: 320, amenities: [HA.wifi, HA.allInclusive, HA.pool, HA.spa, HA.beach, HA.restaurant, HA.bar, HA.seaView] },
]

// ---- Clients (18) -------------------------------------------------------

export const CLIENTS: Client[] = [
  { id: 1, name: 'Marina Alves', email: 'marina.alves@email.com', phone: '+55 11 98123-4001', document: '123.456.789-01', country: 'Brasil', tier: 'ouro', trips: 12, notes: 'Cliente fidelidade. Prefere voos diretos e assento na janela.' },
  { id: 2, name: 'Carlos Pereira', email: 'carlos.pereira@email.com', phone: '+55 21 99876-4002', document: '234.567.890-12', country: 'Brasil', tier: 'prata', trips: 6, notes: 'Viaja sempre em família, 4 pessoas.' },
  { id: 3, name: 'Sofía Hernández', email: 'sofia.h@email.com', phone: '+52 55 1234-4003', document: 'G12345678', country: 'México', tier: 'ouro', trips: 9, notes: '' },
  { id: 4, name: 'James Carter', email: 'james.carter@email.com', phone: '+1 212 555-4004', document: 'P88231144', country: 'Estados Unidos', tier: 'bronze', trips: 2, notes: '' },
  { id: 5, name: 'Ana Beatriz Souza', email: 'ana.souza@email.com', phone: '+55 31 98765-4005', document: '345.678.901-23', country: 'Brasil', tier: 'prata', trips: 5, notes: 'Lua de mel reservada para Maldivas.' },
  { id: 6, name: 'Luca Romano', email: 'luca.romano@email.com', phone: '+39 06 5555-4006', document: 'YA1234567', country: 'Itália', tier: 'bronze', trips: 1, notes: '' },
  { id: 7, name: 'Camila Ribeiro', email: 'camila.r@email.com', phone: '+55 41 99123-4007', document: '456.789.012-34', country: 'Brasil', tier: 'ouro', trips: 14, notes: 'Cliente corporativa. Faturamento mensal.' },
  { id: 8, name: 'Pedro Gonçalves', email: 'pedro.g@email.com', phone: '+351 21 555-4008', document: 'PT9988776', country: 'Portugal', tier: 'prata', trips: 7, notes: '' },
  { id: 9, name: 'Yuki Tanaka', email: 'yuki.tanaka@email.com', phone: '+81 3 5555-4009', document: 'TK4455667', country: 'Japão', tier: 'bronze', trips: 3, notes: '' },
  { id: 10, name: 'Fernanda Lima', email: 'fernanda.lima@email.com', phone: '+55 11 98000-4010', document: '567.890.123-45', country: 'Brasil', tier: 'prata', trips: 4, notes: '' },
  { id: 11, name: 'Diego Martínez', email: 'diego.m@email.com', phone: '+54 11 5555-4011', document: 'AR3344556', country: 'Argentina', tier: 'bronze', trips: 2, notes: '' },
  { id: 12, name: 'Helena Castro', email: 'helena.castro@email.com', phone: '+55 51 99888-4012', document: '678.901.234-56', country: 'Brasil', tier: 'ouro', trips: 11, notes: 'Sempre viaja em classe executiva.' },
  { id: 13, name: 'Tiago Fernandes', email: 'tiago.f@email.com', phone: '+351 22 555-4013', document: 'PT1122334', country: 'Portugal', tier: 'bronze', trips: 1, notes: '' },
  { id: 14, name: 'Beatriz Nunes', email: 'beatriz.nunes@email.com', phone: '+55 85 99777-4014', document: '789.012.345-67', country: 'Brasil', tier: 'prata', trips: 6, notes: '' },
  { id: 15, name: 'Robert Smith', email: 'robert.smith@email.com', phone: '+44 20 5555-4015', document: 'UK5566778', country: 'Reino Unido', tier: 'bronze', trips: 2, notes: '' },
  { id: 16, name: 'Larissa Mendes', email: 'larissa.m@email.com', phone: '+55 71 98666-4016', document: '890.123.456-78', country: 'Brasil', tier: 'prata', trips: 5, notes: '' },
  { id: 17, name: 'Mateo García', email: 'mateo.garcia@email.com', phone: '+34 91 555-4017', document: 'ES7788990', country: 'Espanha', tier: 'bronze', trips: 1, notes: '' },
  { id: 18, name: 'Juliana Costa', email: 'juliana.costa@email.com', phone: '+55 11 98555-4018', document: '901.234.567-89', country: 'Brasil', tier: 'ouro', trips: 10, notes: 'Cliente preferencial. Aniversário em julho.' },
]

// ---- Bookings (30) ------------------------------------------------------

interface BookingSeed {
  type: Booking['type']
  clientId: number
  ref: string
  title: string
  dest: string
  start: number
  span: number
  travelers: number
  status: Booking['status']
  total: number
  paidPct: number
}

const BOOKING_SEEDS: BookingSeed[] = [
  { type: 'pacote', clientId: 1, ref: 'paris-romantica-7-dias', title: 'Paris Romântica', dest: 'paris', start: 14, span: 7, travelers: 2, status: 'confirmada', total: 17980, paidPct: 1 },
  { type: 'pacote', clientId: 5, ref: 'maldivas-luxo-7-dias', title: 'Maldivas — Bangalô sobre o Mar', dest: 'maldivas', start: 40, span: 7, travelers: 2, status: 'confirmada', total: 37980, paidPct: 0.5 },
  { type: 'voo', clientId: 4, ref: 'GRU-JFK', title: 'GRU → JFK (American)', dest: 'nova-york', start: 6, span: 0, travelers: 1, status: 'confirmada', total: 3980, paidPct: 1 },
  { type: 'hotel', clientId: 2, ref: 'riviera-cancun', title: 'Riviera Cancún Resort', dest: 'cancun', start: 20, span: 5, travelers: 4, status: 'pendente', total: 7400, paidPct: 0 },
  { type: 'pacote', clientId: 7, ref: 'toquio-cultura-9-dias', title: 'Tóquio & Kyoto', dest: 'toquio', start: 60, span: 9, travelers: 1, status: 'confirmada', total: 12490, paidPct: 1 },
  { type: 'pacote', clientId: 3, ref: 'cancun-all-inclusive-6-dias', title: 'Cancún All-Inclusive', dest: 'cancun', start: -10, span: 6, travelers: 2, status: 'concluida', total: 10580, paidPct: 1 },
  { type: 'voo', clientId: 11, ref: 'GRU-EZE', title: 'GRU → EZE (Aerolíneas)', dest: 'buenos-aires', start: 3, span: 0, travelers: 2, status: 'confirmada', total: 2380, paidPct: 1 },
  { type: 'hotel', clientId: 12, ref: 'copacabana-palace', title: 'Copacabana Palace', dest: 'rio-de-janeiro', start: 9, span: 3, travelers: 2, status: 'confirmada', total: 3870, paidPct: 0.5 },
  { type: 'pacote', clientId: 8, ref: 'lisboa-porto-8-dias', title: 'Lisboa & Porto', dest: 'lisboa', start: 30, span: 8, travelers: 2, status: 'pendente', total: 14980, paidPct: 0 },
  { type: 'pacote', clientId: 1, ref: 'rio-completo-5-dias', title: 'Rio de Janeiro Completo', dest: 'rio-de-janeiro', start: -45, span: 5, travelers: 2, status: 'concluida', total: 4780, paidPct: 1 },
  { type: 'pacote', clientId: 6, ref: 'roma-classica-6-dias', title: 'Roma Clássica', dest: 'roma', start: 22, span: 6, travelers: 2, status: 'confirmada', total: 13980, paidPct: 0.5 },
  { type: 'voo', clientId: 9, ref: 'GRU-HND', title: 'GRU → HND (ANA)', dest: 'toquio', start: 50, span: 0, travelers: 1, status: 'pendente', total: 6480, paidPct: 0 },
  { type: 'hotel', clientId: 10, ref: 'hotel-marais', title: 'Hôtel Marais', dest: 'paris', start: 18, span: 4, travelers: 2, status: 'confirmada', total: 3560, paidPct: 1 },
  { type: 'pacote', clientId: 14, ref: 'noronha-mergulho-6-dias', title: 'Noronha — Mergulho & Natureza', dest: 'fernando-de-noronha', start: 35, span: 6, travelers: 2, status: 'confirmada', total: 11780, paidPct: 0.5 },
  { type: 'pacote', clientId: 2, ref: 'cancun-familia-7-dias', title: 'Cancún em Família', dest: 'cancun', start: 70, span: 7, travelers: 4, status: 'pendente', total: 27160, paidPct: 0 },
  { type: 'voo', clientId: 15, ref: 'GRU-CDG', title: 'GRU → CDG (LATAM)', dest: 'paris', start: 12, span: 0, travelers: 2, status: 'confirmada', total: 8360, paidPct: 1 },
  { type: 'hotel', clientId: 16, ref: 'maya-beach', title: 'Maya Beach Hotel', dest: 'cancun', start: -20, span: 5, travelers: 2, status: 'concluida', total: 4900, paidPct: 1 },
  { type: 'pacote', clientId: 18, ref: 'buenos-aires-tango-4-dias', title: 'Buenos Aires Express', dest: 'buenos-aires', start: 5, span: 4, travelers: 2, status: 'confirmada', total: 3980, paidPct: 1 },
  { type: 'pacote', clientId: 12, ref: 'paris-romantica-7-dias', title: 'Paris Romântica', dest: 'paris', start: -60, span: 7, travelers: 2, status: 'concluida', total: 17980, paidPct: 1 },
  { type: 'voo', clientId: 17, ref: 'GRU-FCO', title: 'GRU → FCO (Alitalia)', dest: 'roma', start: 28, span: 0, travelers: 1, status: 'pendente', total: 4290, paidPct: 0 },
  { type: 'hotel', clientId: 7, ref: 'shinjuku-tower', title: 'Shinjuku Tower Hotel', dest: 'toquio', start: 62, span: 8, travelers: 1, status: 'confirmada', total: 9520, paidPct: 0.5 },
  { type: 'pacote', clientId: 13, ref: 'rio-carnaval-4-dias', title: 'Rio — Carnaval', dest: 'rio-de-janeiro', start: 250, span: 4, travelers: 2, status: 'confirmada', total: 6980, paidPct: 0.5 },
  { type: 'voo', clientId: 5, ref: 'GRU-MLE', title: 'GRU → MLE (Qatar)', dest: 'maldivas', start: 40, span: 0, travelers: 2, status: 'confirmada', total: 39600, paidPct: 1 },
  { type: 'hotel', clientId: 3, ref: 'roma-antica', title: 'Roma Antica Suites', dest: 'roma', start: -5, span: 5, travelers: 2, status: 'concluida', total: 4300, paidPct: 1 },
  { type: 'pacote', clientId: 4, ref: 'nova-york-essencial-6-dias', title: 'Nova York Essencial', dest: 'nova-york', start: 16, span: 6, travelers: 1, status: 'cancelada', total: 7890, paidPct: 0 },
  { type: 'pacote', clientId: 10, ref: 'rio-completo-5-dias', title: 'Rio de Janeiro Completo', dest: 'rio-de-janeiro', start: 8, span: 5, travelers: 3, status: 'confirmada', total: 7170, paidPct: 0.5 },
  { type: 'hotel', clientId: 11, ref: 'arpoador-inn', title: 'Arpoador Inn', dest: 'rio-de-janeiro', start: 4, span: 3, travelers: 2, status: 'pendente', total: 1260, paidPct: 0 },
  { type: 'voo', clientId: 8, ref: 'GIG-LIS', title: 'GIG → LIS (TAP)', dest: 'lisboa', start: 31, span: 0, travelers: 2, status: 'confirmada', total: 6980, paidPct: 1 },
  { type: 'pacote', clientId: 1, ref: 'cancun-all-inclusive-6-dias', title: 'Cancún All-Inclusive', dest: 'cancun', start: -90, span: 6, travelers: 2, status: 'concluida', total: 10580, paidPct: 1 },
  { type: 'hotel', clientId: 18, ref: 'overwater-maldives', title: 'Overwater Maldives', dest: 'maldivas', start: 45, span: 6, travelers: 2, status: 'pendente', total: 25200, paidPct: 0 },
]

export const BOOKINGS: Booking[] = BOOKING_SEEDS.map((s, i) => {
  const id = 2001 + i
  const start = iso(s.start)
  return {
    id,
    code: `TV-${id}`,
    type: s.type,
    clientId: s.clientId,
    refSlug: s.ref,
    title: s.title,
    destinationSlug: s.dest,
    startDate: start,
    endDate: iso(s.start + (s.span || 1)),
    travelers: s.travelers,
    status: s.status,
    total: s.total,
    paid: Math.round(s.total * s.paidPct),
    createdAt: iso(s.start - 30),
  }
})

// ---- Dashboard period series (last 6 months) ----------------------------

export const REVENUE_SERIES = {
  categories: ['Dez', 'Jan', 'Fev', 'Mar', 'Abr', 'Mai'],
  /** bookings closed per month */
  bookings: [38, 42, 51, 47, 63, 58],
  /** revenue per month (BRL, thousands shown as raw) */
  revenue: [312000, 348000, 421000, 389000, 502000, 476000],
}
