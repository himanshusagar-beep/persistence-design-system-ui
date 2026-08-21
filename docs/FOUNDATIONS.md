# Foundations

## Brand character

Persistence should feel intelligent, calm, precise and enterprise-ready. The interface is primarily neutral; purple signals brand, selected state, progress and AI-assisted moments.

## Color roles

- `--ps-color-purple-600` (`#5925DC`) is the primary brand anchor.
- Purple 50–200 supports selected and quiet AI states.
- Neutral 900 is primary text; Neutral 600 is supporting text.
- Canvas `#F7F7F7` distinguishes the application environment from raised white surfaces.
- Success, warning, danger and information colors communicate state, never decoration alone.

## Typography

The stack prefers Inter and falls back to native UI sans-serif fonts. Use sentence case in product UI. Reserve uppercase for short navigation group labels.

## Spacing

Spacing follows a four-pixel base. Prefer tokenized gaps; do not introduce arbitrary fractional spacing when implementing new components.

## Shape and elevation

- Inputs and controls use the small radius.
- Product cards use medium or large radii.
- Promotional surfaces may use extra-large radii.
- Shadows should clarify hierarchy, not simulate physical depth.

## Motion

Standard interaction motion is 120–200ms. Avoid looping decorative animation near operational data. Honor `prefers-reduced-motion`.

## Voice AI states

Every voice interaction should define ready, requesting permission, connecting, listening, thinking, speaking, interrupted, failed, ended and completed states. Status cannot rely on animation alone.
