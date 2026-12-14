import { ArrowRight, ArrowUpRight } from "lucide-react";
import { pages } from "../content/portfolioContent";
import { featured, posters, works, type Work } from "../content/works";
import { Link } from "../router";
import { Poster } from "./Poster";

const ids: Record<string, string> = {
  Expiry: "expiry",
  "Caro AI": "caro",
  ECDR: "ecdr",
  CineVerse: "cineverse",
  "Finance Tracker V3": "finance",
  "Unsaid Words, Shared Hearts": "unsaid",
};

function line(w: Work) {
  return [w.role, w.type].filter(Boolean).join(" · ");
}

export function WorkSection() {
  const { eyebrow, title } = pages.home.work;

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="work-head">
        <div>
          <h2 id="work-title" className="page-title">
            <i aria-hidden="true" />
            {eyebrow}
          </h2>
          <p className="page-sub">{title}</p>
        </div>
        <Link className="index-link" href="/work">
          All projects <sup>{works.length}</sup>
        </Link>
      </div>

      <ul className="cards" aria-label="Selected projects">
        {featured.map((w) => (
          <li key={w.name} id={ids[w.name]} className="card">
            <Poster name={w.name as keyof typeof posters} />
            <div className="card-body">
              <h3>
                <a href={w.live ?? w.source ?? "/work"} target={w.live || w.source ? "_blank" : undefined} rel="noreferrer">
                  {w.name} <ArrowUpRight aria-hidden size={16} />
                </a>
              </h3>
              <p className="card-role">{line(w)}</p>
              <div className="card-links">
                {w.live && (
                  <a href={w.live} target="_blank" rel="noreferrer">
                    {w.liveLabel ?? "Live"} <ArrowUpRight aria-hidden size={14} />
                  </a>
                )}
                {w.source && (
                  <a href={w.source} target="_blank" rel="noreferrer">
                    Source <ArrowUpRight aria-hidden size={14} />
                  </a>
                )}
                {w.private && <span>Private repository</span>}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Link className="all-row" href="/work">
        Explore all {works.length} projects <ArrowRight aria-hidden size={16} />
      </Link>
    </section>
  );
}
