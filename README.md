# OrganiCare Dry Cleaners website

React + Vite, plain modern CSS, Lucide icons. Four pages (Home, Services, About, Contact) plus a 404.

```bash
npm install
npm run dev       # local development
npm run build     # production build + SEO pre-render (dist/)
npm run preview   # serve the production build
```

## Deploy (GitHub → Vercel)

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project**, import the repo. Framework preset **Vite** is detected; `vercel.json` handles routing and caching.
3. Add environment variables (see `.env.example`): optionally `VITE_SITE_URL` (otherwise Vercel's production URL is used for canonical tags and the sitemap) and one of the contact-form variables below.

`npm run build` pre-renders unique `<title>`, description, Open Graph, canonical and LocalBusiness JSON-LD into each route's HTML, and writes `sitemap.xml` and `robots.txt`.

## Contact form: configuration needed

There is no backend, so the form never pretends to send. Pick one:

| Variable | Behavior |
|---|---|
| `VITE_FORM_ENDPOINT` | POSTs JSON to a form service (e.g. a Formspree form URL). Success/failure shown is real. **Recommended.** |
| `VITE_CONTACT_EMAIL` | Opens the visitor's email app with the message filled in. |
| neither (current) | Copies the message and tells the visitor *nothing has been sent*, pointing to the phone number. |

## Photography

No photos are bundled (none could be sourced here). Drop files into `src/assets/photos/` named for each slot; see `src/assets/photos/README.md` for the shot list. Empty slots show a quiet tonal panel, never a broken image. Use real photos, ideally of the shop itself.

## Verify before launch (owner to confirm)

Content was built from the business's claimed Yelp profile and public directories. Please confirm:

- **Weekday closing time.** Yelp (business-claimed) says 7:00 pm; several directories say 6:30 pm. The site uses 7:00 pm. Edit `HOURS` in `src/data/business.js`. Hours are deliberately **not** in the structured data until confirmed.
- **Free pickup and delivery** terms (service area, scheduling). The site says to call.
- **Eco-green claim.** Phrased as "OrganiCare describes its dry cleaning as eco-green." No certification is claimed. Add specifics only if the shop can back them.
- **Services.** Only dry cleaning, alterations/mending, stain treatment and shoe cleaning/repair/resoling/shining are presented as offered. "Specialty Garment Care" is framed as call-first, not a confirmed service. An earlier listing also named carpet/upholstery stain treatment; it is left out until confirmed.
- **Business history.** Sources conflict on when the business started, so none is stated.
- **Email address and social links** are not included because none were verified.
- Another listing, "Norcal Organicare" (different phone, other address), appears in directories. This site uses (925) 687-6969 at 1545 Palos Verdes Mall as specified.

All business facts live in `src/data/business.js` and `src/data/services.js`.

## Turnaround and pickup/delivery details (owner to fill in)

No public listing states how long dry cleaning takes, or the pickup/delivery area, days or minimum, so none are invented.
Until they are filled in, the site shows "Ask for a ready time when you drop off" and "Call to check your address".

Edit `TURNAROUND` and `PICKUP_DELIVERY` at the bottom of `src/data/business.js`. Anything set appears automatically on the
home page and Services page (a `minimum` or `rush` line appears only when set). The business does list *free pickup and
delivery for dry cleaning and alterations*; that part is already shown.
