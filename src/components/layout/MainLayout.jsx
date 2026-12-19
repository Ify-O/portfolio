import { useLocation } from "react-router-dom";

import Header from "../common/Header";
import Footer from "../common/Footer";
import useScrollReveal from "./useScrollReveal";

export default function MainLayout({ children }) {
  const { pathname } = useLocation();

  useScrollReveal(pathname);

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  );
}
