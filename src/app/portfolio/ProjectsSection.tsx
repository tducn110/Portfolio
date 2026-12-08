import { Project, projects } from "../content/portfolioContent";
import { motionAttr, SectionHeader } from "./shared";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const isCaseStudy = Boolean(project.featured);

  return (
    <article
      className={`project-card reveal ${isCaseStudy ? "case-study-card" : ""}`}
      data-motion={motionAttr("project-card")}
      data-project-index={index}
    >
      <div className="project-index">{String(index + 1).padStart(2, "0")}</div>
      <div className="project-main">
        <div className="project-meta-top">
          {isCaseStudy ? (
            <span className="case-study-badge">CASE STUDY / {project.type}</span>
          ) : (
            <p>{project.type}</p>
          )}
          <span className="project-status-pill">{project.status}</span>
        </div>
        <div className={`project-title-row ${isCaseStudy ? "is-featured" : ""}`}>
          <h3 className={isCaseStudy ? "case-study-title" : ""}>{project.name}</h3>
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
              View Source ↗
            </a>
          )}
        </div>
      </div>
      <div className="project-notes">
        <div>
          <span>Problem</span>
          <p>{project.problem}</p>
        </div>
        <div>
          <span>Solution</span>
          <p>{project.solution}</p>
        </div>
        <div>
          <span>Role</span>
          <p>{project.role}</p>
        </div>
        <div>
          <span>Stack</span>
          <p>{project.stack}</p>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="section-shell projects-section"
      data-component="ProjectsSection"
      data-file="src/app/portfolio/ProjectsSection.tsx"
    >
      <SectionHeader
        eyebrow="Laboratory"
        title="Project Atlas."
        body="A catalog of technical experiments, architectural prototypes, and algorithmic investigations. Documenting the iterative process of computational design."
      />

      <div className="project-stack" data-motion={motionAttr("project-stack")}>
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
