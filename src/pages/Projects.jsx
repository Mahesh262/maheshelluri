import SEO from "../components/SEO.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import projects from "../data/projects.js";
import site from "../data/site.js";

export default function Projects() {
  const pageUrl = `${site.url.replace(/\/$/, "")}/projects`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "SEO Projects and Case Studies",
    description:
      "Practical SEO case studies covering technical SEO, local SEO, keyword research and content strategy.",
    url: pageUrl,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: projects.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: project.title,
        url: `${pageUrl}/${project.slug}`,
      })),
    },
  };

  return (
    <div className="cinema-home">
      <SEO
        title="SEO Projects and Case Studies | Elluri Mahesh"
        path="/projects"
        description="Explore practical SEO case studies by Elluri Mahesh, covering technical SEO audits, local SEO, keyword research and content strategy."
        jsonLd={schema}
      />

      <main id="main" className="ch-projects-page">
        <section className="ch-projects-section">
          <div className="ch-section-top ch-animate ch-delay-1">
            <span className="ch-section-number">01</span>
            <span className="ch-section-line" />
            <span className="ch-section-category">PORTFOLIO & CASE STUDIES</span>
          </div>

          <div className="ch-animate ch-delay-2" style={{ marginBottom: "25px" }}>
            <Breadcrumbs
              items={[
                { label: "Home", to: "/" },
                { label: "Projects" },
              ]}
            />
          </div>

          <div className="ch-project-heading ch-animate ch-delay-3">
            <div>
              <p className="ch-red-label">EXPERIENCE & EXPERTISE</p>
              <h1>
                SEO projects and <br />
                <span>case studies.</span>
              </h1>
            </div>
            <p className="ch-lead-text">
              Explore my SEO analysis and strategy work, including technical
              audits, local search, keyword research and content planning.
              Each case study explains the scope, approach and documented
              outcomes. Performance claims are included only when supported
              by evidence.
            </p>
          </div>

          <div className="ch-project-grid ch-animate ch-delay-4">
            {projects.map((project, index) => (
              <div
                className="ch-project-item home-reveal home-visible"
                style={{ "--card-index": index + 1 }}
                key={project.slug}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
