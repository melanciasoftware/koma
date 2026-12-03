# Cyberpunk Design Tokens

## Objective

Replace the current green-and-purple visual foundation with a Cyberpunk 2077-inspired semantic token system. This stage changes only `src/styles/tokens.css`; it must not change component markup or component APIs.

## Prerequisites

- Confirm `src/styles/fonts.css` still loads Oxanium as the primary typeface.
- Preserve the existing semantic token names wherever they are already consumed by components.
- Keep the light theme in the base `:root` rule and the dark theme in `@media (prefers-color-scheme: dark)`.

## 1. Update the shared foundation tokens

Keep the existing font-size, line-height, spacing, and border-width scales. Add the following tokens to `:root`:

```css
--letter-spacing-label: 0.08em;
--letter-spacing-heading: 0.04em;

--control-height: 2.75rem;
--cut-sm: 0.375rem;
--cut-md: 0.625rem;
--opacity-disabled: 0.48;
```

These values are shared by both themes and should not be repeated inside the dark-theme media query.

## 2. Replace the light-theme palette

Use these exact semantic values in the base `:root` rule:

```css
color-scheme: light;

--color-text-primary: #151515;
--color-text-secondary: #3b4145;
--color-text-muted: #62686b;
--color-border: #151515;
--color-focus-ring: #006d77;

--color-bg-canvas: #e9e8dc;
--color-bg-surface: #f6f4e8;
--color-bg-elevated: #fffdf0;

--color-primary: #fcee0a;
--color-primary-light: #fff347;
--color-primary-dark: #d8ca00;
--color-on-primary: #151515;
--color-primary-hover: #d8ca00;

--color-secondary: #006d77;
--color-secondary-light: #00f0ff;
--color-secondary-dark: #004f57;
--color-on-secondary: #ffffff;
--color-secondary-hover: #004f57;

--color-danger: #d60032;
--color-danger-light: #ff315f;
--color-danger-dark: #a80027;
--color-on-danger: #ffffff;
--color-danger-hover: #a80027;

--color-success: #087f5b;
--color-success-light: #4cff8f;
--color-success-dark: #056447;
--color-on-success: #ffffff;
--color-success-hover: #056447;
```

Do not use bright cyan for normal light-theme body text. The darker cyan provides sufficient visual weight on pale surfaces; `--color-secondary-light` remains available for decorative accents.

## 3. Replace the dark-theme palette

Inside the existing dark-theme media query, override the semantic color tokens with these values:

```css
color-scheme: dark;

--color-text-primary: #f4f4e8;
--color-text-secondary: #bac5c8;
--color-text-muted: #839095;
--color-border: #526168;
--color-focus-ring: #00f0ff;

--color-bg-canvas: #070b0d;
--color-bg-surface: #10171a;
--color-bg-elevated: #172126;

--color-primary: #fcee0a;
--color-primary-light: #fff347;
--color-primary-dark: #d8ca00;
--color-on-primary: #151515;
--color-primary-hover: #fff347;

--color-secondary: #00f0ff;
--color-secondary-light: #65f7ff;
--color-secondary-dark: #00a8b3;
--color-on-secondary: #071012;
--color-secondary-hover: #65f7ff;

--color-danger: #ff315f;
--color-danger-light: #ff6b89;
--color-danger-dark: #d60032;
--color-on-danger: #100107;
--color-danger-hover: #ff6b89;

--color-success: #4cff8f;
--color-success-light: #8affb1;
--color-success-dark: #13b965;
--color-on-success: #06120a;
--color-success-hover: #8affb1;
```

## 4. Replace rounded geometry

Keep the existing radius token names for compatibility, but reduce their values:

```css
--radius-sm: 0;
--radius-md: 1px;
--radius-lg: 2px;
--radius-xl: 2px;
--radius-xxl: 2px;
```

Components should use `--cut-sm` and `--cut-md` with `clip-path` when they need distinctive angular corners. The radius tokens now provide only minimal edge softening for components that have not yet been migrated.

## 5. Replace elevation and motion

Replace soft drop shadows with restrained interface shadows:

```css
--shadow-sm: 0 1px 0 rgba(0, 0, 0, 0.2);
--shadow-md: 0 2px 0 rgba(0, 0, 0, 0.25);
--shadow-lg: 0 4px 0 rgba(0, 0, 0, 0.3);
--shadow-xl: 0 8px 0 rgba(0, 0, 0, 0.32);
--shadow-xxl: 0 12px 0 rgba(0, 0, 0, 0.35);
--shadow-hud: 0 0 0 1px color-mix(
    in srgb,
    var(--color-primary) 30%,
    transparent
);
```

Keep the duration scale, but replace the generic easing value:

```css
--ease-standard: cubic-bezier(0.2, 0.8, 0.2, 1);
```

## Acceptance criteria

- [ ] All existing semantic color names used by `BaseButton.vue` and `BaseTextInput.vue` still exist.
- [ ] The base theme uses the light palette and reports `color-scheme: light`.
- [ ] The OS dark preference activates the complete dark palette and reports `color-scheme: dark`.
- [ ] Yellow represents primary actions, cyan represents secondary/focus states, red represents danger, and green represents success.
- [ ] Text remains legible on every semantic action color.
- [ ] Existing components still render even before their component-specific styling stages are applied.
- [ ] No Vue component or other stylesheet is changed during this stage.

## Verification

After applying this stage, run:

```sh
bun run build
```
