import { photo } from './photos'

export const routes = [
  ['Delhi', 'Jaipur', 550, 330],
  ['Bhopal', 'Indore', 350, 225],
  ['Mumbai', 'Pune', 450, 210],
  ['Bangalore', 'Chennai', 650, 390],
  ['Hyderabad', 'Vijayawada', 500, 300],
  ['Ahmedabad', 'Udaipur', 600, 300],
]

// Expand every route to work in both directions
const allRoutes = routes.flatMap(([from, to, baseFare, mins], r) => [
  { key: `${r}`, from, to, baseFare, mins },
  { key: `${r}r`, from: to, to: from, baseFare, mins },
])

// [operatorName, busType, priceMultiplier, departure24h, rating, reviews, amenities]
const kinds = [
  [
    'Northline Travels',
    'AC Sleeper',
    1.6,
    '21:30',
    4.6,
    1240,
    'AC • Wi-Fi • Charging • Blanket',
  ],
  [
    'CityHop Express',
    'AC Seater',
    1.2,
    '07:00',
    4.2,
    860,
    'AC • Water bottle • Reading light',
  ],
  [
    'Sahyatri Lines',
    'Non-AC Seater',
    0.8,
    '14:15',
    3.7,
    530,
    'Charging • Live tracking',
  ],
]

export const buses = allRoutes.flatMap(({ key, from, to, baseFare, mins }) =>
  kinds.map(([name, type, multiplier, dep, rating, reviews, amenities], k) => ({
    id: `${key}-${k}`,
    from,
    to,
    name,
    type,
    dep,
    mins,
    rating,
    reviews,
    amenities,
    price: Math.round(baseFare * multiplier),
    seats: Array.from(
      { length: type.includes('Sleeper') ? 24 : 32 },
      (_, i) => `S${i + 1}`
    ),
    booked: [2, 7, 11, 18].map(n => `S${n + k}`),
    female: ['S5', 'S6'],
    boarding: `${from} Central Bus Stand`,
    dropping: `${to} Main Bus Stand`,
  }))
)

export const cities = [...new Set(routes.flatMap(([from, to]) => [from, to]))]

export const today = () => new Date().toLocaleDateString('en-CA')

export const duration = mins => `${Math.floor(mins / 60)}h ${mins % 60}m`

export const arrival = b => {
  const [h, m] = b.dep.split(':').map(Number)
  const total = h * 60 + m + b.mins
  const hh = String(Math.floor(total / 60) % 24).padStart(2, '0')
  const mm = String(total % 60).padStart(2, '0')
  return `${hh}:${mm}${total >= 1440 ? ' (+1 day)' : ''}`
}

export const fare = (price, count) => {
  const base = price * count
  const tax = Math.round(base * 0.05)
  const fee = count ? 25 : 0
  return { base, tax, fee, total: base + tax + fee }
}

export const t12 = t => {
  const [hStr, rest] = t.split(':')
  const h = Number(hStr)
  const mins = rest.slice(0, 2)
  const suffix = rest.slice(2) // e.g., ' (+1 day)'
  return `${h % 12 || 12}:${mins} ${h < 12 ? 'AM' : 'PM'}${suffix}`
}

export const nice = d => {
  const [y, m, day] = d.split('-').map(Number)
  return new Date(y, m - 1, day).toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export const img = id => photo(+id.split('-')[1], 600)
