import { Link } from "react-router-dom";
import {
  TbChartBar,
  TbBulb,
  TbTargetArrow,
  TbShieldCheck,
  TbClockCheck,
  TbHierarchy3,
} from "react-icons/tb";

import profile from "../assets/profile.png";
import CTA from "../components/sections/home/CTA";
import { PROOF_POINTS } from "../data/profile";

const NOW = [
  {
    title: "Account strategy",
    text: "Own the growth plan for high-value Google Ads clients across the UK and Ireland, and pitch the opportunities that move revenue.",
  },
  {
    title: "Data analysis",
    text: "Analyse account and campaign data to find what is working, explain why, and report strategically to clients.",
  },
  {
    title: "AI and automation",
    text: "Use AI agents and automation to take repetitive work off a team and connect CRMs, marketing tools and data.",
  },
  {
    title: "Web and cloud",
    text: "Build the landing pages and web apps a campaign needs, and deploy them securely in the cloud.",
  },
];

const PATH = [
  {
    when: "2011 to 2016",
    title: "Communication",
    text: "Mass Communication and Theatre Arts: presenting, storytelling and reading an audience.",
  },
  {
    when: "2017 to 2022",
    title: "Founder",
    text: "Founded and scaled a B2B wholesale business to eight-figure (₦) annual revenue, selling across Africa, Europe, the UK and the US.",
  },
  {
    when: "2022 to 2026",
    title: "Strategy and technology",
    text: "Master's in Business Management (Magna Cum Laude), AWS Certified Cloud Practitioner and a 600+ hour software development programme.",
  },
  {
    when: "Today",
    title: "Paid media, data and AI",
    text: "High-Value Account Manager for Google Ads, building AI agents and automations alongside.",
  },
];

const STRENGTHS = [
  {
    icon: <TbHierarchy3 />,
    title: "Breadth with depth",
    text: "I understand the whole chain, from customer and commercial goals to campaigns, data, systems and code, so I see where a fix really belongs.",
  },
  {
    icon: <TbChartBar />,
    title: "Data-led",
    text: "Decisions start from the numbers, and I turn them into a clear story a client or team can act on.",
  },
  {
    icon: <TbTargetArrow />,
    title: "Solution-focused",
    text: "My first question is always how we solve it, then I take it from idea to something that works.",
  },
  {
    icon: <TbBulb />,
    title: "Curiosity",
    text: "I keep learning, and new tools like AI become part of how I work rather than a side interest.",
  },
  {
    icon: <TbShieldCheck />,
    title: "Integrity",
    text: "Trust and keeping my word matter, and that includes handling people's data with care.",
  },
  {
    icon: <TbClockCheck />,
    title: "Reliability",
    text: "I own what I commit to and deliver it, so people can depend on me.",
  },
];

export default function About() {
  return (
    <div className="about-v2">
      <section className="ab-hero">
        <div className="container-custom ab-hero-grid">
          <div className="ab-hero-text" data-reveal>
            <p className="section-label">ABOUT ME</p>
            <h1>
              Commercial instinct. <span>Technical depth.</span>
            </h1>
            <p className="ab-lead">
              I&apos;m an AI and paid media professional with 8+ years in
              commercial roles. I founded and scaled a business, studied
              strategy, then learned to build. Today I bring all of that to one
              job: turning business problems into results that show up in the
              data.
            </p>
            <Link to="/?section=projects" className="btn btn-primary">
              See my work
            </Link>
          </div>

          <div className="ab-photo" data-reveal>
            <img src={profile} alt="Ifeoma Osegbo" loading="eager" />
          </div>
        </div>

        <ul className="container-custom ab-stats" aria-label="Highlights">
          {PROOF_POINTS.map((p) => (
            <li key={p.value}>
              <b>{p.value}</b>
              <span>{p.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="ab-now">
        <div className="container-custom">
          <div className="ab-head" data-reveal>
            <p className="section-label">WHAT I DO NOW</p>
            <h2>High-Value Account Manager, Google Ads</h2>
            <p>TP · clients across the UK and Ireland, since October 2026</p>
          </div>
          <div className="ab-now-grid">
            {NOW.map((n, i) => (
              <article key={n.title} data-reveal style={{ "--delay": `${i * 90}ms` }}>
                <h3>{n.title}</h3>
                <p>{n.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ab-path">
        <div className="container-custom">
          <div className="ab-head" data-reveal>
            <p className="section-label">HOW I GOT HERE</p>
            <h2>Business first, then technology</h2>
          </div>
          <ol className="ab-path-list">
            {PATH.map((p, i) => (
              <li key={p.title} data-reveal style={{ "--delay": `${i * 110}ms` }}>
                <span className="ab-when">{p.when}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="ab-bring">
        <div className="container-custom">
          <div className="ab-head" data-reveal>
            <p className="section-label">WHAT I BRING</p>
            <h2>Broad understanding, applied with care</h2>
          </div>
          <div className="ab-bring-grid">
            {STRENGTHS.map((s, i) => (
              <article key={s.title} data-reveal style={{ "--delay": `${(i % 3) * 90}ms` }}>
                <span className="ab-icon" aria-hidden="true">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
