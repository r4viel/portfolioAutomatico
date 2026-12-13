import ParticlePhoto from './ParticlePhoto'
import { Github, Instagram, Code2, GraduationCap, UserRound } from 'lucide-react'

export function Introduction() {
  return (
    <section id="introducao" className="section">
      <div className="section-heading">
        <p className="eyebrow">PRAZER, SOU O RAVIEL</p>
        <h2 className="section-title">Bem-vindo ao meu <span>portfólio</span></h2>
      </div>
      <div className="intro-card">
        <div className="intro-copy">
          <p>Sou um desenvolvedor apaixonado por criar soluções eficientes e transformar ideias em projetos reais.</p>
          <p>Aqui você encontra meus trabalhos, experiências e um pouco da minha jornada no mundo da tecnologia. Os projetos são carregados diretamente do GitHub para manter esta página sempre atualizada.</p>
          <a className="inline-link" href="https://github.com/r4viel" target="_blank" rel="noreferrer"><Github size={17} /> Acompanhe no GitHub</a>
        </div>
        <ParticlePhoto />
      </div>
    </section>
  )
}

export function About() {
  return (
    <section id="sobre" className="section">
      <div className="section-heading">
        <p className="eyebrow">UM POUCO DA MINHA HISTÓRIA</p>
        <h2 className="section-title">Sobre <span>mim</span></h2>
      </div>
      <div className="info-grid">
        <article className="info-card">
          <UserRound className="info-icon" />
          <span className="card-kicker">QUEM SOU</span>
          <p>Me chamo João Felipe, mais conhecido como Raviel. Sou do Rio Grande do Norte, estudante do ensino médio integrado ao curso técnico em Informática e entusiasta da tecnologia.</p>
        </article>
        <article className="info-card">
          <GraduationCap className="info-icon" />
          <span className="card-kicker">FORMAÇÃO</span>
          <p>Estudo Informática para Internet, área que envolve desenvolvimento de sites e sistemas, programação, banco de dados, interfaces e soluções digitais.</p>
        </article>
        <article className="info-card">
          <Code2 className="info-icon" />
          <span className="card-kicker">TECNOLOGIAS</span>
          <p>Tenho contato com Python, JavaScript, C++, HTML, CSS, React, Node.js, Next.js, Tailwind CSS, bancos de dados, Git, GitHub e Linux.</p>
        </article>
      </div>
    </section>
  )
}

export function Social() {
  return (
    <section id="redes" className="section social-section">
      <div className="section-heading">
        <p className="eyebrow">VAMOS NOS CONECTAR</p>
        <h2 className="section-title">Redes <span>sociais</span></h2>
        <p className="section-subtitle">Acompanhe meus projetos e meu processo de desenvolvimento.</p>
      </div>
      <div className="social-grid">
        <a className="social-card" href="https://www.instagram.com/ravielbrasileiro_/" target="_blank" rel="noreferrer">
          <Instagram size={25} /><div><strong>Instagram</strong><span>@ravielbrasileiro_</span></div><span className="social-arrow">↗</span>
        </a>
        <a className="social-card" href="https://github.com/r4viel" target="_blank" rel="noreferrer">
          <Github size={25} /><div><strong>GitHub</strong><span>github.com/r4viel</span></div><span className="social-arrow">↗</span>
        </a>
      </div>
    </section>
  )
}
