import { useParams, Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import projects from "../data/projects.js";
import NotFound from "./NotFound.jsx";
import site from "../data/site.js";

function ContentList({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="case-study-list">
      {items.map((item, index) => (
        <li key={`${index}-${item}`}>{item}</li>
      ))}
    </ul>
  );
}

function CaseStudySection({ number, eyebrow, title, children, className = "" }) {
  if (!children) return null;
  return (
    <section className={`case-study-section ${className}`}>
      <div className="case-study-section-index">
        <span>{number}</span>
        <span className="case-study-index-line" />
        <span>{eyebrow}</span>
      </div>
      <div className="case-study-section-body">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <NotFound />;

  const path = `/projects/${project.slug}`;
  const pageUrl = `${site.url.replace(/\/$/, "")}${path}`;
  const achievements = project.result?.achievements || [];
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: pageUrl,
    creator: { "@type": "Person", name: site.name, url: site.url },
    about: [project.category, ...(project.expertise || [])],
    ...(project.datePublished ? { datePublished: project.datePublished } : {}),
    ...(project.dateModified ? { dateModified: project.dateModified } : {}),
  };

  return (
    <>
      <SEO
        title={`${project.title} | SEO Case Study | Elluri Mahesh`}
        path={path}
        description={project.summary}
        type="article"
        jsonLd={schema}
      />

      <main id="main" className="container page project-detail-page case-study-page">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Projects", to: "/projects" },
            { label: project.title },
          ]}
        />

        <header className="case-study-hero">
          <div className="case-study-hero-copy">
            <div className="case-study-kicker">
              <span className="case-study-kicker-dot" />
              <span>{project.category} / CASE STUDY</span>
            </div>
            <h1>{project.title}</h1>
            <p className="case-study-intro">{project.summary}</p>
            <div className="case-study-hero-tags">
              {(project.expertise || []).slice(0, 4).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>

          <aside className="case-study-snapshot" aria-label="Project overview">
            <p className="case-study-snapshot-label">PROJECT SNAPSHOT</p>
            <div className="case-study-snapshot-row">
              <span>Focus</span><strong>{project.projectType || project.category}</strong>
            </div>
            {project.role && (
              <div className="case-study-snapshot-row"><span>Role</span><strong>{project.role}</strong></div>
            )}
            {project.duration && (
              <div className="case-study-snapshot-row"><span>Duration</span><strong>{project.duration}</strong></div>
            )}
            {project.projectDate && (
              <div className="case-study-snapshot-row"><span>Period</span><strong>{project.projectDate}</strong></div>
            )}
            <div className="case-study-snapshot-row"><span>Deliverable</span><strong>SEO analysis & recommendations</strong></div>
          </aside>
        </header>

        <div className="case-study-body">
          <CaseStudySection number="01" eyebrow="CONTEXT" title="The project overview">
            <p>{project.overview || project.summary}</p>
          </CaseStudySection>

          {(project.challenge || project.objectives?.length > 0) && (
            <CaseStudySection number="02" eyebrow="THE CHALLENGE" title="What needed attention">
              {project.challenge && <p>{project.challenge}</p>}
              {project.objectives?.length > 0 && <ContentList items={project.objectives} />}
            </CaseStudySection>
          )}

          {(project.strategy?.length > 0 || project.experience?.length > 0) && (
            <CaseStudySection number="03" eyebrow="THE APPROACH" title="Research & strategy">
              {project.strategy?.length > 0 && <ContentList items={project.strategy} />}
              {project.experience?.length > 0 && (
                <div className="case-study-subsection">
                  <h3>My responsibilities</h3>
                  <ContentList items={project.experience} />
                </div>
              )}
            </CaseStudySection>
          )}

          {project.work?.length > 0 && (
            <CaseStudySection number="04" eyebrow="THE EXECUTION" title="What I worked on">
              <div className="case-study-work-grid">
                {project.work.map((item, index) => (
                  <div className="case-study-work-item" key={`${index}-${item}`}>
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <p>{item}</p>
                  </div>
                ))}
              </div>
            </CaseStudySection>
          )}

          {(achievements.length > 0 || project.result?.metrics?.length > 0 || project.evidence?.length > 0) && (
            <CaseStudySection number="05" eyebrow="OUTCOMES & PROOF" title="Results and evidence">
              {project.result?.metrics?.length > 0 && (
                <div className="result-metrics">
                  {project.result.metrics.map((metric, index) => (
                    <div className="result-metric" key={`${metric.label}-${index}`}>
                      <h3>{metric.value}</h3><p>{metric.label}</p>
                      {metric.period && <small>{metric.period}</small>}
                    </div>
                  ))}
                </div>
              )}
              <ContentList items={achievements} />
              {project.evidence?.length > 0 && (
                <div className="project-evidence-grid">
                  {project.evidence.map((item, index) => (
                    <figure key={`${item.image}-${index}`}>
                      <img src={item.image} alt={item.alt || `${project.title} evidence ${index + 1}`} loading="lazy" />
                      {item.caption && <figcaption>{item.caption}</figcaption>}
                    </figure>
                  ))}
                </div>
              )}
              {!project.evidence?.length && (
                <p className="case-study-evidence-note">Supporting screenshots or performance data can be added here when available.</p>
              )}
            </CaseStudySection>
          )}

          {(project.learnings?.length > 0 || project.expertise?.length > 0 || project.tools?.length > 0) && (
            <CaseStudySection number="06" eyebrow="REFLECTION" title="What this project demonstrates">
              {project.learnings?.length > 0 && <ContentList items={project.learnings} />}
              {project.expertise?.length > 0 && (
                <div className="project-tags case-study-skill-tags">
                  {project.expertise.map((item) => <span key={item}>{item}</span>)}
                </div>
              )}
              {project.tools?.length > 0 && (
                <div className="case-study-subsection"><h3>Tools used</h3><p>{project.tools.join(" · ")}</p></div>
              )}
            </CaseStudySection>
          )}
        </div>

        <aside className="case-study-transparency">
          <span className="case-study-transparency-mark">i</span>
          <div>
            <h2>Transparency note</h2>
            <p>{project.transparency || "This case study describes the documented scope and outcomes. Quantitative performance claims are included only when supporting data is available."}</p>
          </div>
        </aside>

        <div className="case-study-footer">
          <Link className="case-study-back-link" to="/projects">← Back to all projects</Link>
          <span>END OF CASE STUDY</span>
        </div>
      </main>
    </>
  );
}
