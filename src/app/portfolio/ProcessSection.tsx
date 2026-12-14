import { Plus } from "lucide-react";
import { hero, processSteps } from "../content/portfolioContent";

export function ProcessSection() {
  return (
    <section id="process" className="process" aria-labelledby="process-title">
      <div className="process-inner">
        <div className="process-lead">
          <p id="process-title" className="mono">Process</p>
          <h2 className="slogan">
            Make things<br /> <span>work.</span>
          </h2>
          <p className="workflow">I use AI to compare designs, review code and plan refactors.</p>
          <p className="tools">{hero.body}</p>
        </div>
        <ol className="steps">
          {processSteps.map((s, i) => (
            <li key={s.title}>
              <details className="step" name="process" open={i === 0}>
                <summary>
                  <span className="step-index">{String(i + 1).padStart(2, "0")}</span>
                  {s.title}
                  <Plus aria-hidden size={24} />
                </summary>
                <div className="step-body">
                  <p className="step-proof">
                    <strong>{s.proof.work}</strong> {s.proof.text}
                  </p>
                  <ul>
                    {s.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              </details>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
