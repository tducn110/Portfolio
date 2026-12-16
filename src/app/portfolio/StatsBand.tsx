import { ArrowUpRight } from "lucide-react";
import { stats } from "../content/portfolioContent";

export function StatsBand({ onOpenCase }: { onOpenCase: (id: string) => void }) {
  return (
    <section className="stats" aria-label="Evidence from selected work">
      {stats.map((s) => (
        <button key={s.work} type="button" className="stat" aria-haspopup="dialog" onClick={() => onOpenCase(s.href.slice(1))}>
          <strong>
            {s.work} <ArrowUpRight aria-hidden size={14} strokeWidth={1.8} />
          </strong>
          <span>{s.note}</span>
          <small>{s.extra}</small>
        </button>
      ))}
    </section>
  );
}
