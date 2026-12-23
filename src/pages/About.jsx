import { Link } from "react-router-dom";
import {
  TbChartBar,
  TbBulb,
  TbTargetArrow,
  TbShieldCheck,
  TbClockCheck,
  TbHierarchy3,
  TbHeartHandshake,
  TbWorld,
  TbCoffee,
} from "react-icons/tb";

import CTA from "../components/sections/home/CTA";

const DRIVES = [
  {
    icon: <TbHeartHandshake />,
    title: "Helping people",
    text: "Supporting people is what fulfils me most. Changing lives one person at a time: one drop of help, one drop of support, one drop of happiness at a time.",
  },
  {
    icon: <TbWorld />,
    title: "People and the planet",
    text: "I care about humanity and the world we are shaping, and about technology, AI included, being used to make both better.",
  },
  {
    icon: <TbCoffee />,
    title: "Giving, and filling my cup",
    text: "I give a lot, and I have learned to fill my own cup too, so I can keep showing up fully for others.",
  },
];

const MOTTO = [
  "Happiest with friends and family.",
  "Always up for a hike, especially for a good cause.",
  "A good book or a good film never hurts.",
  "Quick to laugh, and finding joy in the little things.",
  "Grounded by my faith and the people I love.",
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
              People first. <span>Purpose always.</span>
            </h1>
            <p className="ab-lead">
              What fulfils me most is helping people: solving a problem that
              makes someone&apos;s work easier, supporting a client to grow, or
              simply being there for someone. Knowing I have made a difference,
              even for one person, is what keeps me going.
            </p>
            <Link to="/?section=projects" className="btn btn-primary">
              See my work
            </Link>
          </div>
        </div>
      </section>

      <section className="ab-drives">
        <div className="container-custom">
          <div className="ab-head" data-reveal>
            <p className="section-label">WHAT DRIVES ME</p>
            <h2>Impact, one person at a time</h2>
          </div>
          <div className="ab-bring-grid">
            {DRIVES.map((d, i) => (
              <article key={d.title} data-reveal style={{ "--delay": `${i * 90}ms` }}>
                <span className="ab-icon" aria-hidden="true">{d.icon}</span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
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

      <section className="ab-motto">
        <div className="container-custom ab-motto-grid">
          <div className="ab-head" data-reveal>
            <p className="section-label">OFF THE CLOCK</p>
            <h2>The human side</h2>
          </div>
          <ul className="ab-motto-list" data-reveal>
            {MOTTO.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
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
