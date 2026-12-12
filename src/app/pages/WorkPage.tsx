import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "../portfolio/PageHeader";
import { pages } from "../content/portfolioContent";
import { type Category, categories, works } from "../content/works";

export function WorkPage() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const groups = categories
    .filter((c) => filter === "all" || c.id === filter)
    .map((c) => ({ ...c, items: works.filter((w) => w.category === c.id) }));

  return (
    <main className="page">
      <PageHeader {...pages.work} level="h1" />

      <div className="filters" role="group" aria-label="Filter works">
        {[{ id: "all" as const, label: "All" }, ...categories].map((c) => (
          <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
            {c.label}
            <small>{c.id === "all" ? works.length : works.filter((w) => w.category === c.id).length}</small>
          </button>
        ))}
      </div>

      {groups.map((g) => (
        <section key={g.id} className="work-group" aria-labelledby={`g-${g.id}`}>
          <h2 id={`g-${g.id}`}>{g.label}</h2>
          <ul className="work-list">
            {g.items.map((w) => (
              <li key={w.name} className="work-row">
                <div className="work-main">
                  <h3>{w.name}</h3>
                  {w.role && <p>{w.role}</p>}
                </div>
                <div className="work-type">
                  <p>{w.type}</p>
                  {w.stack && <p className="work-stack">{w.stack.join(" · ")}</p>}
                </div>
                <p className="work-period">{w.period}</p>
                <div className="work-links">
                  {w.live && (
                    <a href={w.live} target="_blank" rel="noreferrer" aria-label={`${w.name}, ${w.liveLabel ?? "live"}`}>
                      {w.liveLabel ?? "Live"} <ArrowUpRight aria-hidden size={14} />
                    </a>
                  )}
                  {w.source && (
                    <a href={w.source} target="_blank" rel="noreferrer" aria-label={`${w.name}, source`}>
                      Source <ArrowUpRight aria-hidden size={14} />
                    </a>
                  )}
                  {w.private && <span>Private</span>}
                </div>
                {w.case && (
                  <dl className="work-case">
                    {(["owned", "decision", "result", "limit"] as const).map((k) => (
                      <div key={k}>
                        <dt>{{ owned: "Owned", decision: "Decision", result: "Result", limit: "Limit" }[k]}</dt>
                        <dd>{w.case![k]}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
