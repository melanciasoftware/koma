# Koma Visual Language

## Intent

Koma is high-contrast technical minimalism: an interface that feels engineered and energetic, not like a decorative sci-fi prop. Its visual language combines a dark or pale technical canvas, semantic signal colors, Oxanium typography, subtle grids and scanlines, and purposeful asymmetric cuts.

Use detail to clarify hierarchy and state. Decoration must never compete with the action.

## Core vocabulary

- Use the semantic tokens from [the design-token guide](../01-cyberpunk-design-tokens.md) rather than hard-coding colors. The yellow, cyan, red, and green signal palette adapts through those role-specific tokens across themes.
- Use Oxanium and restrained letter spacing for labels and headings. Preserve authored casing unless a specific label benefits from uppercase.
- Keep grids and scanlines atmospheric. They support the interface rather than becoming content.
- Prefer crisp, asymmetric geometry. Use `--cut-sm` and `--cut-md` with `clip-path` where a component needs a distinctive silhouette.

## Controls

A control is one continuous outer silhouette. Angular cuts, notches, and reserved information bays belong to that silhouette; they must not read as stacked rectangles.

- Keep technical labels flush inside a reserved area of the control.
- Use flat surfaces and semantic color changes for feedback.
- Preserve the same outer geometry in default, hover, active, loading, and disabled states.
- Keep keyboard focus highly visible; do not remove the shared `:focus-visible` treatment.
- Respect reduced-motion preferences. Motion must never be required to understand a state.

Do not use offset duplicate slabs, faux extrusions, rear-layer shadows, floating badges, rounded-pill defaults, or decorative information that crowds the action label.

### Button code-pair rule

A button's small HUD code uses its semantic opposite, not a fixed cyan or runtime color inversion.

| Button variant | Button surface | Code square | Code text |
| --- | --- | --- | --- |
| Primary | `--color-primary` | `--color-secondary` | `--color-on-secondary` |
| Secondary | `--color-secondary` | `--color-primary` | `--color-on-primary` |
| Success | `--color-success` | `--color-danger` | `--color-on-danger` |
| Danger | `--color-danger` | `--color-success` | `--color-on-success` |

The code is supplementary, `aria-hidden`, non-interactive, and visually subordinate to the action label. Disabled controls retain their silhouette and use the muted surface treatment; loading controls retain their semantic surface, code bay, and progress affordance.

## Reference directions

These reference points inform principles, not a house style:

- [The Designers Republic / Ian Anderson](https://www.thedesignersrepublic.com/project/aztdr): saturated signal hierarchy, compact technical typography, and dense-but-ordered system graphics.
- [El Lissitzky](https://www.museothyssen.org/en/collection/artists/lissitzky/proun-1-c): asymmetric architectural geometry and dynamic spatial balance.
- [Aleksandr Rodchenko](https://www.moma.org/interactives/exhibitions/1998/rodchenko/texts/graphic_design.html): decisive diagonals, contrast, and functional visual hierarchy.
- [Syd Mead](https://www.sydmead.com/biography): industrial futurism and forms that appear designed for a purpose.
- [Ash Thorp](https://ashthorp.art/): cinematic technical silhouettes and controlled sci-fi atmosphere.

Study the underlying principles—hierarchy, geometry, contrast, and functional world-building—rather than copying any artwork, composition, mark, typography, signature, or recognizable motif. These artists and studios are not affiliated with Koma.
