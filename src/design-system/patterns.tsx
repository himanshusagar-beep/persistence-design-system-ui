import type { ReactNode } from 'react';
import { Badge, Button, Card, Field, Progress, Select, persistenceNavigation } from './components';
import { Logo, Logomark } from './Logo';
import './patterns.css';

const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(' ');

export function ChoiceCard({ title, description, selected = false, icon, onClick }: { title: string; description?: string; selected?: boolean; icon?: ReactNode; onClick?: () => void }) {
  return (
    <button className={cx('ps-choice-card', selected && 'is-selected')} type="button" aria-pressed={selected} onClick={onClick}>
      {icon && <span className="ps-choice-card__icon" aria-hidden="true">{icon}</span>}
      <strong>{title}</strong>
      {description && <small>{description}</small>}
    </button>
  );
}

export function SourceChip({ children, selected = false }: { children: ReactNode; selected?: boolean }) {
  return <button className={cx('ps-source-chip', selected && 'is-selected')} type="button" aria-pressed={selected}>{children}{selected && <span aria-hidden="true">✓</span>}</button>;
}

export function SignInPanel({ mode = 'signin' }: { mode?: 'signin' | 'signup' }) {
  const signup = mode === 'signup';
  return (
    <Card className="ps-auth-panel">
      <Logo />
      <div>
        <h3>{signup ? 'Create your account' : 'Get started'}</h3>
        <p>{signup ? 'Start free. Your first workspace is ready in minutes.' : 'Enter your email address to get started.'}</p>
      </div>
      <form className="ps-auth-form" onSubmit={(event) => event.preventDefault()}>
        <Field id={`${mode}-email`} label="Email address" type="email" placeholder="you@company.com" />
        {signup && <Field id="signup-password" label="Password" type="password" hint="Use at least 8 characters." />}
        <Button type="submit">{signup ? 'Create account' : 'Continue'}</Button>
        <span className="ps-auth-divider">or</span>
        <Button type="button" variant="secondary">Continue with Google</Button>
      </form>
      <small>By continuing, you agree to the Terms of Service and Privacy Policy.</small>
    </Card>
  );
}

export function ProfileSetupPanel() {
  return (
    <Card className="ps-onboarding-panel">
      <Progress value={1} max={3} label="Step 1 of 3" />
      <Logo />
      <div><h3>Tell us about you</h3><p>A few details to set up your workspace.</p></div>
      <div className="ps-two-column"><Field id="first-name" label="First name" placeholder="First name" /><Field id="last-name" label="Last name" placeholder="Last name" /></div>
      <Field id="workspace-name" label="Workspace name" placeholder="Your workspace" />
      <Button>Continue</Button>
    </Card>
  );
}

export function RoleSetupPanel() {
  return (
    <Card className="ps-onboarding-panel">
      <Progress value={2} max={3} label="Step 2 of 3" />
      <Logo />
      <div><h3>What best describes you?</h3><p>We’ll customize your workspace accordingly.</p></div>
      <div className="ps-choice-grid"><ChoiceCard title="Business" description="For my company" icon="▣" selected /><ChoiceCard title="Clients" description="For my clients" icon="♧" /><ChoiceCard title="Personal" description="Just for me" icon="♙" /></div>
      <Select id="monthly-minutes-pattern" label="How many call minutes do you handle each month?" defaultValue=""><option value="" disabled>Select an option</option><option>Under 1,000</option><option>1,000–10,000</option><option>10,000–100,000</option><option>100,000+</option></Select>
      <Button>Continue</Button>
    </Card>
  );
}

export function AttributionPanel() {
  const sources = ['Google or search', 'A friend or colleague', 'LinkedIn', 'An event or conference', 'YouTube', 'X / Twitter', 'A blog or newsletter', 'Somewhere else'];
  return (
    <Card className="ps-onboarding-panel">
      <Progress value={3} max={3} label="Step 3 of 3" />
      <Logo />
      <div><h3>How did you find us?</h3><p>Last one—it genuinely helps us know where to show up.</p></div>
      <div className="ps-chip-grid">{sources.map((source) => <SourceChip key={source} selected={source === 'A friend or colleague'}>{source}</SourceChip>)}</div>
      <Button>Continue</Button>
    </Card>
  );
}

export function NavigationGroupCard({ group }: { group: 'Build' | 'Deploy' | 'Monitor' | 'System' }) {
  const data = persistenceNavigation.find((item) => item.label === group)!;
  return (
    <Card className="ps-nav-card">
      <strong>{data.label}</strong>
      <ul>{data.items.map((item) => <li key={item.label}><span aria-hidden="true">◇</span><span>{item.label}</span>{item.badge && <Badge tone="brand">{item.badge}</Badge>}</li>)}</ul>
    </Card>
  );
}

export function IndustryTile({ industry, selected = false }: { industry: 'Healthcare' | 'Insurance'; selected?: boolean }) {
  const healthcare = industry === 'Healthcare';
  return (
    <button className={cx('ps-industry-tile', selected && 'is-selected')} type="button" aria-pressed={selected}>
      <span className={cx('ps-industry-icon', healthcare ? 'is-healthcare' : 'is-insurance')} aria-hidden="true">{healthcare ? '✚' : '▣'}</span>
      <strong>{industry}</strong>
    </button>
  );
}

export function AgentSelector() {
  const agents = [{ name: 'Maya', industry: 'Healthcare' }, { name: 'Ava', industry: 'Insurance' }, { name: 'Noah', industry: 'General' }];
  return (
    <Card className="ps-agent-selector">
      <div><h3>Persistence Agent</h3><Button variant="secondary">Talk to me</Button></div>
      <div className="ps-agent-row">{agents.map((agent, index) => <button type="button" className={cx('ps-agent-option', index === 0 && 'is-selected')} aria-pressed={index === 0} key={agent.name}><span>{agent.name.slice(0, 1)}</span><strong>{agent.name}</strong><small>{agent.industry}</small></button>)}</div>
    </Card>
  );
}

const trustNames = ['Abbott', 'CVS Health', 'Johnson & Johnson', 'UNICEF', 'WHO', 'Thermo Fisher', 'Labcorp', 'Verily'];
const complianceNames = ['SOC 2', 'ISO 27001', 'ISO 42001', 'HIPAA', 'GDPR', 'EU AI Act', 'FedRAMP', 'PCI DSS'];

export function TrustStrip() {
  return <div className="ps-trust-strip" aria-label="Organizations using Persistence">{trustNames.map((name) => <span key={name}>{name}</span>)}</div>;
}

export function ComplianceStrip() {
  return <div className="ps-compliance-strip" aria-label="Security and compliance standards">{complianceNames.map((name) => <span key={name}>{name}</span>)}</div>;
}

export function InvestorStrip() {
  return <div className="ps-investor-strip" aria-label="Backed by"><span>NEON</span><span>Accel</span><span>atoms</span><span>AI Futures Fund <small>from Google</small></span></div>;
}

export function LogoTreatment({ treatment }: { treatment: 'color' | 'inverse' | 'mono' }) {
  return (
    <div className={cx('ps-logo-treatment', `ps-logo-treatment--${treatment}`)}>
      {treatment === 'mono' ? <Logomark style={{ filter: 'grayscale(1) brightness(3)' }} /> : <Logo inverse={treatment === 'inverse'} />}
      <small>{treatment === 'color' ? 'Color on light' : treatment === 'inverse' ? 'White on purple' : 'Monochrome app mark'}</small>
    </div>
  );
}

export function LinkedInCover() {
  return (
    <div className="ps-linkedin-cover" role="img" aria-label="LinkedIn cover reading Voice AI Workforce for Enterprises">
      <div className="ps-signal-field" aria-hidden="true" />
      <span>Voice AI Workforce for Enterprises</span>
      <Logo />
      <div className="ps-profile-cutout" aria-hidden="true">PH</div>
    </div>
  );
}
