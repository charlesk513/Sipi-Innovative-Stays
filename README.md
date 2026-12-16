# Sipi Innovative Stays — Signature Redesign

A responsive, image-led hospitality website concept built as a lightweight static frontend. It preserves the supplied site content and business details while presenting them in a more contemporary editorial hospitality design.

## Run locally

No package manager, framework installation or build step is required.

```bash
cd sipi-redesign
python3 -m http.server 5500
```

Open `http://localhost:5500` in your browser.

## Project structure

- `index.html` — semantic page structure and business content
- `styles.css` — responsive design system, visual effects and layouts
- `script.js` — mobile navigation, scroll progress, section navigation, image viewer and reveal effects
- `assets/sipi-logo.webp` — the supplied Sipi Innovative Stays logo
- `assets/images/` — all local photography and original menu artwork

## Image placement policy

Every photograph has one deliberate content placement; photographs are not repeated to fill layout space.

- `sipi-falls-hikers.webp` — hero photograph
- `waterfall-hike.webp` — waterfall hiking experience
- `sipi-landscape-guests.webp` — destination introduction
- `guest-room.webp` — luxury room accommodation card (newly supplied)
- `property-sunset.webp` — property / tented-stay card (newly supplied)
- `sipi-coffee-tour.webp` — coffee tour
- `sipi-ziplining.webp` — zip lining
- `sipi-abseiling.webp` — abseiling
- `sipi-birdwatching.webp` — bird watching
- `altitude-training-centre.webp` — high-altitude training centre visit
- Three menu images — dining section

The original logo artwork supplied for this redesign is used in the header and footer. Reusing the logo as a brand mark is intentional; the photographic assets themselves are not duplicated across content sections.

## Modern frontend features

- Responsive layouts and fluid typography for mobile, tablet and desktop
- Sticky, compacting navigation with active-section indication
- Scroll progress indicator and restrained reveal effects
- Native `<dialog>` image viewer with keyboard support
- Mobile persistent enquiry action
- Reduced-motion support and visible keyboard focus
- Locally bundled WebP assets to avoid depending on the live site's image URLs
- Open Graph metadata and semantic HTML

## Business and production notes

- This is an independent redesign concept; it does not modify or connect to the live website's Odoo/CMS backend.
- Enquiry links open WhatsApp using the publicly displayed business number. No booking, payment or customer-data backend is connected.
- Business descriptions, prices, opening hours, testimonials, amenities and contact information are retained from the supplied page content and should be reconfirmed with the owner before launch.
- The sunset photograph shows the property grounds; it is not represented as a photograph of a tent interior.
- Confirm image usage rights and obtain approval for the logo, photographs and testimonial before production deployment.
- Google Fonts are loaded online with system fallbacks.

## Recommended final checks before handover

1. Confirm accommodation and activity prices and availability.
2. Verify the contact number, email and WhatsApp enquiry workflow.
3. Confirm whether the current guest testimonial is approved for continued publication.
4. Test all layouts on actual phones and desktop browsers.
5. Connect the owner's preferred domain and analytics only with authorisation.
