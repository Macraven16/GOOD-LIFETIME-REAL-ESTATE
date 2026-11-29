# Good Lifetime Real Estate website

Static website for Good Lifetime Real Estate Ltd Company, a real estate company in Greater Accra, Ghana. It's owned by the same person as F.A Global Estate Limited (sister site in `~/Desktop/F.A GLOBAL ESTATE LIMITED/website`). The two companies do the same work, but this site is meant to look different from FA Global's.

## Files
- `index.html`: home page (hero, services tabs, land sites, gallery, buying steps, FAQ, contact form).
- `property-sales.html`, `land-sales.html`, `real-estate-development.html`, `building-construction.html`: one page per service.
- `404.html`: page-not-found page.
- `assets/css/style.css`: all styles, shared by every page.
- `assets/js/main.js`: all scripts (menu, Services dropdown, tabs, gallery, enquiry form, video handling). Each part checks whether its elements exist, so the same file works on every page.
- `assets/images/`: logo and photos copied from the FA Global site.
- `assets/video/`: land drone videos and their poster images (copied from FA Global).
- `vercel.json`: clean URLs (`/land-sales` instead of `/land-sales.html`) and asset caching, same as FA Global.

The header and footer are repeated in every HTML file. If you change the nav or footer, change it in all 6 pages.

## Run locally
```bash
python3 -m http.server 8000
```
Then open http://localhost:8000.

## Pages
- Home: the Services dropdown links to the four service pages. Land site cards link to `land-sales.html#borteyman`, `#kubekro` and `#otsebleku`.
- Service pages all follow the same layout: blue header with breadcrumb and photo, feature rows (photo + text, alternating sides), photo mosaic, 4 steps, blue call-to-action band, "Our other services" links.
- Land sales: Borteyman, Kubekro and Otsebleku have drone videos. Tema Community 22, Katamanso and Gbetsile are listed under "More locations" with no media yet.
- The "Send an enquiry" buttons go to `index.html?interest=...&loc=...#contact`, and main.js pre-fills the form from those values.

Land sites and gallery photos for the home page are arrays (`SITES`, `PHOTOS`) at the top of `assets/js/main.js`.

## Business details (same as FA Global)
- Office phone: +233 24 453 4232
- WhatsApp: +233 20 815 3639 (the form sends to wa.me/233208153639)
- Office: Kubekro No. 2, Cemetery Junction, Kpone Katamanso Municipal Assembly, Greater Accra
- Hours: Mon to Fri 8am to 5pm, Sat 8am to 2pm
- Email: info@goodlifetimerealestate.com (top bar on larger screens, contact section, footer)

## Design
- Fonts: Montserrat (headings, 800) and Nunito Sans (body), from Google Fonts.
- Colours: royal blue `#0b55d6`, deep blue `#06246b`, sky accent `#2fc0ff`, white. Supports light and dark mode through `light-dark()`.
- Mobile menu shows below 960px, and layouts stack below 600px.

## Rules
- Don't invent prices, plot sizes, testimonials, awards or company history.
- Tema Community 22, Katamanso and Gbetsile have no photos yet, so they show a "Photos coming soon" placeholder.
- FA Global is hosted on Vercel from GitHub (Macraven16/faglobalesatelimited-website). This site isn't in git or deployed yet.
- `_to_delete/` contains a scratch file that can be deleted.
