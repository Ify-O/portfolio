import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

const LINKS = [
  {
    label: "Email me",
    href: "mailto:osegboifeoma3@gmail.com",
    icon: <MdOutlineEmail />,
  },
  {
    label: "LinkedIn (opens in a new tab)",
    href: "https://www.linkedin.com/in/ifeoma-osegbo/",
    icon: <FaLinkedinIn />,
    external: true,
  },
  {
    label: "GitHub (opens in a new tab)",
    href: "https://github.com/Ify-O",
    icon: <FaGithub />,
    external: true,
  },
];

export default function CTA() {
  return (
    <section id="contact" className="cta">
      <div className="container-custom">
        <div className="cta-content cta-simple" data-reveal>
          <p className="section-label">LET'S WORK TOGETHER</p>

          <h2>Have a campaign, a workflow or a site in mind?</h2>

          <p className="cta-description">
            I take on freelance work in paid media, AI automation and web, and
            I'm open to roles where marketing and technology meet.
          </p>

          <ul className="contact-icons">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-label={link.label}
                  title={link.label.replace(" (opens in a new tab)", "")}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
