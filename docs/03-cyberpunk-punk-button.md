# Angular HUD Punk Button

## Objective

`src/components/punk/PunkButton.vue` wraps the plain `src/components/base/BaseButton.vue` as a flat, angular HUD control with one continuous outer silhouette. Preserve the semantic palette, public API, loading behavior, and accessibility while using a randomly selected corner code bay for a small technical identifier.

Read [Koma Visual Language](./design/visual-language.md) with this implementation guide.

## Preserve the component contract

Do not change:

- `ButtonType` or `ButtonVariant`.
- The `type`, `disabled`, `loading`, `loadingLabel`, or `variant` props and their defaults.
- The slot and loading-label behavior.
- `:disabled="disabled || loading"` or `:aria-busy="loading"`.

The random HUD code is internal decoration; it must not be exposed as a prop or included in the accessible button name.

## Single-silhouette geometry

Use the existing `--cut-sm` and `--cut-md` tokens with an asymmetric `clip-path` on the button itself. Randomly select one square 90° corner once per mounted component, then rotate the remaining cut pattern around that selected corner.

- Do not use offset duplicate slabs, `--button-depth`, rear-layer shadows, or a protruding code badge.
- Reserve space on the code bay's inline side so it cannot collide with the slotted label or loading spinner.
- Paint the code panel as a positioned, non-interactive layer over the selected corner of the clipped button, including that corner's border segment. Keep it flush with the outer edge in every state, with no gap or border overlay around the code panel. Center its text both vertically and horizontally within the panel.
- Retain each instance's selected outer shape in default, hover, active, loading, and disabled states.

## Semantic code-pair colors

The code square is not fixed cyan and is not calculated with runtime color inversion. It uses the reciprocal semantic pair for the active button variant:

| Button variant | Button surface | Code square | Code text |
| --- | --- | --- | --- |
| Primary | `--color-primary` | `--color-secondary` | `--color-on-secondary` |
| Secondary | `--color-secondary` | `--color-primary` | `--color-on-primary` |
| Success | `--color-success` | `--color-danger` | `--color-on-danger` |
| Danger | `--color-danger` | `--color-success` | `--color-on-success` |

For disabled, non-loading buttons, use the muted surface and text for the code bay. Loading buttons retain their semantic variant, code pair, spinner, and `cursor: progress`.

## Interaction and accessibility

Disable native button appearance (`-webkit-appearance: none; appearance: none`) to use the component's CSS appearance. The shared CSS translation owns the press movement.

For enabled buttons:

- Hover changes both the button surface and reciprocal code surface to their semantic hover colors with matching transition timing, along with the button edge color.
- Active uses a high-contrast edge treatment and an immediate 1px downward shift of the entire button, including its label and code bay, with no scaling or added shadow. Use `translate: 0 1px` independently of the glitch animation's `transform`, with no movement transition; reset on release. Disabled and loading buttons do not shift. Reduced-motion mode retains this immediate press feedback.
- Retain the global `:focus-visible` outline and reinforce it with the shared focus-ring color on the button edge.

Generate the HUD code and selected code corner once per component instance. Keep the code `aria-hidden`, `pointer-events: none`, and `user-select: none`.

## Periodic signal glitch

Every button intermittently emits a short (~220ms), TV-signal-style glitch pulse: tear bands, chromatic-aberration fringe on the label, a stepped "roll" jump on the button itself, and a static/noise overlay, firing at a random 3–30s interval. This logic lives outside the component:

- `src/composables/usePunkButtonGlitch.ts` owns the trigger loop, `prefers-reduced-motion` handling, and per-pulse tear-band generation.
- `src/components/punk/PunkButtonGlitchOverlay.vue` renders the tear bands and noise overlay as a child of `PunkButton.vue`.
- `PunkButton.vue` itself adds the roll/fringe keyframes, applying the roll to its wrapped `BaseButton` root and the fringe to `BaseButton`'s internal label element via a scoped `:deep()` selector. `BaseButton.vue` itself stays plain: no clip-path, no code bay, no glitch, only its semantic variants, loading state, and press animation.

In `prefers-reduced-motion`, stop the spinner animation and the glitch pulse entirely (no bands, fringe, roll, or noise).

## Verification

Run:

```sh
bun run build
```

Then manually verify all four variants in light and dark themes, including disabled and loading states, visible keyboard focus, stable per-instance HUD codes and corners, reciprocal code-pair colors, centered code text, and no overlapping or offset rectangular layers.
