const todayISO = () => new Date().toLocaleDateString('en-CA')

export const isExpired = offer => Boolean(offer.expires && offer.expires < todayISO())

export const offers = [
  {
    code: 'WAY20',
    title: 'Flat 20% off',
    text: 'Up to ₹300 on any ride',
    calc: base => Math.min(base * 0.2, 300),
  },
  {
    code: 'BUS150',
    title: '₹150 off',
    text: 'Base fare of ₹1,000 or more',
    minFare: 1000,
    calc: base => (base >= 1000 ? 150 : 0),
  },
  {
    code: 'FIRST10',
    title: '10% off',
    text: 'First booking on this browser',
    first: true,
    calc: base => base * 0.1,
  },
  {
    code: 'FESTIVE25',
    title: '25% off',
    text: 'Festival offer, ended',
    expires: '2026-11-15',
    calc: base => base * 0.25,
  },
]

export const discount = (code, base, isFirst) => {
  const no = message => ({ amount: 0, message })
  const clean = String(code || '').trim().toUpperCase()

  if (!clean) return no('')

  const offer = offers.find(o => o.code === clean)
  if (!offer) return no('Code not found.')
  if (isExpired(offer)) return no('This coupon has expired.')
  if (offer.first && !isFirst) return no('Only for your first booking.')
  if (offer.minFare && base < offer.minFare) {
    return no(`Add ₹${offer.minFare - base} more to use ${offer.code}.`)
  }

  const amount = Math.min(Math.round(offer.calc(base)), base)
  return amount > 0
    ? { amount, message: `You save ₹${amount}!` }
    : no('Minimum fare not reached.')
}
