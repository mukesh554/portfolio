import Telemetry from './components/Telemetry';
import CaseStudy from './components/CaseStudy';
import './App.css';

const CASE_STUDIES = [
  {
    tag: 'PERSONAL PROJECT — LIVE',
    title: 'CodeLens AI',
    subtitle: 'AI-powered code review, built end-to-end',
    problem:
      'Manual code review is slow and inconsistent — reviewers miss the same class of issues repeatedly, and feedback rarely comes with a clear severity signal.',
    decision:
      'Built a Claude API-backed review pipeline that classifies findings into critical / warning / suggestion tiers, renders an animated SVG score ring, and produces shareable, structured review links — fully type-safe on React 18 + TypeScript with Vite.',
    outcome: 'Ships real reviews end-to-end: input → classification → shareable report.',
    stack: ['React 18', 'TypeScript', 'Vite', 'Claude API'],
    links: { code: 'https://github.com/mukesh554', demo: undefined as string | undefined },
  },
  {
    tag: 'MERCEDES-BENZ · DELOITTE',
    title: 'STEAM',
    subtitle: 'ECU software comparison platform, 200+ engineers',
    problem:
      'Comparing vehicle ECU software across 4 hierarchy levels was a manual process that ate hours of engineering time per validation cycle.',
    decision:
      'Owned the frontend architecture from 0→1: React Query prefetching with URL-synced state for shareable deep-links, and virtualized AG Grid tables handling 100K+ rows with real-time delta highlighting at near-zero render cost.',
    outcome: '40% reduction in manual validation effort across the engineering org.',
    stack: ['React 18', 'TypeScript', 'AG Grid', 'React Query'],
    links: { code: undefined as string | undefined, demo: undefined as string | undefined },
  },
  {
    tag: 'ENTERPRISE SUPER-APP',
    title: 'MyWork',
    subtitle: 'Unifying 5+ internal portals for 10,000+ employees',
    problem:
      'HR, Finance, and internal tooling lived across 5+ disconnected portals with inconsistent UX and separate logins.',
    decision:
      'Led frontend delivery of a single React application unifying every portal under one design system, with SSO/OAuth2 integration across 3 applications.',
    outcome: 'One coherent experience for 10,000+ employees; security compliance scores up 35%.',
    stack: ['React 18', 'TypeScript', 'SSO / OAuth2', 'Design System'],
    links: { code: undefined as string | undefined, demo: undefined as string | undefined },
  },
];

export default function App() {
  return (
    <div className="page">
      <header className="nav">
        <span className="nav-mark">Mukesh Giri</span>
        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <p className="hero-eyebrow">SENIOR FRONTEND ENGINEER</p>
        <h1 className="hero-title">
          I build frontend systems that hold up<br />under real load.
        </h1>
        <p className="hero-sub">
          8 years architecting production platforms — from a vehicle diagnostics tool
          used daily by 200+ Mercedes-Benz engineers, to a 10× page-load turnaround at
          IBM. Currently shipping React 18 / TypeScript architecture at scale, with a
          growing focus on applied AI tooling.
        </p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#work">See the work</a>
          <a className="btn btn-ghost" href="https://github.com/mukesh554" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
        <Telemetry />
      </section>

      <section className="work" id="work">
        <p className="section-eyebrow">SELECTED WORK</p>
        {CASE_STUDIES.map((cs) => (
          <CaseStudy key={cs.title} {...cs} />
        ))}
      </section>

      <section className="about" id="about">
        <p className="section-eyebrow">ABOUT</p>
        <div className="about-grid">
          <div className="about-copy">
            <p>
              I'm a Senior Frontend Engineer based in Bangalore, currently the sole
              frontend architect for Mercedes-Benz's engineering tooling via Deloitte.
              My work spans automotive diagnostics, enterprise platforms, and — lately —
              applied AI: shipping LLM-backed tooling with the Claude API.
            </p>
            <p>
              I care most about the parts of frontend work that don't show up in a
              screenshot: cache architecture, render cost at scale, and systems that
              stay fast as data grows. 100K-row grids, sub-second cache hits, and
              10× load-time turnarounds are the kind of problems I go looking for.
            </p>
          </div>
          <div className="about-stack">
            <p className="stack-label">CORE STACK</p>
            <ul className="stack-list">
              <li>React 18 · TypeScript</li>
              <li>Redux Toolkit · React Query</li>
              <li>AG Grid · Data-dense UI</li>
              <li>Azure · CI/CD · Docker</li>
              <li>Claude API · LLM tooling</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="section-eyebrow">CONTACT</p>
        <h2 className="contact-title">Open to senior / lead frontend roles.</h2>
        <div className="contact-links">
          <a href="mailto:mukesh.giri44@gmail.com">mukesh.giri44@gmail.com</a>
          <a href="https://linkedin.com/in/mukesh-giri-892501" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://github.com/mukesh554" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://leetcode.com/u/codemukesh/" target="_blank" rel="noreferrer">LeetCode ↗</a>
        </div>
      </section>

      <footer className="footer">
        <span>Mukesh Giri — Bangalore, India</span>
        <span>Built with React + TypeScript + Vite</span>
      </footer>
    </div>
  );
}
