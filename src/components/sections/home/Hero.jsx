import profile from "../../../assets/profile.png";
import cv from "../../../assets/Ifeoma_Osegbo_CV.pdf";

import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

import TypedHeadline from "../../ui/TypedHeadline";

// The headline types each of these after "I use AI to".
// Edit, add or remove lines here; keep each one short.
const HEADLINE_PHRASES = [
  "automate the repetitive work.",
  "integrate tools and workflows.",
  "build agents that get things done.",
  "connect CRMs to the rest of the business.",
  "make paid media smarter.",
  "build and scale in the cloud.",
];

const HEADLINE_SCREEN_READER_TEXT =
  "I use AI to automate repetitive work, integrate tools and workflows, build agents, connect CRMs to the rest of the business, make paid media smarter, and build and scale in the cloud.";

const ROLES = ["AI & Automation", "Paid Media", "Cloud"];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        {/* LEFT: HERO TEXT */}
        <div className="hero-text">
          <p className="hero-greeting">Hello, I'm</p>

          <h1 className="hero-name">
            Ifeoma
            <br />
            Osegbo
          </h1>

          <ul className="hero-roles" aria-label="What I work on">
            {ROLES.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>

          <TypedHeadline
            lead="I use AI to"
            phrases={HEADLINE_PHRASES}
            srText={HEADLINE_SCREEN_READER_TEXT}
          />

          <p className="hero-description">
            I bring together marketing, communication and technology. Whether
            it is a paid media campaign, a CRM or a custom app, I look for
            where AI can help a business automate, integrate and scale.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">
              View My Projects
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

          <div className="hero-socials">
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
        <div className="hero-image-wrapper">
          <div className="hero-image-frame">
            <div className="hero-circle"></div>

            <div className="hero-image-card">
              <img src={profile} alt="Ifeoma Osegbo" width="1006" height="1310" fetchpriority="high" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
