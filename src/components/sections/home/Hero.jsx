import profile from "../../../assets/profile.webp";

import TypedHeadline from "../../ui/TypedHeadline";
import {
  HEADLINE_LEAD,
  HEADLINE_PHRASES,
  HEADLINE_SCREEN_READER_TEXT,
  ROLES,
  PROOF_POINTS,
} from "../../../data/profile";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        {/* LEFT: HERO TEXT */}
        <div className="hero-text">
          <p className="hero-greeting hero-in" style={{ "--i": 0 }}>
            Hello, I'm
          </p>

          <h1 className="hero-name hero-in hero-in-visible" style={{ "--i": 1 }}>
            Ifeoma
            <br />
            Osegbo
          </h1>

          <ul
            className="hero-roles hero-in"
            style={{ "--i": 2 }}
            aria-label="What I do"
          >
            {ROLES.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>

          <div className="hero-in hero-in-visible" style={{ "--i": 3 }}>
            <TypedHeadline
              lead={HEADLINE_LEAD}
              phrases={HEADLINE_PHRASES}
              srText={HEADLINE_SCREEN_READER_TEXT}
            />
          </div>

          <div className="hero-buttons hero-in" style={{ "--i": 4 }}>
            <a href="#contact" className="btn btn-primary">
              Let's connect
            </a>

            <a href="#projects" className="btn btn-outline">
              See my work
            </a>
          </div>
        </div>

        {/* RIGHT: PROFILE IMAGE */}
        <div className="hero-image-wrapper hero-in" style={{ "--i": 2 }}>
          <div className="hero-image-frame">
            <div className="hero-circle"></div>

            <div className="hero-image-card">
              <img
                src={profile}
                alt="Ifeoma Osegbo"
                width="629"
                height="820"
                fetchpriority="high"
              />
            </div>
          </div>
        </div>
      </div>

      {/* PROOF POINTS */}
      <ul className="proof-points" aria-label="Highlights">
        {PROOF_POINTS.map((point, index) => (
          <li
            className="proof-point hero-in"
            style={{ "--i": 5 + index }}
            key={point.label}
          >
            <span className="proof-value">{point.value}</span>
            <span className="proof-label">{point.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
