import { Link } from "react-router-dom";
import { TbSparkles, TbChartBar, TbPlugConnected, TbWorldWww } from "react-icons/tb";

// AI is the core; the other three are where it gets applied.
const PILLARS = [
  {
    icon: <TbSparkles />,
    title: "AI & Automation",
    tag: "The core",
    text: "Claude, Gemini and custom agents that take over repetitive work, connect tools and speed up delivery.",
  },
  {
    icon: <TbChartBar />,
    title: "Paid Media",
    text: "Google Ads campaigns and client account management, with measurement through GA4 and Tag Manager.",
  },
  {
    icon: <TbPlugConnected />,
    title: "CRM & Integrations",
    text: "Sales CRMs, forms and marketing tools connected, so leads and data move without manual copying.",
  },
  {
    icon: <TbWorldWww />,
    title: "Web & Cloud",
    text: "Websites, landing pages and web apps, built to last and hosted on AWS.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-left" data-reveal>
          <p className="section-label">ABOUT ME</p>

          <h2 className="about-title">
            AI at the core.
            <br />
            Marketing and code around it.
          </h2>

          <p className="about-description">
            I'm a paid media professional with a technical edge. I founded and
            ran a B2B wholesale business, hold a Master's in Business
            Management, and trained in software development and AWS cloud.
          </p>

          <p className="about-description">
            Today I bring those together. I work on paid media and client
            accounts, and I use AI to automate, integrate and build what
            campaigns and businesses need to grow.
          </p>

          <Link to="/about" className="btn btn-primary">
            My story
          </Link>
        </div>

        <div className="about-grid">
          {PILLARS.map((pillar, index) => (
            <div
              className={`about-card ${pillar.tag ? "about-card-core" : ""}`}
              key={pillar.title}
              data-reveal
              style={{ "--delay": `${index * 90}ms` }}
            >
              <div className="about-card-icon">{pillar.icon}</div>

              <h3>
                {pillar.title}
                {pillar.tag && <span className="pillar-tag">{pillar.tag}</span>}
              </h3>

              <p>{pillar.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
