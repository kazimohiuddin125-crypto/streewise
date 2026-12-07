# Project memory

## Product intent & audience

- "Streetwise" is a storefront/e-commerce brand site built with Vite + React (JSX, Tailwind); exact product range not yet inferred beyond retail context (has Shop, payment, legal links).

## Brand personality & voice

- Premium editorial tone: large serif display statements ("The new everyday."), minimal, restrained copy; not playful or loud.
- Tagline "The new everyday." used in hero/footer as brand statement.

## Visual design & UX direction

- Core palette: near-black `#141414` background, cream `#F6F5F1` text, muted grey `#8A8A85` secondary text; single lime accent dot only (from hero) — green/lime as a dominant color is considered unprofessional and off-brand.
- Typography: serif display font for large statements; small uppercase monospace headings with 0.1em letter-spacing for section/link group labels; 14px links with subtle hover underline.
- Footer pattern (established): top = large display statement + underline-style email input with arrow button; middle = 4 link columns (Shop, Company, Support, Follow us); bottom = full-width oversized low-opacity logo, thin divider, copyright left / payment & legal links right.
- Spacing: generous — 80px vertical on desktop, 56px on mobile; mobile uses 2-column link grid and full-width signup with no overflow.
- Overall site likely dark, high-contrast, editorial-minimal with consistent layout language.

## Decisions, constraints & rationale

- Project root is `/home/project` (deployment pipeline requires `package.json` there); a nested `project/` folder was flattened to fix ENOENT build failure; build verified after restructuring.
- Green footer fully removed and replaced with dark editorial footer; old lime hover treatments dropped.
- Build and type-check pass after footer redesign.

## Open questions & assumptions

- Assumption: no tooling depends on the old nested `project/` path (only confirmed by successful build).
- Hero uses a lime dot accent and serif display font — verify remaining pages align with this palette/typography.
- Signup form backend/behavior not yet defined (no known submission endpoint).