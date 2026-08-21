# Persistence Design System

An accessible React and CSS design system derived from the audited **Design** page of the Persistence Figma file. It turns the strongest visual and product patterns into a maintainable foundation for voice AI, onboarding, deployment and operations interfaces.

## Complete Figma source

Every page and embedded asset from the original Figma document is preserved in the [complete Figma archive](docs/FULL-FIGMA-ARCHIVE.md). The 1.5 GB `.fig` source is distributed as a GitHub Release asset because it exceeds the normal Git repository file limit.

## Included

- Semantic color, spacing, typography, radius, shadow and motion tokens
- Persistence logomark and wordmark components
- Buttons, badges, fields, selects, avatars, progress and cards
- Operational metric cards and a responsive product shell
- Normalized Build / Deploy / Monitor / System navigation
- Ready, active and completed voice-helper states
- Component accessibility tests
- Responsive live documentation site
- GitHub Actions CI
- A [Figma coverage inventory](docs/FIGMA-COVERAGE.md) mapping every audited reusable element to its canonical implementation

## Quick start

```bash
npm install
npm run dev
```

Verification:

```bash
npm run typecheck
npm test
npm run build
```

## Use components

```tsx
import { Button, Badge, Field } from './src/design-system';

export function Example() {
  return (
    <form>
      <Field id="email" label="Email address" type="email" />
      <Badge tone="success">Running</Badge>
      <Button type="submit">Continue</Button>
    </form>
  );
}
```

## Use tokens without React

```css
@import './src/styles/tokens.css';

.your-component {
  color: var(--ps-text-primary);
  background: var(--ps-surface-raised);
  border-radius: var(--ps-radius-lg);
}
```

## Design principles

1. **Calm confidence** — sparse layouts, deliberate purple accents and low-noise surfaces.
2. **Operational clarity** — status, latency and call metrics should be immediately interpretable.
3. **Human voice AI** — assistant states always show what the system is doing and what the user can do next.
4. **Accessible by default** — semantic HTML, visible focus, useful labels and reduced-motion support are baseline requirements.
5. **One canonical component** — avoid scaled duplicates and unnamed variations.

See [Foundations](docs/FOUNDATIONS.md), [Accessibility](docs/ACCESSIBILITY.md), [Figma coverage](docs/FIGMA-COVERAGE.md), [Full Figma archive](docs/FULL-FIGMA-ARCHIVE.md), and [Contributing](CONTRIBUTING.md).
