import profile from "../../../assets/profile.png";
import cv from "../../../assets/Ifeoma_Osegbo_CV.pdf";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

import TypedHeadline from "../../ui/TypedHeadline";

// The headline types each of these after "I use AI to".
// Edit, add or remove lines here; keep each one short.
const HEADLINE_PHRASES = [
  "run smarter paid media.",
  "automate the repetitive work.",
  "build agents that get things done.",
  "connect CRMs and marketing tools.",
  "track what every campaign does.",
  "build landing pages and websites.",
  "ship and scale in the cloud.",
];

const HEADLINE_SCREEN_READER_TEXT =
  "I use AI to run smarter paid media, automate repetitive work, build agents, connect CRMs and marketing tools, track what every campaign does, build landing pages and websites, and ship and scale in the cloud.";

const ROLES = ["AI & Automation", "Paid Media", "Web & Cloud"];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        {/* LEFT: HERO TEXT */}
        <div className="hero-text">
          <p className="hero-greeting hero-in" style={{ "--i": 0 }}>
            Hello, I'm
          </p>

          <h1 className="hero-name hero-in" style={{ "--i": 1 }}>
            Ifeoma
            <br />
            Osegbo
          </h1>

          <ul
            className="hero-roles hero-in"
            style={{ "--i": 2 }}
            aria-label="What I work on"
          >
            {ROLES.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>

          <div className="hero-in" style={{ "--i": 3 }}>
            <TypedHeadline
              lead="I use AI to"
              phrases={HEADLINE_PHRASES}
              srText={HEADLINE_SCREEN_READER_TEXT}
            />
          </div>

          <p className="hero-description hero-in" style={{ "--i": 4 }}>
            I work in paid media and build with AI. I use tools like Claude
            and Gemini to automate the busywork, connect CRMs and tracking, and
            build the landing pages and apps that campaigns run on.
          </p>

          <div className="hero-buttons hero-in" style={{ "--i": 5 }}>
            <a href="#projects" className="btn btn-primary">
              See my work
            </a>

            <a
              href={cv}
              className="btn btn-outline"
              target="_blank"
              rel="noreferrer"
            >
              Download CV
            </a>
          </div>

          <div className="hero-socials hero-in" style={{ "--i": 6 }}>
            <a
              href="https://github.com/Ify-O"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/ifeoma-osegbo/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a href="mailto:osegboifeoma3@gmail.com" aria-label="Email">
              <MdOutlineEmail />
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
                width="1006"
                height="1310"
                fetchpriority="high"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
