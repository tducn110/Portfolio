import { PageHeader } from "./PageHeader";
import { pages, processSteps } from "../content/portfolioContent";

export function ProcessSection() {
  return (
    <section id="process" className="page page-section" aria-label={pages.process.eyebrow}>
      <PageHeader {...pages.process} />
      <ol className="steps">
        {processSteps.map((s, i) => (
          <li key={s.title} className="step">
            <span className="step-index">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.title}</h3>
            <ul>
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="step-proof">
              <strong>{s.proof.work}</strong> {s.proof.text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
