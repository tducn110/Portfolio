import { ArrowDown } from "lucide-react";
import { about, hero, site } from "../content/portfolioContent";
import { works } from "../content/works";
import { Link } from "../router";
import { LocalTime } from "./LocalTime";
import { usePhone } from "./usePhone";

// React 18 forwards the lowercase attribute. A global preload also downloaded the art on /work.
const artwork = { src: "/hero-art.webp", width: 1914, height: 1156, fetchpriority: "high" };

export function Hero() {
  const phone = usePhone();
  return (
    <section id="top" className="hero">
      {!phone && <img className="hero-art" alt="" {...artwork} />}
      <div className="hero-copy">
        <p className="badge">
          <i aria-hidden="true" />
          Open to internships
        </p>
        <h1>
          {hero.title.map((line, i) => (
            <span key={line}>
              {line}
              {i === hero.title.length - 1 && <b>.</b>}
            </span>
          ))}
        </h1>
        <p className="lead">
          {hero.role} <i aria-hidden="true" /> <span>{hero.focus}</span>
        </p>
        <p className="pitch">{hero.pitch}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={hero.primary.href}>
            {hero.primary.label} <ArrowDown aria-hidden size={16} />
          </a>
          <Link className="btn btn-secondary" href={hero.secondary.href}>
            {hero.secondary.label} <sup>{works.length}</sup>
          </Link>
        </div>
        <div className="code-card" aria-hidden="true">
          <div className="code-bar">
            <i />
            <i />
            <i />
            <span>{site.brand}.ts</span>
          </div>
          <div className="code-body">
            <span className="code-line">
              <span className="c-k">const</span> dev = {"{"}
            </span>
            <span className="code-line">
              {"  "}focus: <span className="c-s">"{hero.badgeRoles.slice(0, 2).join(" / ")}"</span>,
            </span>
            <span className="code-line">
              {"  "}stack: [{about.skills[0].items.slice(0, 2).map((x, i) => (
                <span key={x}>
                  {i > 0 && ", "}
                  <span className="c-s">"{x}"</span>
                </span>
              ))}],
            </span>
            <span className="code-line">{"};"}</span>
          </div>
        </div>
      </div>
      <p className="hero-meta">
        <span>
          {site.location} · <LocalTime /> ICT
        </span>
      </p>
    </section>
  );
}
