// Single source of truth for business facts. Edit here and the whole site updates.
// Sources: the business's claimed Yelp listing (services, hours, pickup/delivery) and
// public directories (address, phone). See README.md > "Verify before launch".

export const BIZ = {
  name: 'OrganiCare Dry Cleaners',
  short: 'OrganiCare',
  street: '1545 Palos Verdes Mall',
  city: 'Walnut Creek',
  region: 'CA',
  zip: '94597',
  phone: '(925) 687-6969',
  tel: '+19256876969',
}

export const ADDRESS_LINE = `${BIZ.street}, ${BIZ.city}, ${BIZ.region} ${BIZ.zip}`

// Directories disagree on the weekday closing time (7:00 pm on the business's own
// Yelp profile vs. 6:30 pm elsewhere). The business-claimed profile is used here.
export const HOURS = [
  ['Monday', '7:00 am – 7:00 pm'],
  ['Tuesday', '7:00 am – 7:00 pm'],
  ['Wednesday', '7:00 am – 7:00 pm'],
  ['Thursday', '7:00 am – 7:00 pm'],
  ['Friday', '7:00 am – 7:00 pm'],
  ['Saturday', '7:00 am – 5:00 pm'],
  ['Sunday', 'Closed'],
]

export const HOURS_SUMMARY = 'Mon–Fri 7–7 · Sat 7–5 · Sun closed'

const q = encodeURIComponent(`${BIZ.name}, ${ADDRESS_LINE}`)
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS_LINE)}`
export const MAP_EMBED_URL = `https://www.google.com/maps?q=${q}&output=embed`
export const MAP_VIEW_URL = `https://www.google.com/maps/search/?api=1&query=${q}`

export const NAV = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]
