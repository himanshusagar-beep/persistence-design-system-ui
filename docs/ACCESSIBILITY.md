# Accessibility standard

The target is WCAG 2.2 AA for product and documentation surfaces.

## Required

- Use native controls before custom widgets.
- Provide visible keyboard focus on every interactive element.
- Keep body text contrast at 4.5:1 or better and large text at 3:1 or better.
- Keep meaningful non-text UI contrast at 3:1 or better.
- Maintain a practical 44 × 44px pointer target where layout allows.
- Associate labels, hints and errors programmatically.
- Announce async voice and verification changes with an appropriate live region.
- Never rely on purple, red or green as the only state signal.
- Provide text labels for microphone, audio and end-call controls.
- Support zoom to 200% and reflow at 320 CSS pixels.
- Honor reduced-motion settings and provide a static equivalent for animated brand assets.

## Testing checklist

1. Navigate the complete flow using only a keyboard.
2. Test with VoiceOver or NVDA.
3. Validate contrast in default, hover, active, disabled and error states.
4. Test at 200% browser zoom.
5. Test at 320px, 768px and 1440px widths.
6. Confirm voice states remain understandable without sound.
