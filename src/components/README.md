# components

Global shared UI components (e.g., BaseButton.vue).

`BaseLabel` defaults to a tertiary-colored native label. Pass `for` to associate
it with an input, or `as="span"` for standalone text. `BaseTextInput` uses it for
both standard and floating labels. Variants: `primary`, `secondary`, `tertiary`.

`BaseTitle` supports `xlg` (3rem), `lg` (2.25rem), `md` (1.75rem), `sm` (1.25rem),
and `xsm` (1rem). It defaults to `md` and the primary color. The sizes default to
`h1` through `h5`; use `as="h1"` through `as="h6"` to set the heading level
independently of appearance. It supports the same variants as `BaseLabel`.

```vue
<BaseLabel for="series-title">Series title</BaseLabel>
<BaseTitle size="lg" as="h1" variant="tertiary">Your library</BaseTitle>
```

Tertiary tokens use electric violet in light mode and neon pink in dark mode. The base tertiary
color is intended for text on canvas, surface, and elevated backgrounds;
the light shade is an accent color.

`PunkLabel` and `PunkTitle` wrap their base counterparts with the same props,
defaults, and default slot. Attributes such as `for`, `id`, and `class` reach
the native label or heading. Both share `PunkTextGlitch` for brief text jitter,
color fringes, and noise bands using the existing random glitch loop. Effects
respect `prefers-reduced-motion`.

```vue
<PunkLabel for="series-title">Series title</PunkLabel>
<PunkTitle size="lg" as="h1" variant="tertiary">Your library</PunkTitle>
```
