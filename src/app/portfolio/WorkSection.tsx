import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, work } from "../content/portfolioContent";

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

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <div className="work-head">
        <div>
          <p className="eyebrow">
            <i aria-hidden="true" />
            {work.eyebrow}
          </p>
          <h2 id="work-title">{work.title}</h2>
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
        {projects.map((p, i) => (
          <li key={p.name} className={`card card-${i % 5}`}>
            <div className="card-cover">
              <span>{String(i + 1).padStart(2, "0")}</span>
              <small>{p.type}</small>
            </div>
            <div className="card-body">
              <h3>{p.name}</h3>
              <p>{p.solution}</p>
              <dl>
                <dt>Role</dt>
                <dd>{p.role}</dd>
              </dl>
              {p.link && (
                <a href={p.link} target="_blank" rel="noreferrer">
                  View project <ArrowUpRight aria-hidden size={14} />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
