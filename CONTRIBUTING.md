# Contributing

## Component requirements

Every component contribution must include:

- A clear public API with TypeScript types
- Default, hover, focus, active and disabled states where applicable
- Loading, empty and error behavior where applicable
- Keyboard and screen-reader behavior
- A documentation example
- Tests for semantics and critical behavior
- Use of design tokens instead of raw values when a token exists

## Workflow

1. Create a focused branch.
2. Run `npm run typecheck`, `npm test` and `npm run build`.
3. Explain any visual or API change in the pull request.
4. Include screenshots for visual changes.
5. Request design and engineering review for token or public API changes.

## Naming

Use descriptive component and layer names. Avoid generic names such as `Frame 123`, duplicate canonical components or names that describe appearance instead of purpose.
