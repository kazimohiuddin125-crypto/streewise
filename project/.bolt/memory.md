# Project memory

## Product intent & audience

- E-commerce clothing storefront ("Streewise") — showcase and sell apparel online.
- Positioning: premium international streetwear brand; audience is fashion-conscious streetwear shoppers.
- User has repeatedly rejected local/demo-feeling designs; benchmark is a polished **international fashion e-commerce** site (second "not professional / don't like it at all" feedback).

## Brand personality & voice

- Bold, editorial, premium fashion attitude — restrained, world-class international standard; never demo-like or experimental.
- Brand name in use: **Streewise**.

## Visual design & UX direction

- Palette: monochrome (black/bone-white) editorial imagery with restrained acid-lime accent.
- Fully rebuilt as international-style storefront: cohesive monochrome campaign imagery, clean navigation, editorial campaign hero, premium product grid, brand story, journal, newsletter, proper footer.
- Luxury spacing, refined typography, strong art direction; all decorative 3D/experimental elements removed entirely.
- Interactions: category filtering, wishlist, quick-add to bag, bag drawer, search popup, responsive mobile menu.
- Fully responsive; "international quality, not local demo" is the recurring acceptance bar.

## Decisions, constraints & rationale

- Stack: Vite + React with Tailwind, lucide-react icons, `@/` alias (per `.bolt/prompt`); no extra UI/icon packages.
- 3D effects removed entirely after two rounds of "not professional" feedback — prefer cohesive editorial imagery over interactive gimmicks.
- New monochrome image set replaced earlier mixed/3D-stage imagery for cohesion.
- Build, type, and lint checks pass after the international-style rebuild.

## Open questions & assumptions

- No backend/payments — cart is frontend-only; checkout flow TBD.
- Product data mocked; needs real inventory/pricing/CMS.
- User communicates in Bengali; site copy is English — confirm localization preference.
- Brand assets (logo, guidelines) not provided.
- Specific international reference brands not named — may need examples to calibrate further.