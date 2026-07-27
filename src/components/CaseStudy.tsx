import './CaseStudy.css';

interface CaseStudyProps {
  tag: string;
  title: string;
  subtitle: string;
  problem: string;
  decision: string;
  outcome: string;
  stack: string[];
  links: { code?: string; demo?: string };
}

export default function CaseStudy({
  tag,
  title,
  subtitle,
  problem,
  decision,
  outcome,
  stack,
  links,
}: CaseStudyProps) {
  return (
    <article className="case">
      <div className="case-head">
        <p className="case-tag">{tag}</p>
        <h3 className="case-title">{title}</h3>
        <p className="case-subtitle">{subtitle}</p>
      </div>

      <div className="case-body">
        <div className="case-row">
          <span className="case-label">PROBLEM</span>
          <p className="case-text">{problem}</p>
        </div>
        <div className="case-row">
          <span className="case-label">DECISION</span>
          <p className="case-text">{decision}</p>
        </div>
        <div className="case-row case-row-outcome">
          <span className="case-label">OUTCOME</span>
          <p className="case-text case-outcome">{outcome}</p>
        </div>
      </div>

      <div className="case-footer">
        <ul className="case-stack">
          {stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="case-links">
          {links.code && (
            <a href={links.code} target="_blank" rel="noreferrer">View code ↗</a>
          )}
          {links.demo && (
            <a href={links.demo} target="_blank" rel="noreferrer">Live demo ↗</a>
          )}
        </div>
      </div>
    </article>
  );
}
