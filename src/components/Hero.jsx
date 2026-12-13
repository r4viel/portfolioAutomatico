export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="hero-content">
        <div>
        <p className="eyebrow">DESENVOLVIMENTO • TECNOLOGIA • CRIATIVIDADE</p>
        <h1>Raviel <span>Dev</span></h1>
        <p className="hero-subtitle">
          Transformo ideias em soluções digitais eficientes, unindo desenvolvimento,
          criatividade e atenção às necessidades de cada projeto.
        </p>
        
        <a className="primary-button" href="#projetos">Explorar projetos <span aria-hidden="true">↘</span></a>
        </div>
        <img className="hero-logo" src="/imgs/logo-cor.png" alt="Símbolo RavielDev" />
      </div>
      <a className="scroll-indicator" href="#introducao" aria-label="Rolar para introdução">↓</a>
    </section>
  )
}
