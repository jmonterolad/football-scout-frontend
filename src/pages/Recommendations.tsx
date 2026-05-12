import { useEffect, useState } from 'react'
import { getRecommendations } from '../api/client'
import { PlayerCard } from '../components'

export default function Recommendations() {
  const [players, setPlayers] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    position: '', max_age: '', min_score: '50', nationality: '', limit: 20
  })

  const fetchData = () => {
    setLoading(true)
    const params: any = { min_score: filters.min_score || 50, limit: filters.limit }
    if (filters.position)    params.position    = filters.position
    if (filters.max_age)     params.max_age     = filters.max_age
    if (filters.nationality) params.nationality = filters.nationality
    getRecommendations(params).then(setPlayers).finally(() => setLoading(false))
  }

  useEffect(() => { fetchData() }, [])

  const set = (k: string, v: any) => setFilters(f => ({ ...f, [k]: v }))

  return (
    <div className="page-content" style={{ padding: '32px 40px', maxWidth: 1100 }}>

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700 }}>Recommendations</h1>
        <p style={{ color: '#5a7a9a', fontSize: '0.875rem', marginTop: 4 }}>
          Best transfer targets based on performance analytics
        </p>
      </div>

      {/* Filters card */}
      <div className="card" style={{ padding: 20, marginBottom: 28 }}>
        <div className="grid-5" style={{ display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap: 12, marginBottom: 14 }}>
          <select value={filters.position} onChange={e => set('position', e.target.value)}>
            <option value="">All Positions</option>
            <option value="attacker">Attacker</option>
            <option value="midfielder">Midfielder</option>
            <option value="defender">Defender</option>
            <option value="goalkeeper">Goalkeeper</option>
          </select>
          <input placeholder="Max age" type="number" min="16" max="45"
            value={filters.max_age} onChange={e => set('max_age', e.target.value)} />
          <input placeholder="Min score (0-100)" type="number" min="0" max="100"
            value={filters.min_score} onChange={e => set('min_score', e.target.value)} />
          <input placeholder="Nationality..." value={filters.nationality}
            onChange={e => set('nationality', e.target.value)} />
          <select value={filters.limit} onChange={e => set('limit', Number(e.target.value))}>
            <option value="10">Top 10</option>
            <option value="20">Top 20</option>
            <option value="50">Top 50</option>
          </select>
        </div>
        <button className="btn-accent" onClick={fetchData}>
          🔍 Find Players
        </button>
      </div>

      {/* Results */}
      {loading ? (
        <div style={{ textAlign:'center', padding: 80, color:'#5a7a9a', fontFamily:'DM Mono' }}>
          Searching...
        </div>
      ) : players.length === 0 ? (
        <div style={{ textAlign:'center', padding: 80 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>🔎</div>
          <div style={{ color:'#5a7a9a' }}>No players found. Try adjusting filters.</div>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 12, fontSize:'0.85rem', color:'#5a7a9a' }}>
            {players.length} players found
          </div>
          <div className="grid-2" style={{ display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap: 12 }}>
            {players.map((p: any) => <PlayerCard key={p.id} player={p} />)}
          </div>
        </>
      )}
    </div>
  )
}