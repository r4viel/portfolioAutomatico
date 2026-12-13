const GITHUB_USERNAME = 'r4viel'

export async function getLatestRepositories() {
  const response = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&direction=desc&per_page=100`,
    {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store',
    },
  )

  if (!response.ok) {
    if (response.status === 403 || response.status === 429) {
      throw new Error('O GitHub limitou temporariamente as consultas. Tente novamente em alguns minutos.')
    }
    throw new Error('Não foi possível carregar os projetos do GitHub.')
  }

  const repositories = await response.json()

  return repositories
    .filter((repo) => !repo.fork && !repo.archived && !repo.disabled)
    .sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, 3)
}
