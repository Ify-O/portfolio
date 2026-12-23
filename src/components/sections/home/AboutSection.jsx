import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  TbSparkles,
  TbChartBar,
  TbPlugConnected,
  TbWorldWww,
  TbCloud,
  TbTrendingUp,
  TbExternalLink,
  TbShieldCheck,
} from "react-icons/tb";
import { FaAws } from "react-icons/fa";
import { SiGoogle, SiDatacamp } from "react-icons/si";

import {
  BIO,
  MISSION,
  TOP_SKILLS,
  SOFT_SKILLS,
  EXPERTISE,
  EXPERIENCE,
  CERTIFICATIONS,
  EDUCATION,
} from "../../../data/profile";

const ICONS = {
  sparkles: <TbSparkles />,
  chart: <TbChartBar />,
  plug: <TbPlugConnected />,
  web: <TbWorldWww />,
  cloud: <TbCloud />,
  growth: <TbTrendingUp />,
  shield: <TbShieldCheck />,
};

// One logo tile per issuer, so every certificate card looks the same
const BADGES = {
  google: { icon: <SiGoogle />, label: "Google" },
  aws: { icon: <FaAws />, label: "AWS" },
  datacamp: { icon: <SiDatacamp />, label: "DataCamp" },
  migracode: { text: "{ MigraCode }", label: "MigraCode Barcelona" },
  mckinsey: { text: "McKinsey.org", label: "McKinsey" },
  alx: { text: "ALX", label: "ALX Africa" },
  ai: { icon: <TbSparkles />, label: "AI course" },
};

const TABS = [
  { id: "expertise", label: "Expertise" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
];

function ExpertisePanel() {
  return (
    <div className="tab-grid">
      {EXPERTISE.map((item, index) => (
        <article
          className={`expertise-box ${item.core ? "expertise-core" : ""}`}
          key={item.title}
          style={{ "--n": index }}
        >
          <span className="expertise-icon" aria-hidden="true">
            {ICONS[item.icon]}
          </span>
          <h3>
            {item.title}
            {item.core && <span className="pillar-tag">The core</span>}
          </h3>
          <p>{item.text}</p>
        </article>
      ))}
    </div>
  );
}

function ExperiencePanel() {
  return (
    <ol className="career-timeline">
      {EXPERIENCE.map((job, index) => (
        <li className="career-item" key={job.company} style={{ "--n": index }}>
          <span className="career-period">{job.period}</span>
          <h3>{job.role}</h3>
          <p className="career-company">{job.company}</p>
          <ul>
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}

function CertificationsPanel() {
  return (
    <div className="tab-grid cert-grid">
      {CERTIFICATIONS.map((cert, index) => (
        <article className="cert-box" key={cert.title} style={{ "--n": index }}>
          <div className={`cert-badge badge-${cert.badge}`} aria-hidden="true">
            {BADGES[cert.badge]?.icon ?? (
              <span className="badge-text">{BADGES[cert.badge]?.text}</span>
            )}
          </div>
          <span className="cert-year">{cert.year}</span>
          <h3>{cert.title}</h3>
          <p>{cert.issuer}</p>
          {cert.link && (
            <a
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="credential-link"
            >
              Verify <TbExternalLink aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

function EducationPanel() {
  return (
    <ol className="career-timeline">
      {EDUCATION.map((item, index) => (
        <li className="career-item" key={item.title} style={{ "--n": index }}>
          <span className="career-period">{item.period}</span>
          <h3>{item.title}</h3>
          <p className="career-company">{item.school}</p>
          {item.note && <p className="career-note">{item.note}</p>}
          {item.images && (
            <div className="edu-images">
              {item.images.map((image, imageIndex) => (
                <img
                  src={image}
                  alt={`${item.title} certificate ${imageIndex + 1}`}
                  loading="lazy"
                  decoding="async"
                  key={image}
                />
              ))}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}

const PANELS = {
  expertise: ExpertisePanel,
  experience: ExperiencePanel,
  certifications: CertificationsPanel,
  education: EducationPanel,
};

export default function AboutSection() {
  const [active, setActive] = useState("expertise");
  const tabRefs = useRef({});

  // Arrow keys move between tabs (standard tab keyboard pattern)
  const onTabKeyDown = (event) => {
    const index = TABS.findIndex((tab) => tab.id === active);
    let next = null;

    if (event.key === "ArrowRight") next = (index + 1) % TABS.length;
    if (event.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = TABS.length - 1;

    if (next !== null) {
      event.preventDefault();
      setActive(TABS[next].id);
      tabRefs.current[TABS[next].id]?.focus();
    }
  };

  const ActivePanel = PANELS[active];

  return (
    <section id="about" className="about-section about-profile">
      <div className="about-profile-grid">
        {/* LEFT: bio, mission, top skills */}
        <aside className="about-side" data-reveal>
          <p className="section-label">ABOUT ME</p>

          <h2 className="about-title">People first, with AI at the core.</h2>

          <p className="about-description">{BIO}</p>

          <div className="mission">
            <p className="mission-label">My mission</p>
            <p className="mission-text">{MISSION}</p>
          </div>

          <h3 className="skills-heading">Top skills</h3>
          <ul className="skill-list">
            {TOP_SKILLS.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>

          <h3 className="skills-heading">How I work with people</h3>
          <ul className="skill-list skill-list-soft">
            {SOFT_SKILLS.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>

          <Link to="/about" className="btn btn-primary">
            My story
          </Link>
        </aside>

        {/* RIGHT: tabs */}
        <div className="about-tabs" data-reveal style={{ "--delay": "120ms" }}>
          <div
            className="tab-list"
            role="tablist"
            aria-label="About me details"
            onKeyDown={onTabKeyDown}
          >
            {TABS.map((tab) => (
              <button
                key={tab.id}
                ref={(element) => {
                  tabRefs.current[tab.id] = element;
                }}
                type="button"
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={active === tab.id}
                aria-controls={`panel-${tab.id}`}
                tabIndex={active === tab.id ? 0 : -1}
                className={`tab ${active === tab.id ? "tab-active" : ""}`}
                onClick={() => setActive(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div
            className="tab-panel"
            role="tabpanel"
            id={`panel-${active}`}
            aria-labelledby={`tab-${active}`}
            key={active}
          >
            <ActivePanel />
          </div>
        </div>
      </div>
    </section>
  );
}
