import { useCallback, useEffect, useState } from 'react'
import { getLatestRepositories } from '../services/github'

const CACHE_KEY = 'ravieldev-latest-repositories'
const CACHE_DURATION = 5 * 60 * 1000

export function useLatestRepositories() {
  const [repositories, setRepositories] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')
  const [lastChecked, setLastChecked] = useState(null)

  const loadRepositories = useCallback(async ({ force = false } = {}) => {
    setError('')

    if (!force) {
      try {
        const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null')
        if (cached && Date.now() - cached.savedAt < CACHE_DURATION) {
          setRepositories(cached.repositories)
          setLastChecked(new Date(cached.savedAt))
          setLoading(false)
          return
        }
      } catch {
        localStorage.removeItem(CACHE_KEY)
      }
    }

    if (repositories.length) setRefreshing(true)
    else setLoading(true)

    try {
      const data = await getLatestRepositories()
      setRepositories(data)
      const checkedAt = new Date()
      setLastChecked(checkedAt)
      localStorage.setItem(CACHE_KEY, JSON.stringify({
        repositories: data,
        savedAt: checkedAt.getTime(),
      }))
    } catch (err) {
      setError(err.message || 'Ocorreu um erro ao consultar o GitHub.')
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [repositories.length])

  useEffect(() => {
    loadRepositories()
  }, []) // Consulta ao abrir o portfólio; o cache evita chamadas repetidas.

  return { repositories, loading, refreshing, error, lastChecked, refresh: () => loadRepositories({ force: true }) }
}
