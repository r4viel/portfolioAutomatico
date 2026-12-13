import { useLatestRepositories } from '../hooks/useLatestRepositories'
import { Github, ExternalLink, RefreshCw, Star, GitFork, Clock3 } from 'lucide-react'

function relativeDate(value) {
  if (!value) return 'Data indisponível'
  return new Intl.DateTimeFormat('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value))
}

function ProjectCard({ repo, index }) {
  return (
    <article className="project-card" style={{ animationDelay: `${index * 100}ms` }}>
      <div className="project-card-top">
        <span className="project-index">0{index + 1}</span>
        <span className="project-language">
          <i className="language-dot" />{repo.language || 'Código'}
        </span>
      </div>
      <h3>{repo.name.replaceAll('-', ' ')}</h3>
      <p className="project-description">{repo.description || 'Este repositório ainda não possui uma descrição.'}</p>
      <div className="project-meta">
        <span><Star size={15} /> {repo.stargazers_count}</span>
        <span><GitFork size={15} /> {repo.forks_count}</span>
        <span><Clock3 size={15} /> {relativeDate(repo.pushed_at)}</span>
      </div>
      <a className="project-link" href={repo.html_url} target="_blank" rel="noreferrer">
        Ver repositório <ExternalLink size={16} />
      </a>
    </article>
  )
}

export default function ProjectsSection() {
  const { repositories, loading, refreshing, error, lastChecked, refresh } = useLatestRepositories()

  return (
    <section id="projetos" className="section projects-section">
      <div className="section-heading">
        <p className="eyebrow">EM CONSTANTE EVOLUÇÃO</p>
        <h2 className="section-title">Projetos <span>recentes</span></h2>
        <p className="section-subtitle">
          Os três repositórios próprios que receberam atividade mais recentemente no meu GitHub.
          A lista é ordenada automaticamente pela data do último push.
        </p>
      </div>

      <div className="projects-toolbar">
        <span className="live-label"><i /> ATUALIZADO PELO GITHUB</span>
        <button className="refresh-button" onClick={refresh} disabled={refreshing || loading}>
          <RefreshCw size={15} className={refreshing ? 'spin' : ''} />
          {refreshing ? 'Atualizando...' : 'Atualizar agora'}
        </button>
      </div>

      {loading && <div className="projects-state">Buscando os projetos mais recentes...</div>}
      {error && (
        <div className="projects-state error-state">
          <p>{error}</p>
          <button className="text-button" onClick={refresh}>Tentar novamente</button>
        </div>
      )}
      {!loading && !error && repositories.length === 0 && (
        <div className="projects-state">Nenhum repositório público encontrado.</div>
      )}
      {!loading && repositories.length > 0 && (
        <div className="projects-grid">
          {repositories.map((repo, index) => <ProjectCard key={repo.id} repo={repo} index={index} />)}
        </div>
      )}
      <div className="github-more">
        {lastChecked && <span>Consulta realizada às {lastChecked.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>}
        <a href="https://github.com/r4viel" target="_blank" rel="noreferrer"><Github size={17} /> Ver perfil completo</a>
      </div>
    </section>
  )
}
