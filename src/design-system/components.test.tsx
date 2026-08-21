import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Button, Field, Progress, SideNav } from './components';
import { IndustryTile, RoleSetupPanel, SignInPanel, TrustStrip } from './patterns';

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

  it('provides labelled authentication controls', () => {
    render(<SignInPanel mode="signup" />);
    expect(screen.getByLabelText('Email address')).toHaveAttribute('type', 'email');
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
    expect(screen.getByRole('button', { name: 'Create account' })).toBeInTheDocument();
  });

  it('communicates selected onboarding choices', () => {
    render(<RoleSetupPanel />);
    expect(screen.getByRole('button', { name: /Business/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('progressbar', { name: 'Step 2 of 3' })).toBeInTheDocument();
  });

  it('communicates selected industry state', () => {
    render(<IndustryTile industry="Healthcare" selected />);
    expect(screen.getByRole('button', { name: /Healthcare/ })).toHaveAttribute('aria-pressed', 'true');
  });

  it('labels the customer trust strip', () => {
    render(<TrustStrip />);
    expect(screen.getByLabelText('Organizations using Persistence')).toHaveTextContent('UNICEF');
  });
});
