import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const achievements = project.result?.achievements || [];
  const expertise = project.expertise || [];
  const tools = project.tools || [];

  return (
    <article className="card project-card">
      <div className="project-card-meta">
        <p className="eyebrow">{project.category}</p>
        {project.projectType && (
          <span className="project-type">{project.projectType}</span>
        )}
      </div>

      <h2>{project.title}</h2>
      <p className="project-summary">{project.summary}</p>

      {project.role && (
        <p className="project-role">
          <strong>Role:</strong> {project.role}
        </p>
      )}

      {expertise.length > 0 && (
        <div className="project-card-section">
          <h3>Expertise demonstrated</h3>
          <div className="project-tags">
            {expertise.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      )}

      {tools.length > 0 && (
        <div className="project-card-section">
          <h3>Tools & platforms</h3>
          <p className="project-tools-list">{tools.join(" · ")}</p>
        </div>
      )}

      {achievements.length > 0 && (
        <div className="project-outcomes">
          <h3>{project.result?.heading || "Documented outcomes"}</h3>
          <ul>
            {achievements.slice(0, 2).map((item, index) => (
              <li key={`${project.slug}-outcome-${index}`}>{item}</li>
            ))}
          </ul>
        </div>
      )}

      <Link
        className="link"
        to={`/projects/${project.slug}`}
        aria-label={`Read the ${project.title} case study`}
      >
        Explore Case Study <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
