// Only services listed by the business itself (claimed Yelp profile) are presented as offered.
// "Commonly brought in" lists describe the kind of item the service is for, not a guarantee
// that any particular piece can be handled — customers are asked to check with the shop.

export const SERVICES = [
  {
    slug: 'dry-cleaning',
    num: '01',
    title: 'Professional Dry Cleaning',
    short: 'Suits, dresses, coats and the pieces that should never see a washing machine.',
    lead:
      'Dry cleaning is for fabrics and construction that water and agitation can damage: tailored jackets, wool, silk, structured dresses. Each item is looked over before it is cleaned, so spots, stains and delicate details are noticed first.',
    useful: [
      'Garments marked “dry clean only” on the care label',
      'Tailored pieces where shape and finish matter',
      'Work wardrobe, event clothing, and seasonal coats',
    ],
    items: ['Suits and blazers', 'Dresses and skirts', 'Wool trousers and sweaters', 'Silk blouses and ties', 'Coats and jackets'],
    note:
      'OrganiCare describes its dry cleaning as eco-green. Ask the team about the specific process used for your garment.',
    slot: 'dry-cleaning',
    alt: 'Freshly cleaned jackets and shirts hanging on a rail',
    option: 'Dry cleaning',
  },
  {
    slug: 'alterations',
    num: '02',
    title: 'Clothing Alterations',
    short: 'Fit adjustments and repairs, so what you already own fits the way it should.',
    lead:
      'A good fit changes how a garment looks and feels. OrganiCare offers sewing and alterations alongside its cleaning, which means a piece can be cleaned, pressed and adjusted in one place.',
    useful: [
      'Trousers, skirts and sleeves that need a new length',
      'Clothing that no longer sits right after a change in fit or style',
      'Giving a well-loved piece a longer life',
    ],
    items: ['Hems and lengths', 'Fit adjustments', 'Mending and repair', 'Everyday and dressier garments'],
    note: 'Every garment is different. Bring the piece in, or call, and the team can tell you what is possible.',
    slot: 'alterations',
    alt: 'Tailor’s measuring tape and chalk resting on dark wool fabric',
    option: 'Alterations',
  },
  {
    slug: 'shoe-repair',
    num: '03',
    title: 'Shoe Repair',
    short: 'Cleaning, shining, repair and resoling for shoes worth keeping.',
    lead:
      'Good shoes can be maintained for years. OrganiCare lists shoe cleaning, shoe shining, shoe repair and resoling, so worn soles and scuffed leather don’t have to mean replacing the pair.',
    useful: [
      'Worn soles and heels on shoes you still love',
      'Scuffed or dull leather that needs cleaning and a shine',
      'Extending the life of work and dress shoes',
    ],
    items: ['Resoling', 'Shoe repair', 'Cleaning', 'Shining'],
    note: 'Not every shoe can be resoled. Bring them in and ask what makes sense for the pair.',
    slot: 'shoe-repair',
    alt: 'Polished leather dress shoes with shoe-care brushes',
    option: 'Shoe repair',
  },
  {
    slug: 'garment-care',
    num: '04',
    title: 'Stain Treatment & Garment Care',
    short: 'Careful attention for spots, marks and everyday wear.',
    lead:
      'Stains are easiest to deal with when they are described honestly: what it is, how long ago, what has been tried. OrganiCare lists stain treatment among its services and the team will tell you what to expect.',
    useful: [
      'Spots and marks on clothing you wear often',
      'Pieces you aren’t sure how to care for',
      'Getting garments ready for an occasion',
    ],
    items: ['Stain treatment', 'Pressing and finishing', 'Care advice for different fabrics'],
    note: 'Results depend on the fabric and the stain, and nothing is guaranteed in advance.',
    slot: 'garment-care',
    alt: 'Close-up of a pressed white dress shirt collar and cuff',
    option: 'Stain treatment',
  },
  {
    slug: 'special-items',
    num: '05',
    title: 'Specialty Garment Care',
    short: 'A delicate gown, an heirloom, something unusual? Ask before you bring it in.',
    lead:
      'Some pieces call for a conversation first. If you have something delicate, sentimental or out of the ordinary, call OrganiCare and describe it. The team can say whether and how they can care for it.',
    useful: [
      'Delicate or sentimental garments',
      'Items you aren’t sure can be cleaned',
      'Questions before you commit to a service',
    ],
    items: ['Call to describe the item', 'Ask about options and timing'],
    note: 'Specialty items are handled case by case, and availability is confirmed by the shop.',
    slot: 'specialty',
    alt: 'Fine fabric texture in soft natural light',
    option: 'Something else',
  },
]

export const FORM_OPTIONS = [
  ...SERVICES.map((s) => s.option),
  'Pickup & delivery',
]
FORM_OPTIONS.splice(FORM_OPTIONS.indexOf('Something else'), 1)
FORM_OPTIONS.push('Something else')

export const PICKUP = {
  title: 'Free pickup & delivery',
  text:
    'OrganiCare lists free pickup and delivery for dry cleaning and alterations. Service area and scheduling vary, so call to ask whether it reaches you.',
}
