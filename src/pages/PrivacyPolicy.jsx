
import { Link } from "react-router-dom";


const sections = [
  {
    id: "collection",
    number: "01",
    title: "Information We Collect",
    content: (
      <>
        <p>
          Depending on how you interact with this website,
          certain information may be collected.
        </p>
        <ul>
          <li>Name and email address.</li>
          <li>Phone number, if provided.</li>
          <li>Website URL and business details submitted through forms.</li>
          <li>Messages and project enquiry details.</li>
          <li>Technical information such as browser, device and access logs.</li>
        </ul>
        <p>
          You can browse this portfolio without submitting personal information.
        </p>
      </>
    ),
  },
  {
    id: "usage",
    number: "02",
    title: "How We Use Your Information",
    content: (
      <>
        <p>Information may be used to:</p>
        <ul>
          <li>Respond to enquiries and messages.</li>
          <li>Discuss SEO and digital marketing services.</li>
          <li>Understand project requirements.</li>
          <li>Improve website functionality and user experience.</li>
          <li>Maintain security and prevent spam.</li>
          <li>Meet applicable legal obligations.</li>
        </ul>
      </>
    ),
  },
  {
    id: "services",
    number: "03",
    title: "Third-Party Services",
    content: (
      <>
        <p>This website may use third-party services, including:</p>
        <ul>
          <li>
            <strong>Vercel:</strong> Website hosting and infrastructure.
          </li>
          <li>
            <strong>Supabase:</strong> Database storage for contact submissions.
          </li>
        </ul>
        <p>
          These providers may process relevant information to provide
          their services, subject to their respective terms and privacy policies.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    number: "04",
    title: "Cookies & Tracking",
    content: (
      <p>
        This website may use essential cookies or technical features
        required for functionality. Analytics or advertising technologies
        may also be introduced. Where consent is legally required,
        appropriate consent mechanisms will be provided. You can also
        manage cookies through your browser settings.
      </p>
    ),
  },
  {
    id: "sharing",
    number: "05",
    title: "Sharing of Information",
    content: (
      <p>
        Personal information submitted through this website is not sold.
        Information may be shared with necessary service providers,
        competent authorities where legally required, or where necessary
        to protect legitimate legal interests.
      </p>
    ),
  },
  {
    id: "security",
    number: "06",
    title: "Data Retention & Security",
    content: (
      <p>
        Information is retained only for as long as reasonably necessary
        for its intended purpose, unless otherwise required by law.
        Reasonable technical and organisational safeguards are used.
        However, no electronic storage or internet transmission system
        can be guaranteed to be completely secure.
      </p>
    ),
  },
  {
    id: "rights",
    number: "07",
    title: "Your Privacy Rights",
    content: (
      <>
        <p>Subject to applicable law, you may request:</p>
        <ul>
          <li>Access to information you have submitted.</li>
          <li>Correction of inaccurate information.</li>
          <li>Deletion of information where applicable.</li>
          <li>Withdrawal of consent where processing is based on consent.</li>
          <li>Assistance with privacy-related concerns.</li>
        </ul>
      </>
    ),
  },
  {
    id: "external",
    number: "08",
    title: "External Links",
    content: (
      <p>
        This website may link to external websites and professional
        platforms. Their privacy practices are governed by their own
        policies, which are outside my control.
      </p>
    ),
  },
  {
    id: "children",
    number: "09",
    title: "Children's Privacy",
    content: (
      <p>
        This portfolio is intended for a general audience and is not
        specifically directed at children. Please do not submit another
        person's personal information without appropriate authority.
      </p>
    ),
  },
  {
    id: "updates",
    number: "10",
    title: "Policy Updates",
    content: (
      <p>
        This policy may be updated to reflect changes in website
        functionality, services, technology or applicable laws.
        Updates will be published on this page with a revised date.
      </p>
    ),
  },
  {
    id: "contact",
    number: "11",
    title: "Privacy Enquiries",
    content: (
      <p>
        For privacy-related questions or requests, contact me at{" "}
        <a href="mailto:wyonareofficial@gmail.com">
          wyonareofficial@gmail.com
        </a>.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <div className="legal-container">

        <header className="legal-header">
          <Link to="/" className="legal-back">
            <span>←</span> Back to portfolio
          </Link>

          <div className="legal-heading">
            <span className="legal-eyebrow">
              INFORMATION / 01
            </span>

            <h1>
              Privacy
              <span className="legal-accent">.</span>
              <br />
              Policy
            </h1>

            <p className="legal-intro">
              Your information matters. Here's how this website
              handles the information you choose to share.
            </p>
          </div>

          <div className="legal-meta">
            <span>DOCUMENT TYPE</span>
            <strong>Privacy Information</strong>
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
                <a
                  key={section.id}
                  href={`#${section.id}`}
                >
                  <span>{section.number}</span>
                  {section.title}
                </a>
              ))}
            </nav>

            <div className="legal-sidebar-note">
              <span className="legal-dot" />
              Privacy. Transparency. Trust.
            </div>
          </aside>

          <article className="legal-content">

            <div className="legal-opening">
              <span className="legal-opening-mark">"</span>
              <p>
                Welcome to my portfolio. Your privacy is important
                to me. This policy explains what information may be
                collected, why it is used and how it is handled
                when you visit this website or submit an enquiry.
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
                  YOUR PRIVACY MATTERS
                </span>
                <h3>Questions?</h3>
                <p>I'm happy to address privacy-related concerns.</p>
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
                <Link to="/terms-and-conditions">
                  Terms & Conditions
                </Link>
                <Link to="/">Home</Link>
              </div>
            </footer>

          </article>
        </div>
      </div>
    </main>
  );
}
