import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Close the menu with the Escape key
  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const goToSection = (sectionId) => {
    closeMenu();

    if (location.pathname === "/") {
      const section = document.getElementById(sectionId);

      if (section) {
        section.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }

      return;
    }

    // From another page: go home, and Home scrolls to the section.
    navigate(`/?section=${sectionId}`);
  };

  return (
    <header className="header">
      <div className="header-container">
        <NavLink to="/" className="logo" onClick={closeMenu}>
          IO
        </NavLink>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
          aria-controls="site-menu"
        >
          <span className="menu-text">MENU</span>

          <span className="menu-icon">
            {isMenuOpen ? "✕" : "☰"}
          </span>
        </button>
      </div>

      {isMenuOpen && (
        <nav id="site-menu" className="navigation-menu" aria-label="Main">
          <ul className="nav-menu">
            <li>
              <NavLink to="/" onClick={closeMenu}>
                Home
              </NavLink>
            </li>

            <li>
              <button
                type="button"
                onClick={() => goToSection("about")}
              >
                About Me
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => goToSection("projects")}
              >
                Projects
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => goToSection("certifications")}
              >
                Certifications
              </button>
            </li>

            <li>
              <button
                type="button"
                onClick={() => goToSection("contact")}
              >
                Let's Connect
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}