import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button, Field, Progress, SideNav } from './components';

describe('Persistence components', () => {
  it('exposes native button behavior', () => {
    render(<Button disabled>Continue</Button>);
    expect(screen.getByRole('button', { name: 'Continue' })).toBeDisabled();
  });

  it('connects field errors to the input', () => {
    render(<Field id="workspace" label="Workspace" error="Required" />);
    const input = screen.getByLabelText('Workspace');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Required');
  });

  it('publishes progress semantics', () => {
    render(<Progress value={2} max={3} label="Setup" />);
    expect(screen.getByRole('progressbar', { name: 'Setup' })).toHaveAttribute('aria-valuenow', '2');
  });

  it('labels product navigation', () => {
    render(<SideNav />);
    expect(screen.getByRole('complementary', { name: 'Product navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Quality Assurance/ })).toBeInTheDocument();
  });
});
