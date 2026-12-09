import { PageHeader } from "./PageHeader";
import { about, pages } from "../content/portfolioContent";

export function AboutSection() {
  const { education, experience, skills } = about;
  return (
    <section id="about" className="page page-section" aria-label={pages.about.eyebrow}>
      <PageHeader {...pages.about} />

      <section className="about-block" aria-labelledby="edu">
        <h3 id="edu">Education</h3>
        <div>
          <h4>{education.school}</h4>
          <p className="meta">
            {education.degree} · {education.period}
          </p>
          <ul>
            {education.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-block" aria-labelledby="exp">
        <h3 id="exp">Experience</h3>
        <div className="about-stack">
          {experience.map((e) => (
            <div key={e.org}>
              <h4>{e.org}</h4>
              <p className="meta">
                {e.role} · {e.period}
              </p>
              <ul>
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="about-block" aria-labelledby="skills">
        <h3 id="skills">Skills</h3>
        <div className="about-stack">
          {skills.map((s) => (
            <div key={s.label}>
              <h4>{s.label}</h4>
              <p className="chips">
                {s.items.map((i) => (
                  <span key={i}>{i}</span>
                ))}
              </p>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
