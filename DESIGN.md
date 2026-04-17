# Design Brief: UnscriptedMemories.blr

**Tone:** Sophisticated, empathetic, enchanting luxury brand positioning. Premium event planning for Bangalore's elite, bridging meticulous planning with the magic of the unexpected.

**Differentiation:** High-quality emotive photography anchors every section. Monochromatic constraint (light pink) with rose gold deployed sparingly for hierarchy and interactive moments. Modal-driven CTA creates intimacy and intent.

## Palette (OKLCH)

| Role              | Light Mode          | Dark Mode           | Purpose                         |
| :---------------- | :------------------ | :------------------ | :------------------------------ |
| Background        | 0.98 0.01 45        | 0.12 0.01 45        | Primary surface                 |
| Foreground        | 0.15 0 0            | 0.95 0 0            | Primary text (deep charcoal)    |
| Card              | 0.96 0.02 45        | 0.16 0.01 45        | Elevated content, blush tint    |
| Primary (Accent)  | 0.55 0.11 35        | 0.72 0.12 38        | Rose gold for buttons, highlights |
| Muted             | 0.92 0.01 45        | 0.22 0.01 45        | Secondary backgrounds           |
| Border            | 0.91 0.01 45        | 0.25 0.01 45        | Subtle dividers, hairlines      |
| Destructive       | 0.55 0.22 25        | 0.65 0.19 22        | Alerts only                     |

## Typography

| Role     | Font     | Usage                              | Weight |
| :------- | :------- | :--------------------------------- | :----- |
| Display  | Fraunces | H1, H2, headings, brand wordmark   | 700    |
| Body     | Lora     | Paragraph, labels, UI text         | 400    |
| Mono     | GeistMono | Code blocks, technical references  | 400    |

## Elevation & Depth

- **Cards:** `shadow-luxury` (0 4px 16px, 8% opacity) — default card state
- **Hover/Focus:** `shadow-luxury-hover` (0 8px 24px, 12% opacity) — interactive lift
- **Borders:** Hairline 0.5px on `border` token, visible only on card edges and form inputs
- **Radius:** 12px default (`--radius`), consistent soft corners throughout

## Structural Zones

| Zone            | Background     | Border        | Depth               | Typography         |
| :-------------- | :------------- | :------------ | :------------------ | :------------------ |
| Header/Nav      | card           | border bottom | `shadow-luxury`     | foreground (bold)   |
| Hero            | background     | none          | photography overlay | display (serif)     |
| Section Cards   | card           | subtle border | `shadow-luxury`     | foreground body     |
| CTA Buttons     | primary        | none          | `shadow-luxury-hover` | primary-foreground  |
| Footer          | muted          | border top    | flat                | foreground muted    |
| Modal Overlay   | popover        | none          | shadow + backdrop   | foreground body     |

## Spacing & Rhythm

- **Micro:** 4px, 8px — gaps between inline elements
- **Small:** 12px, 16px — padding inside cards
- **Medium:** 24px, 32px — section gutters, headline spacing
- **Large:** 48px, 64px — full section vertical rhythm
- **Breathing room:** Generous whitespace around imagery; never cramped

## Component Patterns

- **Buttons:** Rose gold primary, soft rounded (12px), `transition-smooth` on hover/focus
- **Cards:** Blush background, subtle border, `shadow-luxury`, 16px padding, gallery images full-bleed
- **Form Inputs:** Pale background (input token), visible border, 12px radius, `transition-smooth` on focus (ring color: accent)
- **Testimonials:** Quote card with left rose gold border accent (4px), author photo circle (60px), soft italic body text
- **Hero CTA:** "Plan Your Surprise" button, rose gold primary, 48px height, font-display weight 700

## Motion

- **Default:** `transition-smooth` (0.3s cubic-bezier(0.4, 0, 0.2, 1)) on all interactive states
- **Entrance:** Fade-in on scroll (light opacity change, no bounce)
- **Hover:** Lift on card (`shadow-luxury` → `shadow-luxury-hover`), color shift on buttons (darken rose gold)

## Constraints

- **No dark mode toggle** (light only for this brand)
- **No animations** beyond smooth transitions
- **No generic AI aesthetics:** Color palette is intentional; typography is premium serif-forward
- **Photography is non-negotiable:** Every section should feature high-quality, emotive imagery
- **Rose gold accent restraint:** Used only for CTAs, highlights, and focus states — never as background

## Signature Detail

Modal overlay for "Plan Your Surprise" creates boutique, intimate experience. Contact form sits in floating popover (not separate page), reinforcing the "we handle the script" promise by keeping the user in the experience.
