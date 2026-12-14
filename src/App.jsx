
import './App.css'

function App() {
  return (
    <>
      <header className="header">
        <a href="#home" className="brand">
          <span className="brand-name">ÉLORA</span>
          <span className="brand-subtitle">DIGITAL CREATIVE STUDIO</span>
        </a>

        <nav className="navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#work">Selected Work</a>
          <a href="#contact" className="nav-contact">
            Let's talk <span>↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-topline">
            <span>INDEPENDENT DIGITAL STUDIO</span>
            <span>BASED IN BRAZIL · AVAILABLE WORLDWIDE</span>
          </div>

          <div className="hero-content">
            <p className="eyebrow">DESIGN · TECHNOLOGY · CREATIVITY</p>

            <h1>
              We create digital
              <br />
              experiences with
              <br />
              <span>intention.</span>
            </h1>

            <div className="hero-bottom">
              <p>
                Digital experiences crafted with purpose,
                <br />
                thoughtful design and technology.
              </p>

              <a href="#work" className="circle-link">
                <span>EXPLORE OUR WORK</span>
                <span className="circle-arrow">↘</span>
              </a>
            </div>
          </div>

          <div className="hero-signature">
            <span>É</span>
            <span>DESIGN WITH INTENTION.</span>
            <span>2026</span>
          </div>
        </section>

        <section className="intro-section" id="about">
          <div className="section-label">
            <span>01 / ABOUT ÉLORA</span>
            <span>OUR PERSPECTIVE</span>
          </div>

          <div className="intro-content">
            <p className="eyebrow">MORE THAN A WEBSITE. A DIGITAL PRESENCE.</p>

            <h2>
              We believe every brand deserves a
              <span> digital presence as unique as its vision.</span>
            </h2>

            <p className="intro-description">
              ÉLORA is an independent digital creative studio
              focused on creating meaningful online experiences.
              We bring together design, strategy and technology
              to transform ideas into digital realities.
            </p>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-label">
            <span>02 / WHAT WE DO</span>
            <span>OUR SERVICES</span>
          </div>

          <div className="services-heading">
            <h2>
              Thoughtful design.<br />
              Purposeful technology.
            </h2>
            <p>
              Digital solutions designed to connect
              brands with the people who matter.
            </p>
          </div>

          <div className="services-list">
            <article className="service-item">
              <span>01</span>
              <h3>Web Design</h3>
              <p>Visual identities translated into digital experiences.</p>
              <span className="service-arrow">↗</span>
            </article>

            <article className="service-item">
              <span>02</span>
              <h3>Web Development</h3>
              <p>Functional, responsive and carefully developed websites.</p>
              <span className="service-arrow">↗</span>
            </article>

            <article className="service-item">
              <span>03</span>
              <h3>E-commerce</h3>
              <p>Digital storefronts built to create meaningful experiences.</p>
              <span className="service-arrow">↗</span>
            </article>

            <article className="service-item">
              <span>04</span>
              <h3>Digital Solutions</h3>
              <p>Custom applications and solutions for unique needs.</p>
              <span className="service-arrow">↗</span>
            </article>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-label">
            <span>03 / SELECTED WORK</span>
            <span>A COLLECTION OF IDEAS</span>
          </div>

          <div className="work-heading">
            <h2>
              Ideas made<br />
              digital.
            </h2>
            <p>
              A selection of digital experiences
              created with intention.
            </p>
          </div>

          <div className="work-grid">
            <a
              href="https://maison-elise-nine.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="work-card work-card-link"
            >
              <div className="work-visual work-fashion">
                <span>MAISON ÉLISE</span>
                <p>THE ART OF DRESSING</p>
              </div>

              <div className="work-caption">
                <div>
                  <h3>Maison Élise</h3>
                  <p>Fashion · E-commerce</p>
                </div>
                <span>01 / LIVE PROJECT ↗</span>
              </div>
            </a>

            <a
              href="https://atelier-27-alpha.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="work-card work-card-link"
            >
              <div className="work-visual work-architecture">
                <span>ATELIER 27</span>
                <p>SPACE WITH PURPOSE</p>
              </div>

              <div className="work-caption">
                <div>
                  <h3>Atelier 27</h3>
                  <p>Architecture · Institutional</p>
                </div>
                <span>02 / LIVE PROJECT ↗</span>
              </div>
            </a>
          </div>

          <p className="portfolio-note">
            Independent projects developed for the ÉLORA portfolio.
          </p>
        </section>

        <section className="process-section">
          <div className="section-label">
            <span>04 / OUR PROCESS</span>
            <span>FROM IDEA TO REALITY</span>
          </div>

          <h2>
            Every detail has<br />
            a <span>purpose.</span>
          </h2>

          <div className="process-list">
            <div><span>01</span><p>Discovery</p></div>
            <div><span>02</span><p>Strategy</p></div>
            <div><span>03</span><p>Design</p></div>
            <div><span>04</span><p>Development</p></div>
            <div><span>05</span><p>Launch</p></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
          <h2>
            Let's create something<br />
            <span>meaningful.</span>
          </h2>
          <a href="mailto:hello@elora.studio" className="contact-link">
            START A CONVERSATION ↗
          </a>
          <p className="contact-note">
            Have an idea? We would love to hear about it.
          </p>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="footer-brand">ÉLORA</a>
        <p>Digital Creative Studio</p>
        <span>DESIGN WITH INTENTION. © 2026</span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </>
  )
}

export default App
