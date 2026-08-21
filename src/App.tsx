import { Badge, Button, Card, Field, Logo, Logomark, MetricCard, Progress, Select, SideNav, VoiceCallPanel } from './design-system';

const swatches = [
  ['Purple 600', '#5925dc', '#fff'], ['Purple 100', '#ede5ff', '#281466'], ['Canvas', '#f7f7f7', '#101828'],
  ['Ink', '#101828', '#fff'], ['Success', '#079455', '#fff'], ['Danger', '#d92d20', '#fff'],
];

function Chart() {
  return (
    <div className="chart-placeholder" aria-label="Answer and pickup rate trend example">
      <svg viewBox="0 0 600 180" role="img" aria-label="Two line series trending steadily across the day">
        <path d="M0 60 C80 48 120 72 200 55 S340 42 410 58 S520 50 600 44" fill="none" stroke="#079455" strokeWidth="3" />
        <path d="M0 118 C70 108 125 128 205 112 S330 130 400 108 S520 120 600 100" fill="none" stroke="#713cf0" strokeWidth="3" />
      </svg>
    </div>
  );
}

export function App() {
  return (
    <div className="docs-shell">
      <a className="ps-skip-link" href="#main">Skip to content</a>
      <header className="docs-topbar">
        <Logo />
        <nav className="docs-nav" aria-label="Documentation">
          <a href="#foundations">Foundations</a><a href="#components">Components</a><a href="#patterns">Patterns</a><a href="#dashboard">Product</a>
        </nav>
        <a href="https://github.com/himanshusagar-beep/persistence-design-system-ui"><Button variant="secondary" size="sm">GitHub</Button></a>
      </header>

      <main className="docs-main" id="main">
        <section className="hero">
          <div>
            <span className="eyebrow">Persistence Design System · v0.1</span>
            <h1>Voice AI, designed with confidence.</h1>
            <p>A practical token and component foundation for building Persistence experiences across onboarding, agent creation, deployment and operations.</p>
            <div className="hero-actions"><a href="#components"><Button size="lg">Explore components</Button></a><a href="#foundations"><Button size="lg" variant="secondary">View foundations</Button></a></div>
          </div>
          <div className="hero-art" aria-hidden="true"><Logomark className="hero-mark" /></div>
        </section>

        <section className="section" id="foundations">
          <div className="section-head"><div><span className="eyebrow">Foundations</span><h2>Purposeful, calm and operational</h2><p>Purple communicates intelligence and brand; neutral surfaces keep dense operational interfaces legible.</p></div></div>
          <div className="token-grid">
            {swatches.map(([name, color, text]) => <div className="swatch" key={name} style={{ background: color, color: text }}><strong>{name}</strong><code>{color}</code></div>)}
          </div>
        </section>

        <section className="section" id="components">
          <div className="section-head"><div><span className="eyebrow">Components</span><h2>Accessible building blocks</h2><p>Every interactive component includes visible focus, semantic HTML, disabled behavior and practical touch targets.</p></div></div>
          <div className="showcase"><span className="showcase-label">Buttons</span><div className="row"><Button>Primary action</Button><Button variant="secondary">Secondary</Button><Button variant="ghost">Ghost</Button><Button variant="danger">End call</Button><Button disabled>Disabled</Button></div></div>
          <div className="showcase"><span className="showcase-label">Status and channel badges</span><div className="row"><Badge tone="brand">New</Badge><Badge tone="success">Running</Badge><Badge tone="warning">Paused</Badge><Badge tone="danger">Cancelled</Badge><Badge tone="info">Telephony</Badge><Badge>Draft</Badge></div></div>
          <div className="showcase"><span className="showcase-label">Form controls</span><div className="grid"><Field id="email" label="Email address" type="email" placeholder="you@company.com" hint="Use your work email." /><Field id="workspace" label="Workspace name" placeholder="Acme support" error="A workspace name is required." /><Select id="minutes" label="Monthly call minutes" defaultValue=""><option value="" disabled>Select a range</option><option>Under 1,000</option><option>1,000–10,000</option><option>10,000+</option></Select></div></div>
          <div className="showcase"><span className="showcase-label">Progress</span><Progress value={2} max={3} label="Onboarding step 2 of 3" /></div>
          <div className="showcase"><span className="showcase-label">Metric cards</span><div className="grid"><MetricCard label="Live calls" value="36" delta="Live now" /><MetricCard label="Answer rate" value="98.1%" delta="↑ 1.2% vs last day" /><MetricCard label="End-to-end latency" value="1.2 sec" delta="Within target" tone="neutral" /></div></div>
        </section>

        <section className="section" id="patterns">
          <div className="section-head"><div><span className="eyebrow">Patterns</span><h2>Voice interaction states</h2><p>A completed state model for the helper flow, with room for transcripts and clear, labelled controls.</p></div></div>
          <div className="grid"><VoiceCallPanel state="ready" /><VoiceCallPanel state="active" /><VoiceCallPanel state="complete" /></div>
        </section>

        <section className="section" id="dashboard">
          <div className="section-head"><div><span className="eyebrow">Product shell</span><h2>Build, deploy, monitor, system</h2><p>The audited information architecture is normalized into one responsive product shell.</p></div></div>
          <div className="app-preview">
            <SideNav />
            <div className="dashboard">
              <div className="dashboard-header"><div><span className="eyebrow">My workspace</span><h3>Welcome, John</h3></div><Button>Create agent</Button></div>
              <div className="metric-grid"><MetricCard label="Live calls" value="36" delta="Live now" /><MetricCard label="Total calls" value="1,284" delta="↑ 12.8% this week" /><MetricCard label="Total savings" value="$2,840" delta="Projected this month" tone="neutral" /></div>
              <Card style={{ marginTop: '1rem', padding: '1rem' }}><strong>Answer & pickup rate trend</strong><Chart /></Card>
            </div>
          </div>
        </section>

        <footer className="docs-footer"><Logo /> <p>Built from the Persistence Figma Design-page audit. WCAG-aware by default and ready to evolve with the product.</p></footer>
      </main>
    </div>
  );
}
