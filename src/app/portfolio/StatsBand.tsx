import { GraduationCap, GitBranch, PenLine } from "lucide-react";
import { stats } from "../content/portfolioContent";

const icons = { repo: GitBranch, post: PenLine, gpa: GraduationCap };

export function StatsBand() {
  return (
    <section className="stats" aria-label="At a glance">
      {stats.map(({ icon, value, label }) => {
        const Icon = icons[icon];
        return (
          <div key={label} className="stat">
            <Icon aria-hidden size={40} strokeWidth={1.4} />
            <div>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          </div>
        );
      })}
    </section>
  );
}
