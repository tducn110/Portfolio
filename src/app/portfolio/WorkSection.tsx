import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { pages } from "../content/portfolioContent";
import { featured, works } from "../content/works";
import { Link } from "../router";

export function WorkSection() {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = () => {
    const el = track.current;
    if (el) setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  };
  useEffect(update, []);

  const move = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (el.firstElementChild as HTMLElement).offsetWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const { eyebrow, title } = pages.home.work;

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="work-head">
        <div>
          <p className="eyebrow">
            <i aria-hidden="true" />
            {eyebrow}
          </p>
          <h2 id="work-title">{title}</h2>
        </div>
        <div className="carousel-controls">
          <button type="button" aria-label="Previous projects" disabled={edge.start} onClick={() => move(-1)}>
            <ArrowLeft aria-hidden size={18} />
          </button>
          <button type="button" className="next" aria-label="Next projects" disabled={edge.end} onClick={() => move(1)}>
            <ArrowRight aria-hidden size={18} />
          </button>
        </div>
      </div>

      <ul className="cards" ref={track} onScroll={update} tabIndex={0} aria-label="Projects">
        {featured.map((w, i) => (
          <li key={w.name} className={`card card-${i % 5}`}>
            <div className="card-cover">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <small>{w.type}</small>
            </div>
            <div className="card-body">
              <h3>{w.name}</h3>
              {w.role && <p className="card-role">{w.role}</p>}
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
        <li className="card card-all">
          <Link href="/work">
            <strong>{works.length}</strong>
            <span>
              All works <ArrowRight aria-hidden size={16} />
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}
