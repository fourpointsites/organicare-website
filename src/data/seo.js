// Per-route metadata. Used by the runtime <Seo /> component and by scripts/postbuild.mjs
// (which pre-renders the tags into each route's HTML for crawlers).

export const PAGES = {
  '/': {
    title: 'Dry Cleaners in Walnut Creek, CA | OrganiCare Dry Cleaners',
    description:
      'OrganiCare Dry Cleaners at Palos Verdes Mall in Walnut Creek, CA: dry cleaning, clothing alterations and shoe repair. Call (925) 687-6969.',
  },
  '/services': {
    title: 'Dry Cleaning, Alterations & Shoe Repair in Walnut Creek | OrganiCare',
    description:
      'Professional garment care in Walnut Creek: dry cleaning, clothing alterations, stain treatment, and shoe repair and resoling at OrganiCare Dry Cleaners.',
  },
  '/about': {
    title: 'About OrganiCare | Garment Care in Walnut Creek, CA',
    description:
      'How OrganiCare Dry Cleaners approaches garment care in Walnut Creek: close attention to each piece, honest advice and dependable local service.',
  },
  '/contact': {
    title: 'Contact & Hours | OrganiCare Dry Cleaners, Walnut Creek',
    description:
      'Visit OrganiCare Dry Cleaners at 1545 Palos Verdes Mall, Walnut Creek, CA 94597, call (925) 687-6969, get directions and see business hours.',
  },
}

export const NOT_FOUND = {
  title: 'Page not found | OrganiCare Dry Cleaners',
  description: 'This page could not be found.',
}
