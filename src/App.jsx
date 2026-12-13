import AgentBuild from './components/AgentBuild'
import Header from './components/Header'
import Hero from './components/Hero'
import ProjectsSection from './components/ProjectsSection'
import { Introduction, About, Social } from './components/About'

export default function App() {
  return (
    <>
      <AgentBuild />
      <Header />
      <main>
        <Hero />
        <Introduction />
        <ProjectsSection />
        <About />
        <Social />
        <section id="contato" className="section contact-section">
          <div className="contact-panel">
            <p className="eyebrow">TEM UMA IDEIA?</p>
            <h2>Vamos construir algo <span>juntos.</span></h2>
            <p>Entre em contato para conversar sobre projetos, oportunidades ou tecnologia.</p>
            <div className="contact-actions">
              <a className="primary-button" href="https://wa.me/5584994632332?text=Ol%C3%A1%2C%20gostaria%20de%20conversar%20sobre%20um%20projeto." target="_blank" rel="noreferrer">Falar no WhatsApp ↗</a>
              <a className="secondary-button" href="mailto:jfelipesiqueira79@gmail.com?subject=Contato%20via%20portf%C3%B3lio">Enviar e-mail</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="logo" href="#inicio">RavielDev</a>
        <span>© {new Date().getFullYear()} Raviel. Todos os direitos reservados.</span>
        <a href="https://github.com/r4viel" target="_blank" rel="noreferrer">Feito com código e dedicação ↗</a>
      </footer>
    </>
  )
}
