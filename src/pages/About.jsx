import { useNavigate } from "react-router-dom";

export default function About() {
  const navigate = useNavigate();

  const goToProjects = () => {
    navigate("/?section=projects");
  };

  return (
    <div className="about-page">
      {/* ABOUT INTRO */}
      <section className="about-hero">
        <div className="about-container" data-reveal>
          <p className="section-label">ABOUT ME</p>

          <h1>
            Business-minded. <br />
            Technically fluent.
          </h1>

          <p className="about-intro">
            I started in business, moved into technology, and now work where
            the two meet: paid media and AI. This is how I got here, and what
            that means for the people I work with.
          </p>
        </div>
      </section>

      {/* MY JOURNEY */}
      <section className="about-story">
        <div className="about-container" data-reveal>
          <h2>My Journey</h2>

          <p>
            I studied Theatre Arts at university, drawn to expression,
            creativity, and presentation. But while studying, I discovered a
            growing interest in management. I explored event management, theatre
            management, and business, and realised I wanted to do more than
            create. I wanted to build, manage, solve problems, and help things
            grow.
          </p>

          <p>
            That realisation led me to entrepreneurship. What started as a way
            to earn extra income became a B2B business connecting students,
            entrepreneurs, and businesses with suppliers and wholesale
            opportunities. Over time, I built a community of retailers and
            supported them with products, suppliers, and business opportunities.
          </p>

          <p>
            After university, I formally founded the business and grew it to
            eight figures over five years while expanding into new cities and
            building a wider customer base. The experience also strengthened my
            passion for helping small businesses grow. Eventually, I realised I
            needed to learn more about strategy, scaling, and sustainable
            growth. I wanted to understand not just how to run a business, but
            how to take one to the next level.
          </p>
        </div>
      </section>

      {/* BUSINESS TO TECHNOLOGY */}
      <section className="about-transition">
        <div className="about-container" data-reveal>
          <h2>From Business to Technology</h2>

          <p>
            This led me to pursue a Master's in Business Management, where I
            developed a deeper understanding of strategy, growth, operations,
            and using technology to scale businesses.
          </p>

          <p>
            I soon realised that understanding business growth also meant
            understanding the technology driving it. This led me into cloud
            computing, software development, and artificial intelligence. I
            earned the AWS Certified Cloud Practitioner and completed a full
            web and software development programme.
          </p>

          <p>
            I learned by building: cloud infrastructure on AWS, web
            applications and full-stack projects, each one aimed at a practical
            problem.
          </p>

          <p>
            Then AI changed how I work. With tools like Claude and Gemini I
            build faster, automate the repetitive parts of a job and connect
            systems that used to need manual work. AI is now the thread that
            runs through everything I do.
          </p>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <div className="about-container" data-reveal>
          <h2>What I Bring</h2>

          <div className="values-grid">
            <article className="value-card" data-reveal>
              <h3>Curiosity</h3>
              <p>
                I enjoy learning, asking questions, and continuously expanding
                my knowledge.
              </p>
            </article>

            <article className="value-card" data-reveal>
              <h3>Solution-focused</h3>
              <p>
                When I encounter a problem, my first instinct is to ask, "How do
                we solve this?"
              </p>
            </article>

            <article className="value-card" data-reveal>
              <h3>Integrity</h3>
              <p>
                I was raised to believe that there is value and integrity in
                your name. Trust and keeping your word matter to me.
              </p>
            </article>

            <article className="value-card" data-reveal>
              <h3>Reliability</h3>
              <p>
                I take responsibility for what I commit to and value being
                someone others can depend on.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* FUTURE */}
      <section className="about-future">
        <div className="about-container" data-reveal>
          <h2>What I Do Now</h2>

          <p>
            I work in paid media and client account management. I use Google
            Ads day to day and I am growing my measurement skills in GA4 and
            Tag Manager. My communication
            background helps me turn client goals into clear plans and clear
            reporting.
          </p>

          <p>
            Around that, I use AI to automate reporting and admin, connect
            CRMs and marketing tools, and build the landing pages and web apps
            a campaign needs, hosted in the cloud. I take on freelance work in
            these areas and I'm open to roles where marketing and technology
            meet.
          </p>

          {/* PROJECT LINK */}
          <div className="about-project-link">
            <p>Want to see the work?</p>

            <button
              type="button"
              onClick={goToProjects}
              className="view-projects-btn"
            >
              See my work →
            </button>
          </div>

          {/* BACK BUTTON */}
          <div className="about-back">
            <button
              type="button"
              className="back-button"
              onClick={() => navigate(-1)}
            >
              ← Back
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
