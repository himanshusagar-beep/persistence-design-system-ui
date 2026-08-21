import type { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react';
import { Logo } from './Logo';
import './components.css';

const cx = (...parts: Array<string | false | undefined>) => parts.filter(Boolean).join(' ');

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export function Button({ variant = 'primary', size = 'md', className, ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; size?: 'sm' | 'md' | 'lg' }) {
  return <button className={cx('ps-button', `ps-button--${variant}`, `ps-button--${size}`, className)} {...props} />;
}

export function Badge({ tone = 'neutral', children }: { tone?: 'neutral' | 'brand' | 'success' | 'warning' | 'danger' | 'info'; children: ReactNode }) {
  return <span className={cx('ps-badge', `ps-badge--${tone}`)}>{children}</span>;
}

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('ps-card', className)} {...props} />;
}

export function Field({ label, hint, error, id, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string }) {
  const descriptionId = `${id}-description`;
  return (
    <div className="ps-field">
      <label className="ps-field__label" htmlFor={id}>{label}</label>
      <input className={cx('ps-input', error && 'ps-input--error', className)} id={id} aria-invalid={Boolean(error)} aria-describedby={(hint || error) ? descriptionId : undefined} {...props} />
      {(hint || error) && <span className={cx('ps-field__hint', error && 'ps-field__error')} id={descriptionId}>{error || hint}</span>}
    </div>
  );
}

export function Select({ label, id, children, ...props }: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  return (
    <div className="ps-field">
      <label className="ps-field__label" htmlFor={id}>{label}</label>
      <select className="ps-input ps-select" id={id} {...props}>{children}</select>
    </div>
  );
}

export function Avatar({ name, src, size = 'md' }: { name: string; src?: string; size?: 'sm' | 'md' | 'lg' }) {
  const initials = name.split(/\s+/).map((word) => word[0]).slice(0, 2).join('').toUpperCase();
  return <span className={cx('ps-avatar', `ps-avatar--${size}`)} aria-label={name}>{src ? <img src={src} alt="" /> : initials}</span>;
}

export function Progress({ value, max = 100, label }: { value: number; max?: number; label: string }) {
  const percent = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className="ps-progress">
      <div className="ps-progress__meta"><span>{label}</span><span>{Math.round(percent)}%</span></div>
      <div className="ps-progress__track" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value}>
        <span style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export function MetricCard({ label, value, delta, tone = 'success' }: { label: string; value: string; delta?: string; tone?: 'success' | 'danger' | 'neutral' }) {
  return (
    <Card className="ps-metric">
      <span className="ps-metric__label">{label}</span>
      <strong>{value}</strong>
      {delta && <span className={cx('ps-metric__delta', `ps-metric__delta--${tone}`)}>{delta}</span>}
    </Card>
  );
}

type NavGroup = { label: string; items: Array<{ label: string; badge?: string }> };
export const persistenceNavigation: NavGroup[] = [
  { label: 'Build', items: [{ label: 'Agents' }, { label: 'Voices' }, { label: 'Knowledge Base' }] },
  { label: 'Deploy', items: [{ label: 'Phone Number' }, { label: 'Outbound Batch Calling' }, { label: 'Call List' }] },
  { label: 'Monitor', items: [{ label: 'Conversation History' }, { label: 'AI Testing' }, { label: 'Quality Assurance', badge: 'New' }, { label: 'Analytics' }, { label: 'Activity Logs' }] },
  { label: 'System', items: [{ label: 'Settings' }, { label: 'User Management' }, { label: 'Billing' }] },
];

export function SideNav({ active = 'Home' }: { active?: string }) {
  return (
    <aside className="ps-side-nav" aria-label="Product navigation">
      <Logo />
      <nav>
        <a className={cx('ps-nav-item', active === 'Home' && 'is-active')} href="#dashboard">⌂ <span>Home</span></a>
        {persistenceNavigation.map((group) => (
          <div className="ps-nav-group" key={group.label}>
            <span className="ps-nav-group__label">{group.label}</span>
            {group.items.map((item) => <a className={cx('ps-nav-item', active === item.label && 'is-active')} href={`#${item.label.toLowerCase().replaceAll(' ', '-')}`} key={item.label}><span aria-hidden="true">◇</span><span>{item.label}</span>{item.badge && <Badge tone="brand">{item.badge}</Badge>}</a>)}
          </div>
        ))}
      </nav>
      <div className="ps-user"><Avatar name="John Doe" size="sm" /><span><strong>John Doe</strong><small>My Workspace</small></span></div>
    </aside>
  );
}

export function VoiceCallPanel({ state = 'ready' }: { state?: 'ready' | 'active' | 'complete' }) {
  return (
    <Card className="ps-voice-panel">
      <Logo />
      <div className="ps-voice-panel__center">
        <Avatar name="Persistence Helper" size="lg" />
        <strong>Persistence Helper</strong>
        {state === 'active' ? (
          <div className="ps-transcript" aria-live="polite"><span>Agent</span><p>Hello, I’m Persistence Helper. Before we get started, I’d like to verify your identity.</p></div>
        ) : <p>{state === 'complete' ? 'Identity verified. You’re ready to continue.' : 'A secure voice assistant for your workspace.'}</p>}
      </div>
      <div className="ps-call-controls">
        {state === 'active' ? <><Button variant="secondary" aria-label="Mute microphone">Mic</Button><Button variant="danger">End call</Button><Button variant="secondary" aria-label="Change speaker">Audio</Button></> : <Button>{state === 'complete' ? 'Continue' : 'Talk'}</Button>}
      </div>
      <small>Powered by Persistence</small>
    </Card>
  );
}
