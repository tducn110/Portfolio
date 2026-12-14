import { ArrowUpRight } from "lucide-react";
import { stats } from "../content/portfolioContent";

export function StatsBand() {
  return (
    <nav className="stats" aria-label="Evidence from selected work">
      {stats.map((s) => (
        <a key={s.work} className="stat" href={s.href}>
          <strong>
            {s.work} <ArrowUpRight aria-hidden size={14} strokeWidth={1.8} />
          </strong>
          <span>{s.note}</span>
          <small>{s.extra}</small>
        </a>
      ))}
    </nav>
  );
}
