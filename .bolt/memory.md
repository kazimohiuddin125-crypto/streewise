# Project memory

## Product intent & audience

- "Streetwise" — premium fashion e-commerce for modern everyday essentials, based in Dhaka, ships worldwide. Being rebuilt in 3 parts to a high-end standard; Part 1 (design system, announcement bar, header/nav, search overlay, cart drawer, mobile menu) is done; Parts 2–3 pending.

## Brand personality & voice

- Confident, minimal, editorial. Serif display headlines; restrained copy; mono uppercase micro-labels. Not playful or loud.
- Earlier tagline "The new everyday." used in hero/footer as brand statement.

## Visual design & UX direction

- Tokens as CSS variables: cream `#F6F5F1` bg, near-black `#141414` text/buttons/footer, grey `#8A8A85` secondary, sand `#ECE6DC` soft sections, lime `#C6F03D` tiny accents only (dots/badges/hover details), sale red `#B23A2B`. All green sections removed (old green footer/newsletter replaced with dark/sand treatments).
- Type: serif display (64/72 desktop → 40/44 mobile), H2 40/48 → 28/34, body 16/26, 11px mono uppercase labels at 0.12em letter-spacing.
- Spacing scale 4–120; sections 120px vertical desktop / 64px mobile; max width 1320px, 48px side padding desktop / 16px mobile.
- Buttons: primary black/cream, no radius, arrow icon (arrow slides 4px on hover, bg lightens); secondary underline+arrow. Min height 52px, tap target 44px.
- Motion: cubic-bezier(0.22, 1, 0.36, 1), 400–700ms; scroll fade-up sections; `prefers-reduced-motion` respected.
- Reusable components: Button, SectionHeading, ProductCard, Badge, Accordion, Drawer. Placeholder products live in one shared data file.
- Header: sticky, cream, 1px bottom border, shadow on scroll; desktop nav left (Shop mega menu: 3 link columns + 2 image cards), centered logo, Search/Bag right; mobile <768px is 60px 3-col grid (hamburger | logo | icons), bag count badge.
- Search: full-width top overlay with large input, popular-search chips, live product suggestions. Bag: right drawer with qty stepper, subtotal, free-shipping progress bar, empty state. Mobile menu: left slide-out 88% width, dim overlay, expandable Collections submenu, red Sale link, two gradient image tiles, utility rows; body scroll lock, closes on overlay tap/Escape.
- Announcement bar: 36px black, mono uppercase, truncates with ellipsis on mobile.
- Logo rule: existing logo is never redesigned/recolored — layout fixes around it; scale only as last resort.

## Decisions, constraints & rationale

- Vite + React (JSX, Tailwind, lucide-react icons, `@/` alias) per `.bolt/prompt` global instructions.
- Project root `/home/project`; earlier nested `project/` folder flattened to fix ENOENT build failure.
- Part 1 styling implemented as a CSS layer (tokens, sticky header, mega menu, search overlay, cart drawer, mobile menu) with green styles fully removed; lime unified to token color. Build + type-check pass.
- Responsive verified only via CSS reasoning (no browser in environment); breakpoints checked: 360/390/430/768/1024/1280/1536.

## Open questions & assumptions

- Parts 2 and 3 of the rebuild are not yet specified; waiting on user.
- Signup form backend/behavior undefined (no known submission endpoint).
- Responsive behavior not visually confirmed — verify in a real browser when possible.
- Placeholder product data is temporary until real Streetwise content/images exist.