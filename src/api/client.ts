import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  timeout: 60000,
})

// ── Players ───────────────────────────────────────────────────────────────────

export const getPlayers = (params = {}) =>
  api.get('/api/players', { params }).then(r => r.data)

export const getPlayer = (id) =>
  api.get(`/api/players/${id}`).then(r => r.data)

export const getPlayerRadar = (id) =>
  api.get(`/api/players/${id}/radar`).then(r => r.data)

export const comparePlayers = (ids = []) =>
  api.get('/api/players/compare/players', { params: { ids: ids.join(',') } }).then(r => r.data)

// ── Scouting ──────────────────────────────────────────────────────────────────

export const getSummary = () =>
  api.get('/api/scouting/summary').then(r => r.data)

export const getTopPlayers = (params = {}) =>
  api.get('/api/scouting/top', { params }).then(r => r.data)

export const getRecommendations = (params = {}) =>
  api.get('/api/scouting/recommendations', { params }).then(r => r.data)

// ── Leagues ───────────────────────────────────────────────────────────────────

export const getLeagues = () =>
  api.get('/api/leagues').then(r => r.data)

export const getLeagueOverview = (leagueId: number) =>
  api.get(`/api/leagues/${leagueId}/overview`).then(r => r.data)

export default api