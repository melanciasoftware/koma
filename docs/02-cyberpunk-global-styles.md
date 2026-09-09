# Cyberpunk Global Styles

## Objective

Add a restrained technical-grid atmosphere, consistent heading typography, accessible focus treatment, and reduced-motion behavior to `src/styles/base.css`. This stage must not add external images or modify component APIs.

## Prerequisites

- Complete [01-cyberpunk-design-tokens.md](./01-cyberpunk-design-tokens.md) first.
- Confirm the new color, letter-spacing, border, motion, and shadow tokens are available.
- Keep the existing reset and stylesheet import order unchanged.

## 1. Preserve the document foundation

Keep the existing canvas color on `html` and the existing body sizing, typography, text color, and line height. Add `min-inline-size: 20rem` only if the application explicitly supports no viewport narrower than 320px; otherwise allow the layout to shrink naturally.

## 2. Add the technical background

Replace the body's plain background color with three layers:

```css
background-color: var(--color-bg-canvas);
background-image:
    repeating-linear-gradient(
        to bottom,
        transparent 0,
        transparent 3px,
        color-mix(in srgb, var(--color-text-primary) 3%, transparent) 3px,
        color-mix(in srgb, var(--color-text-primary) 3%, transparent) 4px
    ),
    linear-gradient(
        to right,
        color-mix(in srgb, var(--color-secondary) 5%, transparent) 1px,
        transparent 1px
    ),
    linear-gradient(
        to bottom,
        color-mix(in srgb, var(--color-secondary) 5%, transparent) 1px,
        transparent 1px
    );
background-size: auto, 32px 32px, 32px 32px;
background-attachment: fixed;
```

The first layer creates a scanline every `4px`; the other two form a `32px` technical grid. Keep the percentages at `3%` and `5%`. The texture should be noticed as atmosphere, not compete with content.

## 3. Add heading typography

Target `h1` through `h6` as a group and add:

```css
letter-spacing: var(--letter-spacing-heading);
```

Do not globally uppercase headings. Individual features may choose uppercase presentation when appropriate, while authored casing and assistive-technology output remain natural by default.

## 4. Strengthen keyboard focus

Update the existing `:focus-visible` rule to use:

```css
outline: var(--border-width-md) solid var(--color-focus-ring);
outline-offset: 2px;
box-shadow: 0 0 0 var(--border-width-sm) var(--color-bg-canvas);
```

Do not remove outlines inside individual components unless the component supplies a focus treatment with equal or greater visibility. Focus must remain visible on yellow, cyan, red, light, and dark surfaces.

## 5. Respect reduced-motion preferences

Add a global media query:

```css
@media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
    }
}
```

The tiny nonzero duration avoids compatibility problems caused by removing animations entirely while making movement effectively imperceptible. Component-specific reduced-motion rules may remain in place.

## Acceptance criteria

- [ ] The background contains subtle `4px` scanlines and a `32px` grid without external assets.
- [ ] Body text remains easy to read in both light and dark OS themes.
- [ ] Headings use the shared heading letter spacing without being forcibly uppercased.
- [ ] Keyboard focus has a cyan or dark-cyan outline with a contrasting canvas separator.
- [ ] Focus remains visible on all semantic action colors.
- [ ] Reduced-motion mode makes transitions and animations effectively static without changing layout.
- [ ] No component files, reset rules, or import order are changed during this stage.

## Verification

After applying this stage, run:

```sh
bun run build
```
