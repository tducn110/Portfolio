import { ArrowRight } from "lucide-react";
import { hero } from "../content/portfolioContent";
import { Link } from "../router";

export function Hero() {
  return (
    <section id="top" className="hero">
      <img className="hero-art" src="/hero-art.webp" alt="" />
      <div className="hero-copy">
        <p className="badge">
          <i aria-hidden="true" />
          {hero.badge}
        </p>
        <h1>
          {hero.title.map((line, i) => (
            <span key={line} className={i === hero.title.length - 1 ? "accent" : undefined}>
              {line}
              {i === hero.title.length - 1 && <b>.</b>}
            </span>
          ))}
        </h1>
        <p className="lead">{hero.body}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href={hero.primary.href}>
            {hero.primary.label} <ArrowRight aria-hidden size={16} />
          </a>
          <Link className="btn btn-secondary" href={hero.secondary.href}>
            {hero.secondary.label}
          </Link>
        </div>
      </div>
    </section>
  );
}
