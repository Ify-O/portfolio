import { Link } from "react-router-dom";
import {
  TbChartBar,
  TbBulb,
  TbTargetArrow,
  TbShieldCheck,
  TbClockCheck,
  TbHierarchy3,
} from "react-icons/tb";

import CTA from "../components/sections/home/CTA";
import { PROOF_POINTS } from "../data/profile";

const NOW = [
  {
    title: "Consultative partnership",
    text: "Build long-term relationships with high-value clients across the UK and Ireland, and consult with them to understand their goals for each quarter.",
  },
  {
    title: "Strategy and revenue growth",
    text: "Turn those goals into a plan: find the optimisation and growth opportunities in each account and pitch the strategic solutions that drive revenue.",
  },
  {
    title: "Data analysis",
    text: "Analyse account data to see what is working and why, and use it to report strategically and shape the next move.",
  },
  {
    title: "AI in the daily work",
    text: "Use AI to work faster across research, analysis and reporting, and to create creative assets for clients.",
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
    title: "Skill building",
    text: "A Master's in Business Management (Magna Cum Laude), then technology: AWS cloud certification, a 600+ hour software programme and AI training, including agentic engineering.",
  },
  {
    when: "Today",
    title: "Strategy, data and AI",
    text: "Leading client growth with strategy and data analysis, and building AI into how the work gets done.",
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
              I work where business, technology and AI intersect. Over 8+ years I
              have founded and scaled a business, studied strategy and learned
              to build, so I can take a problem from the commercial question to
              the data, the system and the result.
            </p>
            <Link to="/?section=projects" className="btn btn-primary">
              See my work
            </Link>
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

      <section className="ab-life">
        <div className="container-custom ab-life-grid">
          <div className="ab-head" data-reveal>
            <p className="section-label">BEYOND THE WORK</p>
            <h2>More to give</h2>
          </div>
          <div className="ab-life-text" data-reveal>
            <p>
              In 2022 I left Nigeria with a feeling I couldn&apos;t ignore: I
              had more to give, to myself, to the people around me and to the
              world. I moved to learn and to see more of the world, and
              that&apos;s what I&apos;m doing: building a community, learning
              new things and growing into the next version of myself.
            </p>
            <p>
              At my core, I care about people. When I&apos;m not working,
              you&apos;ll usually find me with friends and family, or out
              helping where I can, through volunteering, a charity hike or
              anything for a good cause. I&apos;m always up for one.
            </p>
            <p className="ab-life-quote">
              I love to laugh and find joy in the little things. My faith,
              balance and time with the people I love are what keep me
              grounded.
            </p>
          </div>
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
