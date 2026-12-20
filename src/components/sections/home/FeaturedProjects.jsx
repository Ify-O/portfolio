import { FaGithub, FaBookOpen } from "react-icons/fa";
import { TbPlayerPlay } from "react-icons/tb";

import { PROJECTS } from "../../../data/profile";
import { KiakiaDemo, TrinillianDemo, ScrollShot } from "./ProjectDemos";

function ProjectCover({ project }) {
  if (project.cover === "kiakia") return <KiakiaDemo />;
  if (project.cover === "trinillian") return <TrinillianDemo />;
  if (project.cover === "scroll") {
    return <ScrollShot src={project.image} title={project.title} />;
  }

  if (project.image) {
    return (
      <div className="project-image">
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div className="project-image project-cover">
      <img
        className="cover-logo"
        src={project.logo}
        alt={`${project.title} logo`}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function ExternalLink({ href, icon, children }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {icon}
      <span>{children}</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export default function FeaturedProjects() {
  return (
    <section id="projects" className="featured-projects">
      <div className="container-custom">
        <div className="projects-heading" data-reveal>
          <p className="section-label">SELECTED WORK</p>

          <h2>What I have built, and what changed</h2>

          <p className="section-description">
            Each project in three parts: the problem, what I did, and the
            result.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project, index) => (
            <article
              className={`project-card ${project.featured ? "project-featured" : ""}`}
              key={project.title}
              data-reveal
              style={{ "--delay": `${(index % 3) * 120}ms` }}
            >
              <ProjectCover project={project} />

              <div className="project-content">
                <span className="project-stage">{project.category}</span>

                <h3>{project.title}</h3>

                <dl className="project-story">
                  <div>
                    <dt>Problem</dt>
                    <dd>{project.problem}</dd>
                  </div>
                  <div>
                    <dt>What I did</dt>
                    <dd>{project.action}</dd>
                  </div>
                  <div className="story-result">
                    <dt>Result</dt>
                    <dd>{project.result}</dd>
                  </div>
                </dl>

                <ul className="project-tags" aria-label="Built with">
                  {project.tags.map((tag) => (
                    <li className="project-tag" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="project-links">
                  {project.live && (
                    <a
                      className="try-it"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <TbPlayerPlay aria-hidden="true" />
                      <span>Try it</span>
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}

                  {project.code && (
                    <ExternalLink href={project.code} icon={<FaGithub />}>
                      Code
                    </ExternalLink>
                  )}

                  {project.docs && (
                    <ExternalLink href={project.docs} icon={<FaBookOpen />}>
                      Docs
                    </ExternalLink>
                  )}

                  {!project.live && !project.code && !project.docs && (
                    <span className="project-private">
                      Private repository
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
