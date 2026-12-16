import { useEffect, useLayoutEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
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

const caseLabels = { owned: "Owned", decision: "Decision", result: "Result", limit: "Limit" } as const;

function line(w: Work) {
  return [w.role, w.type].filter(Boolean).join(" · ");
}

function ProjectDialog({
  index,
  onSelect,
  onClose,
}: {
  index: number;
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const work = featured[index];
  const next = featured[(index + 1) % featured.length];

  useLayoutEffect(() => {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog.current?.showModal();
  }, []);

  useEffect(() => {
    if (scroll.current) scroll.current.scrollTop = 0;
  }, [index]);

  function handleClose() {
    onClose();
    if (opener.current?.isConnected) opener.current.focus({ preventScroll: true });
  }

  return (
    <dialog
      ref={dialog}
      className="story-dialog"
      aria-labelledby="story-title"
      onClose={handleClose}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
        if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
          event.currentTarget.close();
        }
      }}
    >
      <div className="story-head">
        <span className="story-count">
          Project notes / {String(index + 1).padStart(2, "0")} of {String(featured.length).padStart(2, "0")}
        </span>
        <button type="button" className="story-close" aria-label="Close project notes" autoFocus onClick={() => dialog.current?.close()}>
          <X aria-hidden size={20} />
        </button>
      </div>

      <div ref={scroll} className="story-scroll" tabIndex={0} role="region" aria-label="Project details">
        <div className="story-body">
          <div className="story-identity">
            <Poster name={work.name as keyof typeof posters} />
            <h2 id="story-title">{work.name}</h2>
            <p className="story-byline">{[work.role, work.period].filter(Boolean).join(" · ")}</p>
            {work.stack && <p className="story-stack">{work.stack.join(" / ")}</p>}
          </div>

          <div className="story-notes">
            {work.case?.question && <p className="story-question">{work.case.question}</p>}
            {work.case && (
              <dl>
                {(Object.keys(caseLabels) as (keyof typeof caseLabels)[]).map((k) => (
                  <div key={k}>
                    <dt>{caseLabels[k]}</dt>
                    <dd>{work.case![k]}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>

      <div className="story-foot">
        <div className="story-links">
          {work.live && (
            <a href={work.live} target="_blank" rel="noreferrer" aria-label={`${work.name}, ${work.liveLabel ?? "live"}`}>
              {work.liveLabel ?? "Live"} <ArrowUpRight aria-hidden size={15} />
            </a>
          )}
          {work.source && (
            <a href={work.source} target="_blank" rel="noreferrer" aria-label={`${work.name}, source`}>
              Source <ArrowUpRight aria-hidden size={15} />
            </a>
          )}
          {work.links?.map((extra) => (
            <a key={extra.href} href={extra.href} target="_blank" rel="noreferrer">
              {extra.label} <ArrowUpRight aria-hidden size={15} />
            </a>
          ))}
          {work.private && <span>Private repository</span>}
        </div>
        <button type="button" className="story-next" onClick={() => onSelect(ids[next.name])}>
          Next project <ArrowRight aria-hidden size={16} />
        </button>
      </div>
    </dialog>
  );
}

export function WorkSection({
  activeCase,
  onOpenCase,
}: {
  activeCase: string | null;
  onOpenCase: (id: string | null) => void;
}) {
  const { eyebrow, title } = pages.home.work;
  const activeIndex = activeCase ? featured.findIndex((w) => ids[w.name] === activeCase) : -1;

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
        {featured.map((w) => {
          const id = ids[w.name];
          return (
            <li key={w.name} id={id} className="card">
              <Poster name={w.name as keyof typeof posters} />
              <div className="card-body">
                <h3>
                  <button type="button" aria-haspopup="dialog" onClick={() => onOpenCase(id)}>
                    {w.name} <ArrowUpRight aria-hidden size={16} />
                  </button>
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
          );
        })}
      </ul>
      <Link className="all-row" href="/work">
        Explore all {works.length} projects <ArrowRight aria-hidden size={16} />
      </Link>
      {activeIndex >= 0 && (
        <ProjectDialog index={activeIndex} onSelect={(id) => onOpenCase(id)} onClose={() => onOpenCase(null)} />
      )}
    </section>
  );
}
