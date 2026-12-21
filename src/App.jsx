
import './App.css'

function App() {
  return (
    <>
      <header className="header">
        <a href="#home" className="brand">
          <span className="brand-name">ÉLORA</span>
          <span className="brand-subtitle">ESTÚDIO CRIATIVO DIGITAL</span>
        </a>

        <nav className="navigation">
          <a href="#home">Início</a>
          <a href="#about">Sobre</a>
          <a href="#services">Serviços</a>
          <a href="#work">Portfólio</a>
          <a href="#contact" className="nav-contact">
            Vamos conversar <span></span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-topline">
            <span>ESTÚDIO DIGITAL INDEPENDENTE</span>
            <span>BRASIL · DISPONÍVEL PARA O MUNDO</span>
          </div>

          <div className="hero-content">
            <p className="eyebrow">DESIGN · TECNOLOGIA · CRIATIVIDADE</p>

            <h1>
              Criamos experiências
              <br />
              digitais com
              <br />
              <span>propósito.</span>
            </h1>

            <div className="hero-bottom">
              <p>
                Experiências digitais desenvolvidas com intenção,
                <br />
                design cuidadoso e tecnologia.
              </p>

              <a href="#work" className="circle-link">
                <span>EXPLORE NOSSO PORTFÓLIO</span>
                <span className="circle-arrow"></span>
              </a>
            </div>
          </div>

          <div className="hero-signature">
            <span>É</span>
            <span>DESIGN COM INTENÇÃO.</span>
            <span>2026</span>
          </div>
        </section>

        <section className="intro-section" id="about">
          <div className="section-label">
            <span>01 / SOBRE A ÉLORA</span>
            <span>NOSSA PERSPECTIVA</span>
          </div>

          <div className="intro-content">
            <p className="eyebrow">MAIS QUE UM SITE. UMA PRESENÇA DIGITAL.</p>

            <h2>
              Acreditamos que toda marca merece uma
              <span> presença digital tão única quanto sua visão.</span>
            </h2>

            <p className="intro-description">
              A ÉLORA é um estúdio criativo digital independente,
              dedicado à criação de experiências online significativas.
              Unimos design, estratégia e tecnologia para transformar
              ideias em experiências digitais.
            </p>
          </div>
        </section>

        <section className="services-section" id="services">
          <div className="section-label">
            <span>02 / O QUE FAZEMOS</span>
            <span>NOSSOS SERVIÇOS</span>
          </div>

          <div className="services-heading">
            <h2>
              Design com intenção.<br />
              Tecnologia com propósito.
            </h2>
            <p>
              Soluções digitais pensadas para conectar
              marcas às pessoas que realmente importam.
            </p>
          </div>

          <div className="services-list">
            <article className="service-item">
              <span>01</span>
              <h3>Web Design</h3>
              <p>Identidades visuais transformadas em experiências digitais.</p>
              <span className="service-arrow"></span>
            </article>

            <article className="service-item">
              <span>02</span>
              <h3>Desenvolvimento Web</h3>
              <p>Sites funcionais, responsivos e desenvolvidos com cuidado.</p>
              <span className="service-arrow"></span>
            </article>

            <article className="service-item">
              <span>03</span>
              <h3>E-commerce</h3>
              <p>Lojas virtuais criadas para proporcionar experiências únicas.</p>
              <span className="service-arrow"></span>
            </article>

            <article className="service-item">
              <span>04</span>
              <h3>Soluções Digitais</h3>
              <p>Aplicações, sistemas e soluções personalizadas.</p>
              <span className="service-arrow"></span>
            </article>
          </div>
        </section>

        <section className="work-section" id="work">
          <div className="section-label">
            <span>03 / PORTFÓLIO</span>
            <span>UMA COLEÇÃO DE IDEIAS</span>
          </div>

          <div className="work-heading">
            <h2>
              Ideias que se<br />
              tornam digitais.
            </h2>
            <p>
              Uma seleção de experiências digitais
              desenvolvidas com intenção.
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
                <p>A ARTE DE VESTIR</p>
              </div>

              <div className="work-caption">
                <div>
                  <h3>Maison Élise</h3>
                  <p>Moda · E-commerce</p>
                </div>
                <span>01 / PROJETO PUBLICADO</span>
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
                <p>ESPAÇOS COM PROPÓSITO</p>
              </div>

              <div className="work-caption">
                <div>
                  <h3>Atelier 27</h3>
                  <p>Arquitetura · Institucional</p>
                </div>
                <span>02 / PROJETO PUBLICADO</span>
              </div>
            </a>

            <a
              href="https://myclset.netlify.app"
              target="_blank"
              rel="noopener noreferrer"
              className="work-card work-card-link"
            >
              <div className="work-visual work-mycloset">
                <span>MYCLOSET</span>
                <p>SEU GUARDA-ROUPA DIGITAL</p>
              </div>

              <div className="work-caption">
                <div>
                  <h3>MyCloset</h3>
                  <p>Tecnologia · Aplicação Web</p>
                </div>
                <span>03 / PROJETO PUBLICADO</span>
              </div>
            </a>

            <a
              href="https://maira-resort.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="work-card work-card-link"
            >
              <div className="work-visual work-maira">
                <span>MAÍRA</span>
                <p>SEU TEMPO. SEU LUGAR.</p>
              </div>

              <div className="work-caption">
                <div>
                  <h3>MAÍRA Resort</h3>
                  <p>Hospitalidade · Luxury Resort</p>
                </div>
                <span>04 / PROJETO PUBLICADO</span>
              </div>
            </a>

            <a
              href="https://frontend-elora-719d.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="work-card work-card-link"
            >
              <div className="work-visual work-elan">
                <span>ÉLAN</span>
                <p>THE AESTHETIC CLINIC</p>
              </div>

              <div className="work-caption">
                <div>
                  <h3>ÉLAN</h3>
                  <p>Estética · Institucional</p>
                </div>
                <span>05 / PROJETO PUBLICADO</span>
              </div>
            </a>
          </div>

          <p className="portfolio-note">
            Projetos independentes desenvolvidos para o portfólio da ÉLORA.
          </p>
        </section>

        <section className="process-section">
          <div className="section-label">
            <span>04 / NOSSO PROCESSO</span>
            <span>DA IDEIA À REALIDADE</span>
          </div>

          <h2>
            Cada detalhe tem<br />
            um <span>propósito.</span>
          </h2>

          <div className="process-list">
            <div><span>01</span><p>Descoberta</p></div>
            <div><span>02</span><p>Estratégia</p></div>
            <div><span>03</span><p>Design</p></div>
            <div><span>04</span><p>Desenvolvimento</p></div>
            <div><span>05</span><p>Publicação</p></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">TEM UM PROJETO EM MENTE?</p>
          <h2>
            Vamos criar algo<br />
            <span>significativo.</span>
          </h2>
          <a href="mailto:lauracandidaprofissional@gmail.com" className="contact-link">
            INICIE UMA CONVERSA
          </a>
          <p className="contact-note">
            Tem uma ideia? Será um prazer conhecer seu projeto.
          </p>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="footer-brand">ÉLORA</a>
        <p>Estúdio Criativo Digital</p>
        <span>DESIGN COM INTENÇÃO. © 2026</span>
        <a href="#home">VOLTAR AO TOPO</a>
      </footer>
    </>
  )
}

export default App
