
import { Link } from "react-router-dom";


const sections = [
  {
    id: "purpose",
    number: "01",
    title: "Website & Purpose",
    content: (
      <p>
        This website is a personal professional portfolio showcasing
        my experience, projects and work in SEO, technical SEO,
        keyword research and digital marketing.
      </p>
    ),
  },
  {
    id: "accuracy",
    number: "02",
    title: "Information & Accuracy",
    content: (
      <p>
        I make reasonable efforts to keep information accurate and
        updated. However, website content is provided for general
        informational purposes and may change without notice.
      </p>
    ),
  },
  {
    id: "services",
    number: "03",
    title: "Services & Results",
    content: (
      <>
        <p>
          Digital marketing results depend on competition, search
          engine updates, website condition and other external factors.
        </p>
        <ul>
          <li>No guaranteed search rankings.</li>
          <li>No guaranteed traffic or lead volume.</li>
          <li>No guaranteed advertising returns.</li>
        </ul>
        <p>
          Project scope, deliverables, pricing and timelines will be
          agreed separately before work begins.
        </p>
      </>
    ),
  },
  {
    id: "ownership",
    number: "04",
    title: "Intellectual Property",
    content: (
      <p>
        Original website content, graphics and portfolio materials
        are owned by or used with permission by Mahesh Elluri.
        Third-party trademarks and logos remain the property of
        their respective owners.
      </p>
    ),
  },
  {
    id: "usage",
    number: "05",
    title: "Acceptable Use",
    content: (
      <>
        <p>You agree not to:</p>
        <ul>
          <li>Attempt unauthorised access to website systems.</li>
          <li>Interfere with website functionality or security.</li>
          <li>Upload malicious software or harmful code.</li>
          <li>Use the website for unlawful activities.</li>
          <li>Misuse website content or intellectual property.</li>
        </ul>
      </>
    ),
  },
  {
    id: "enquiries",
    number: "06",
    title: "Enquiries & Communication",
    content: (
      <p>
        Submitting a contact form does not automatically create a
        client relationship or service agreement. Any project
        engagement will be discussed and agreed separately.
      </p>
    ),
  },
  {
    id: "external",
    number: "07",
    title: "External Services",
    content: (
      <p>
        This website may contain links to third-party websites and
        platforms. I do not control their availability, content,
        security or privacy practices.
      </p>
    ),
  },
  {
    id: "liability",
    number: "08",
    title: "Liability",
    content: (
      <p>
        To the extent permitted by applicable law, I am not
        responsible for indirect or consequential losses arising
        from website use. Nothing in these terms excludes rights
        or liabilities that cannot lawfully be excluded.
      </p>
    ),
  },
  {
    id: "privacy",
    number: "09",
    title: "Privacy",
    content: (
      <p>
        Your information is handled according to the{" "}
        <Link to="/privacy-policy">Privacy Policy</Link>.
        Please review it to understand how submitted information
        may be collected and used.
      </p>
    ),
  },
  {
    id: "updates",
    number: "10",
    title: "Updates & Applicable Law",
    content: (
      <p>
        These terms may be updated when website functionality,
        services or applicable legal requirements change.
        They are governed by the laws applicable in India,
        subject to applicable legal requirements.
      </p>
    ),
  },
  {
    id: "contact",
    number: "11",
    title: "Get in Touch",
    content: (
      <p>
        For questions about these terms, contact me at{" "}
        <a href="mailto:wyonareofficial@gmail.com">
          wyonareofficial@gmail.com
        </a>.
      </p>
    ),
  },
];

export default function TermsConditions() {
  return (
    <main className="legal-page">
      <div className="legal-container">

        <header className="legal-header">
          <Link to="/" className="legal-back">
            <span>←</span> Back to portfolio
          </Link>

          <div className="legal-heading">
            <span className="legal-eyebrow">
              INFORMATION / 02
            </span>

            <h1>
              Terms<span className="legal-accent">.</span>
              <br />
              & Conditions
            </h1>

            <p className="legal-intro">
              A few simple guidelines about using this website
              and working together professionally.
            </p>
          </div>

          <div className="legal-meta">
            <span>DOCUMENT TYPE</span>
            <strong>Website Terms</strong>
            <span>LAST UPDATED</span>
            <strong>30 NOV 2026</strong>
          </div>
        </header>

        <div className="legal-layout">

          <aside className="legal-sidebar">
            <span className="legal-sidebar-label">
              ON THIS PAGE
            </span>

            <nav>
              {sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  <span>{section.number}</span>
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="legal-sidebar-note">
              <span className="legal-dot" />
              Clear terms. Transparent work.
            </div>
          </aside>

          <article className="legal-content">
            <div className="legal-opening">
              <span className="legal-opening-mark">"</span>
              <p>
                Welcome to my digital space. By accessing or using
                this website, you agree to the following terms,
                subject to applicable law.
              </p>
            </div>

            {sections.map((section) => (
              <section
                className="legal-section"
                id={section.id}
                key={section.id}
              >
                <span className="legal-section-number">
                  {section.number} /
                </span>

                <div>
                  <h2>{section.title}</h2>
                  <div className="legal-section-body">
                    {section.content}
                  </div>
                </div>
              </section>
            ))}

            <div className="legal-bottom">
              <div>
                <span className="legal-eyebrow">
                  NEED CLARIFICATION?
                </span>
                <h3>Let's talk.</h3>
                <p>Have a question about these terms?</p>
              </div>

              <a
                href="mailto:wyonareofficial@gmail.com"
                className="legal-contact-link"
              >
                Contact me ↗
              </a>
            </div>

            <footer className="legal-page-footer">
              <span>© 2026 Mahesh Elluri</span>
              <div>
                <Link to="/privacy-policy">Privacy Policy</Link>
                <Link to="/">Home</Link>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </main>
  );
}
