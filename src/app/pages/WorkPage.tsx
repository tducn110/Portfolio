import { useRef, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { PageHeader } from "../portfolio/PageHeader";
import { pages } from "../content/portfolioContent";
import { type Category, type Work, categories, works } from "../content/works";

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/\u0111/g, "d");

export function WorkPage() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [q, setQ] = useState("");
  const search = useRef<HTMLInputElement>(null);
  const query = norm(q.trim());
  const match = (w: Work, group: string) =>
    !query || norm([w.name, w.type, w.role, group, ...(w.stack ?? [])].join(" ")).includes(query);
  const groups = categories
    .filter((c) => filter === "all" || c.id === filter)
    .map((c) => ({ ...c, items: works.filter((w) => w.category === c.id && match(w, c.label)) }))
    .filter((g) => g.items.length > 0);
  const count = groups.reduce((total, group) => total + group.items.length, 0);
  const filtered = query !== "" || filter !== "all";

  function clearFilters() {
    setQ("");
    setFilter("all");
    search.current?.focus();
  }

  return (
    <main id="top" className="page">
      <PageHeader {...pages.work} level="h1" />

      <label className="work-search">
        <Search aria-hidden size={16} />
        <input
          ref={search}
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search projects or tech"
          aria-label="Find a project"
        />
      </label>

      <div className="filters" role="group" aria-label="Filter works">
        {[{ id: "all" as const, label: "All" }, ...categories].map((c) => (
          <button key={c.id} type="button" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
            {c.label}
            <small>{c.id === "all" ? works.length : works.filter((w) => w.category === c.id).length}</small>
          </button>
        ))}
      </div>

      <div className="work-status">
        <span role="status">
          {count === 0 ? "No projects match." : `${count} ${count === 1 ? "project" : "projects"}`}
        </span>
        {filtered && <button type="button" onClick={clearFilters}>Clear filters</button>}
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
