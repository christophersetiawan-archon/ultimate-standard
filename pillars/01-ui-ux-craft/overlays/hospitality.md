# Overlay: Hospitality Websites

Surface-specific deltas from `hospitality-websites`. Universal rules live in [../../../core/DO.md](../../../core/DO.md) and [../DO.md](../DO.md).

## 1. Above the Fold & Navigation

- **Hero:** Appetizing real photo, one positioning line (`<= 12` words: what you serve, where, why it matters), and **one dominant CTA** (`Reserve a Table` or `Order Online`). Demote the secondary CTA to outline/muted style below the fold, in sticky mobile header, and in footer.
- **Always visible:** Hours (dynamic: "Open now until X", switching to pre-order when closed), location with map link, tap-to-call phone, and booking button in or directly below header on every page.
- **Social proof:** Rating stars + review count, press/award badges near the CTA. Reviews with dates near decision points.
- **Verb-led navigation:** `View Menu`, `Reserve Table`, `Order Now`, `Private Events`. No clever naming.

## 2. Mobile & Menu

- **Mobile-first:** Test `375-390px`. Sticky bottom CTA bar so Reserve/Order is one tap away. Tap-to-call phone links everywhere.
- **HTML menu only:** Scannable sections with prices, descriptions, and dietary/allergen labels (vegan, vegetarian, gluten-free, allergens). Keep menu within `<= 3` taps.
- **Signature photos only:** Photograph the `3-5` signature dishes and specials, not every item.
- **Current parity:** Prices match in-house menu and ordering platforms. Place Order/Reserve CTA beside menu items and at the bottom of the menu page.

## 3. Booking, Ordering & Trust

- **Dedicated embed page:** Hero links to `/reservations` or `/order`; embed third-party widgets on that dedicated page (never in the hero). Preconnect to third-party domains.
- **Reservation flow:** Preselect common party sizes and time windows, show availability immediately, accept special requests (allergies, seating, celebrations).
- **Ordering flow:** Split pickup vs delivery first, persistent cart across pages, short checkout (no forced account creation), transparent fees and ETA. Prefer first-party ordering (Toast, ChowNow, Olo, Square); add marketplace deep links for reach. Confirm, remind, modify, and cancel must all work without dead ends.
- **Extras:** Dedicated Events / Private Dining inquiry page when offered. Promote gift cards above the fold 2 weeks before major holidays. Display parking, valet, transit, and accessibility notes. State clear value on email/SMS capture.

## 4. Technical & Schema

- **Performance:** `LCP <= 2.5 s` on 4G tested on a real phone for homepage, menu, and order pages. `INP <= 200 ms`.
- **Schema & NAP:** `Restaurant` / `LocalBusiness` and `Menu` / `MenuItem` JSON-LD. Keep NAP (name, address, phone) identical across site, Google Business Profile, and top directories. Follow JSON-LD rules in [indonesian-copy-and-bilingual-seo.md](indonesian-copy-and-bilingual-seo.md) (no self-serving `review`/`aggregateRating` on own `LocalBusiness`).

## Overlay Hard Bans

- Never show 2 or 3 equally weighted hero CTAs (pick one dominant; demote others).
- Never use autoplaying hero video/audio, rotating hero sliders, or blocking arrival newsletter popups.
- Never publish menus as downloadable PDFs, flat images, or infinite scroll.
- Never bury hours/location/contact in the footer, force account creation at checkout, or reset carts between pages.
