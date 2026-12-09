# Portfolio Landing Page - Design Specification

> Status: extracted from the generated redesign image and expanded into an implementation-ready design brief.
>
> Source visual: generated portfolio redesign, 1697 x 927 px. The source shows the desktop first viewport and only the beginning of the project cards. Anything not visible in that image is marked as a recommendation, not an extracted fact.

## 1. Design Overview

### 1.1 Concept

An editorial portfolio for a product designer and front-end developer. The visual identity combines:

- A warm off-white canvas that keeps the page bright and readable.
- Strong black typography for hierarchy and confidence.
- A saturated red accent for emphasis, navigation state, and primary actions.
- A dark statistics band that creates a clear visual break between the hero and selected work.
- A Makima-inspired red-haired anime portrait as the hero visual motif.
- Graphic elements such as a diagonal red field, circular targeting lines, a monochrome eye crop, and small Japanese lettering.

The result should feel editorial, confident, precise, and slightly cinematic. The character artwork is a visual accent; it must not compete with the portfolio message or reduce content legibility.

### 1.2 Design principles

1. **Typography leads.** The hero headline is the primary focal point. Avoid adding competing headlines or decorative copy.
2. **Red is intentional.** Use red for emphasis and action, not as a general background color for every component.
3. **Whitespace creates hierarchy.** Keep generous separation between the header, hero copy, statistics, and work section.
4. **One dominant visual.** Keep the character illustration on the right side and preserve a clean text column on the left.
5. **Evidence over decoration.** Statistics and project cards should communicate real work. Do not invent metrics or case-study outcomes.
6. **Responsive by composition.** On smaller screens, reorganize the layout instead of shrinking the desktop composition until it becomes unusable.

## 2. Source Extraction vs. Recommendations

### 2.1 Directly visible in the generated image

- Brand wordmark: `alex.`
- Main navigation: `Work`, `Process`, `About`, `Contact`.
- Header actions: search icon and `Hire me` button.
- Hero category badge: `Product Designer`.
- Hero headline: `I design things / people come / back to.` with the final phrase in red.
- Hero description: `Eight years turning messy problems into clear products, from first interview to production code. Based in Ho Chi Minh City, working with teams everywhere.`
- Primary CTA: `View selected work`.
- Secondary CTA: `How I describe my work`.
- Right-side character illustration, circular line art, diagonal red shape, monochrome eye crop, and vertical Japanese label.
- Three statistics: `8+`, `42`, and `3.1M`.
- Statistics captions: `years shipping product work`, `projects launched with teams and founders`, and `people using interfaces I designed`.
- Selected-work eyebrow and heading: `SELECTED WORK` and `Four projects, described the way I would explain them over coffee`.
- Previous and next carousel controls.
- The top edges of four project cards are visible at the bottom of the image. Their content is not visible and must not be inferred.

### 2.2 Recommended additions, not confirmed by the source image

- Mobile and tablet layouts.
- Hover, focus, pressed, disabled, and loading states.
- Search behavior and search results.
- Project-card content, detail pages, and case-study structure.
- Footer content and contact form behavior.
- Motion timing and reduced-motion behavior.
- Exact font files and final production color values.

## 3. Page Structure

```text
PortfolioPage
|-- SiteHeader
|   |-- BrandLogo
|   |-- PrimaryNavigation
|   |-- SearchButton
|   `-- HireMeButton
|
|-- HeroSection
|   |-- HeroCopy
|   |   |-- RoleBadge
|   |   |-- HeroHeadline
|   |   |-- IntroParagraph
|   |   `-- HeroActions
|   `-- HeroArtwork
|       |-- DiagonalRedShape
|       |-- CharacterPortrait
|       |-- CircularReticle
|       |-- MonochromeDetailCrop
|       `-- DecorativeLabel
|
|-- StatisticsBand
|   |-- StatItem: 8+
|   |-- StatItem: 42
|   `-- StatItem: 3.1M
|
|-- SelectedWorkSection
|   |-- SectionEyebrow
|   |-- SectionHeading
|   |-- CarouselControls
|   `-- ProjectCardList
|
`-- RemainingSections (not visible in source; define only when content is supplied)
```

## 4. Layout Specification

### 4.1 Desktop reference

- Reference image size: 1697 x 927 px.
- Treat this as a desktop composition reference, not a mandatory browser breakpoint.
- Main content should use a centered container with a maximum width around 1440 px.
- Suggested horizontal page gutter: `clamp(24px, 5vw, 80px)`.
- Header height target: 72-80 px.
- Hero content should occupy roughly the first 480-520 px below the header.
- Statistics band begins immediately after the hero and visually bridges into the next section.
- Selected-work content begins below the statistics band with generous top spacing.

These dimensions are implementation starting points inferred from the image. Tune them against the actual browser viewport and final artwork crop.

### 4.2 Header

- Use a single horizontal row.
- Place the `alex.` wordmark on the left.
- Center the main navigation on desktop.
- Place search and `Hire me` actions on the right.
- Highlight the active `Work` item in red and add a short underline.
- Keep the header background transparent or the same off-white as the page.
- Do not add a heavy bottom border; the source image uses open whitespace.

### 4.3 Hero

Use a two-column composition:

- Left column: badge, headline, paragraph, and two CTA buttons.
- Right column: character portrait and graphic composition.
- Keep the left text column readable and independent from the artwork.
- The character may overlap the diagonal red background shape, but must not overlap the headline or CTA hit areas.
- Use a large circular outline behind the character to frame the portrait.
- The grayscale eye crop is a secondary detail. It should remain visually subordinate and may be removed at narrow breakpoints.
- The vertical Japanese label is decorative. It must not carry essential information.

### 4.4 Statistics band

- Full-width within the main content container.
- Dark charcoal background with rounded corners.
- Three evenly distributed statistic groups on desktop.
- Each group contains a large numeric value and a short explanatory caption.
- Use thin vertical separators between groups.
- Use small red line icons as supporting marks, not as the primary information carrier.
- A subtle red-tinted image or texture may appear on the left edge, but the text area must retain strong contrast.

### 4.5 Selected work

- Start with a small uppercase eyebrow and red slash marker.
- Place the section heading below the eyebrow.
- Keep the carousel controls aligned to the right of the heading on desktop.
- Display project cards in a horizontal row or carousel.
- The source only exposes the top edges of four cards. Card titles, descriptions, images, and metadata are intentionally unspecified until actual project content is provided.

## 5. Visual Design Tokens

The values below are approximate samples from the generated image. Normalize them into a final token set during implementation; do not preserve near-duplicate sampled off-whites as separate semantic colors.

### 5.1 Color palette

| Token | Approx. value | Usage |
|---|---|---|
| `color.canvas` | `#FAF6F5` | Main page background |
| `color.surface` | `#FDFCFB` | Cards and elevated light surfaces |
| `color.text.primary` | `#1B1A1A` | Headlines and primary text |
| `color.text.secondary` | `#625D5B` | Body copy and captions |
| `color.red.primary` | `#B90E12` | Primary CTA, active navigation, key emphasis |
| `color.red.deep` | `#A10F12` | Dark red artwork and gradient areas |
| `color.red.bright` | `#E51B23` | Small highlight details and active indicators |
| `color.surface.dark` | `#1B1A1A` | Statistics band |
| `color.border` | `#D8D1CE` | Subtle outlines and secondary buttons |
| `color.text.inverse` | `#FDFCFB` | Text on dark surfaces |

Color usage rules:

- Off-white is the dominant page color.
- Black and charcoal establish typography and structure.
- Red is the single main accent. Avoid introducing unrelated accent colors.
- Do not use red body text for long paragraphs.
- Ensure text contrast is checked using the final rendered color values.

### 5.2 Typography

The exact font cannot be identified reliably from the generated image. Recommended implementation pairing:

- Headings: `Manrope`, weight 700-800.
- Body and UI: `Inter`, weight 400-600.
- Japanese decorative glyphs: `Noto Sans JP` if the label is retained.

Suggested desktop type scale:

| Role | Size | Weight | Line height |
|---|---:|---:|---:|
| Hero headline | 68-76 px | 800 | 0.94-1.02 |
| Section heading | 34-40 px | 750-800 | 1.08-1.16 |
| Statistic value | 48-56 px | 750-800 | 1.0 |
| Body paragraph | 16-18 px | 400-500 | 1.5-1.65 |
| Navigation | 14-16 px | 600 | 1.2 |
| Badge and eyebrow | 11-13 px | 600-700 | 1.2 |
| Button label | 14-16 px | 600-700 | 1.2 |

Responsive type sizes must use `clamp()` or breakpoint-specific values. Keep the hero headline to a controlled line length so the intended line breaks remain stable.

### 5.3 Spacing

Use an 8 px base spacing scale, with 4 px allowed for small optical adjustments.

| Token | Value |
|---|---:|
| `space.1` | 4 px |
| `space.2` | 8 px |
| `space.3` | 12 px |
| `space.4` | 16 px |
| `space.5` | 24 px |
| `space.6` | 32 px |
| `space.7` | 48 px |
| `space.8` | 64 px |
| `space.9` | 80 px |
| `space.10` | 96 px |

Use larger spacing between page sections than between related elements inside a component.

### 5.4 Radius, border, and shadow

| Token | Suggested value | Usage |
|---|---:|---|
| `radius.badge` | 999 px | Role badge and pill labels |
| `radius.button` | 14-16 px | CTA buttons |
| `radius.card` | 14-18 px | Statistics band and project cards |
| `radius.control` | 50% | Circular icon buttons |
| `border.subtle` | 1 px solid `#D8D1CE` | Secondary controls |

Use shadows sparingly. The visual direction relies more on contrast, shape, and whitespace than on layered elevation.

## 6. Component Specifications

### 6.1 Brand logo

- Text: `alex.`
- Use bold lowercase typography.
- The final period is red.
- Keep the logo compact and aligned to the header baseline.
- The wordmark is a text treatment in the source, not a complex symbol.

### 6.2 Primary navigation

Items: `Work`, `Process`, `About`, `Contact`.

States:

- Default: dark text.
- Active: red text with a short red underline.
- Hover: red text or a restrained red underline transition.
- Focus-visible: clear keyboard focus ring; do not rely only on color.

### 6.3 Role badge

- Pill outline with a small red circular marker.
- Text: `Product Designer`.
- White/off-white fill, thin red border, dark label.
- Keep its height compact and avoid turning it into a large promotional chip.

### 6.4 Hero headline

Text:

```text
I design things
people come
back to.
```

- Use a heavy sans-serif display face.
- Keep the first two lines near-black.
- Set `back to.` in primary red.
- Preserve the three-line desktop rhythm where space allows.
- On mobile, allow natural wrapping but keep the red phrase visually distinct.

### 6.5 Hero paragraph

Text:

```text
Eight years turning messy problems into clear products, from first interview to production code. Based in Ho Chi Minh City, working with teams everywhere.
```

- Maximum width target: 500-540 px on desktop.
- Use readable body text, not condensed display typography.
- Do not place the paragraph over the character artwork.

### 6.6 CTA buttons

Primary:

- Label: `View selected work`.
- Red background, white text.
- Arrow icon on the right.
- Rounded rectangle, not a pill.

Secondary:

- Label: `How I describe my work`.
- Off-white background.
- Thin neutral border and dark text.
- Same height as the primary CTA.

Interaction requirements:

- Entire button surface is clickable.
- Hover state should be visible without relying on a large animation.
- Focus-visible state must be keyboard accessible.
- Maintain a minimum 44 x 44 px interactive target.

### 6.7 Hero artwork

Layer order from back to front:

1. Large diagonal red polygon or angular red field.
2. Circular outline and short crosshair lines.
3. Character portrait.
4. Monochrome eye crop and its small red slash marks.
5. Vertical decorative label.

Rules:

- Keep the portrait on the right side of the hero.
- Preserve a clear silhouette against the red and off-white areas.
- Avoid placing critical text over the illustration.
- Use `object-fit: cover` and a controlled `object-position` for responsive crops.
- Decorative layers should be `aria-hidden="true"` when they do not convey content.
- For a public or commercial portfolio, use artwork that the owner has the right to publish. The generated visual is a concept reference, not proof of asset ownership or licensing.

### 6.8 Statistics item

Fields:

- `value`: large number or metric.
- `label`: concise explanation.
- `icon`: optional decorative line icon.

Source content:

| Value | Label |
|---|---|
| `8+` | years shipping product work |
| `42` | projects launched with teams and founders |
| `3.1M` | people using interfaces I designed |

Do not ship these claims until the portfolio owner verifies that they are accurate and can be substantiated.

### 6.9 Selected work header and carousel

- Eyebrow: `SELECTED WORK` with a short red slash marker.
- Heading: `Four projects, described the way I would explain them over coffee`.
- Controls: circular previous and next buttons.
- The next control is red with a white arrow; the previous control is light with a subtle border.
- Provide accessible names such as `Previous projects` and `Next projects`.
- Disable or hide controls when no movement is possible at the respective end, depending on the chosen carousel behavior.
- Support keyboard navigation and reduced-motion preferences.

## 7. Responsive Behavior

The source image is desktop-only. The following is a recommended responsive adaptation.

### 7.1 Large desktop: 1280 px and above

- Keep the two-column hero.
- Keep the full character composition and decorative details.
- Keep navigation centered between the logo and actions.
- Display all three statistics in one row.
- Display the selected-work heading and carousel controls on one line when space permits.

### 7.2 Tablet: 768-1279 px

- Reduce hero headline size and artwork scale.
- Keep the left copy column wider than the artwork only if both remain readable.
- Move the artwork slightly behind or below the copy when the columns become cramped.
- Reduce decorative layers: remove the monochrome crop first, then the small Japanese label if necessary.
- Keep statistics in three columns if each caption has enough width; otherwise use a 2+1 layout.
- Allow the selected-work heading and controls to wrap into separate rows.

### 7.3 Mobile: below 768 px

- Replace desktop navigation with a compact menu control.
- Stack hero content vertically: badge, headline, paragraph, CTAs, then artwork.
- Keep the headline large but avoid clipping and forced horizontal overflow.
- Use full-width or stacked CTA buttons when needed.
- Simplify the artwork to the portrait plus one red graphic shape. Remove secondary decorative crops and crosshair details if they crowd the screen.
- Stack statistics vertically or use a compact two-column grid. Keep each value and caption together.
- Make project cards horizontally scrollable or stack them vertically.
- Ensure carousel controls remain reachable and have visible focus states.

## 8. Interaction and Motion

Recommended behavior, not directly observable from the static source image:

- Navigation links: subtle color and underline transition.
- Primary CTA: small color shift and arrow movement on hover.
- Secondary CTA: subtle border and surface change on hover.
- Project cards: restrained image scale or border emphasis on hover; do not animate the whole card aggressively.
- Carousel: smooth horizontal movement with a short duration, respecting `prefers-reduced-motion`.
- Hero artwork: optional very subtle parallax only if it does not affect readability or performance.

Motion should clarify state or affordance. It should not be required to understand the page.

## 9. Accessibility and Content Requirements

- Use semantic `header`, `nav`, `main`, `section`, and `footer` landmarks.
- Use one H1 for the hero headline. Use H2 for major page sections.
- Maintain visible keyboard focus for all interactive controls.
- Provide accessible names for icon-only search and carousel buttons.
- Give meaningful alt text to informative artwork. Use empty alt text for purely decorative layers.
- Do not encode active state or important information using red alone.
- Check contrast for body text, buttons, and small labels against their actual backgrounds.
- Ensure the page works at 200% zoom and on narrow screens without horizontal overflow.
- Respect reduced-motion settings.
- Verify all statistics and biography claims before publication.

## 10. Suggested CSS Tokens

```css
:root {
  --color-canvas: #FAF6F5;
  --color-surface: #FDFCFB;
  --color-text-primary: #1B1A1A;
  --color-text-secondary: #625D5B;
  --color-red-primary: #B90E12;
  --color-red-deep: #A10F12;
  --color-red-bright: #E51B23;
  --color-surface-dark: #1B1A1A;
  --color-text-inverse: #FDFCFB;
  --color-border: #D8D1CE;

  --font-heading: "Manrope", sans-serif;
  --font-body: "Inter", sans-serif;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 24px;
  --space-6: 32px;
  --space-7: 48px;
  --space-8: 64px;
  --space-9: 80px;
  --space-10: 96px;

  --radius-badge: 999px;
  --radius-button: 16px;
  --radius-card: 16px;

  --container-max: 1440px;
  --page-gutter: clamp(24px, 5vw, 80px);
}
```

## 11. Suggested Component API

A framework-agnostic component breakdown suitable for React:

```text
<PortfolioPage>
  <SiteHeader
    brand="alex."
    navigation={navigationItems}
    activeItem="Work"
  />

  <HeroSection
    role="Product Designer"
    headline={headlineParts}
    description={intro}
    primaryAction={selectedWorkAction}
    secondaryAction={workApproachAction}
    artwork={heroArtwork}
  />

  <StatisticsBand items={statistics} />

  <SelectedWorkSection
    title="Four projects, described the way I would explain them over coffee"
    projects={projects}
  />
</PortfolioPage>
```

Suggested data shapes:

```ts
type NavigationItem = {
  label: string;
  href: string;
};

type Statistic = {
  value: string;
  label: string;
  icon?: string;
};

type Project = {
  id: string;
  title: string;
  summary: string;
  role?: string;
  year?: string;
  coverImage: string;
  href: string;
};
```

The project schema is a proposed implementation contract. The source image does not provide actual project data.

## 12. Implementation Order

1. Build page container, header, and responsive navigation.
2. Implement hero copy and typography before adding artwork.
3. Add the diagonal red shape, circular outline, and portrait as separate layers.
4. Implement the statistics band and verify contrast.
5. Build the selected-work heading and project-card layout using real project data.
6. Add carousel behavior only after the static card layout is stable.
7. Add responsive adaptations for tablet and mobile.
8. Add keyboard, focus, reduced-motion, and screen-reader behavior.
9. Verify all claims, artwork rights, image crops, and final contrast values.

## 13. Acceptance Checklist

### Visual

- [ ] Off-white remains the dominant canvas color.
- [ ] Black typography provides the primary hierarchy.
- [ ] Red is used consistently for emphasis and primary actions.
- [ ] Hero headline preserves the intended three-line rhythm on desktop.
- [ ] Artwork stays on the right and does not obstruct the copy.
- [ ] Statistics band clearly separates the hero from selected work.
- [ ] Selected-work heading and carousel controls align cleanly.

### Functional

- [ ] Navigation links point to real sections or pages.
- [ ] Search control has a defined behavior or is removed.
- [ ] Both hero CTAs navigate to valid destinations.
- [ ] Carousel controls work with mouse, touch, and keyboard.
- [ ] Project cards use verified content and valid links.

### Responsive and accessible

- [ ] No horizontal overflow at mobile widths.
- [ ] All controls have visible focus states.
- [ ] Icon-only controls have accessible names.
- [ ] Informative images have meaningful alternative text.
- [ ] Decorative graphics are hidden from assistive technology.
- [ ] Reduced-motion preferences are respected.
- [ ] Contrast is verified against final production colors.

### Content and rights

- [ ] Biography copy is accurate.
- [ ] `8+`, `42`, and `3.1M` are verified claims.
- [ ] Project cards contain real work, not placeholder claims.
- [ ] Hero artwork is licensed or replaced with an asset the portfolio owner can publish.

## 14. Known Gaps

- The generated image does not show the full project cards or any lower-page sections.
- No project names, descriptions, outcomes, or case-study imagery can be extracted from the visible source.
- No mobile or tablet reference is available.
- The exact font family, font weights, spacing values, and production color values are not encoded in the image and therefore remain approximations.
- Search, navigation destinations, CTA destinations, and carousel behavior are not defined by the static image.
- The statistics and biography are visual copy from the concept and require factual approval before publication.
- The character artwork should be treated as a visual direction reference until publication rights are confirmed.

---

**Document intent:** use this file as the design handoff for recreating the visible desktop concept. Treat all inferred values and implementation recommendations as adjustable until validated in the browser and approved against the actual portfolio content.
