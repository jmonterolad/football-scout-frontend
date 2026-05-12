import { useEffect, useState, useCallback } from 'react'
import { getPlayers } from '../api/client'
import { PlayerCard } from '../components'
import { Search } from 'lucide-react'

const POSITIONS = ['', 'attacker', 'midfielder', 'defender', 'goalkeeper']

export default function Players() {
  const [data, setData]       = useState({ data: [], total: 0, pages: 1 })
  const [loading, setLoading] = useState(true)
  const [page, setPage]       = useState(1)
  const [filters, setFilters] = useState({
    position: '', search: '', min_score: '', nationality: ''
  })

  const fetchPlayers = useCallback(() => {
    setLoading(true)
    const params: any = { page, per_page: 20 }
    if (filters.position)    params.position    = filters.position
    if (filters.search)      params.search      = filters.search
    if (filters.min_score)   params.min_score   = filters.min_score
    if (filters.nationality) params.nationality = filters.nationality

    getPlayers(params)
      .then(setData)
      .finally(() => setLoading(false))
  }, [page, filters])

  useEffect(() => { fetchPlayers() }, [fetchPlayers])

  const setFilter = (key: string, val: string) => {
    setFilters(f => ({ ...f, [key]: val }))
    setPage(1)
  }

  return (
    <div className="page-content" style={{ padding: '32px 40px', maxWidth: 1100 }}>

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700 }}>Players</h1>
        <p style={{ color: '#5a7a9a', fontSize: '0.875rem', marginTop: 4 }}>
          {data.total} players found
        </p>
      </div>

      {/* Filters */}
      <div className="grid-4" style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr 1fr', gap: 12, marginBottom: 24 }}>
        <div style={{ position:'relative' }}>
          <Search size={14} style={{ position:'absolute', left:10, top:'50%', transform:'translateY(-50%)', color:'#5a7a9a' }} />
          <input placeholder="Search player..."
            style={{ paddingLeft: 32 }}
            value={filters.search}
            onChange={e => setFilter('search', e.target.value)} />
        </div>

        <select value={filters.position} onChange={e => setFilter('position', e.target.value)}>
          <option value="">All Positions</option>
          {POSITIONS.filter(Boolean).map(p => (
            <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
          ))}
        </select>

        <input placeholder="Nationality..." value={filters.nationality}
          onChange={e => setFilter('nationality', e.target.value)} />

        <input placeholder="Min score (0-100)" type="number" min="0" max="100"
          value={filters.min_score}
          onChange={e => setFilter('min_score', e.target.value)} />
      </div>

      {/* Grid */}
      {loading ? (
        <div style={{ textAlign:'center', padding: 80, color:'#5a7a9a', fontFamily:'DM Mono' }}>
          Loading players...
        </div>
      ) : (
        <>
          <div className="grid-2" style={{ display:'grid', gridTemplateColumns:'repeat(2, 1fr)', gap: 12, marginBottom: 24 }}>
            {data.data.map((player: any) => (
              <PlayerCard key={player.id} player={player} />
            ))}
          </div>

          {/* Pagination */}
          {data.pages > 1 && (
            <div style={{ display:'flex', justifyContent:'center', gap: 8, marginTop: 8 }}>
              <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
                style={{ padding:'6px 16px', borderRadius:6, border:'1px solid #1a2e4a',
                  background:'transparent', color: page===1 ? '#1a2e4a' : '#e2eaf5',
                  cursor: page===1 ? 'default' : 'pointer', fontFamily:'Inter', fontSize:'0.875rem' }}>
                ← Prev
              </button>
              <span style={{ padding:'6px 16px', fontFamily:'DM Mono', fontSize:'0.875rem', color:'#5a7a9a' }}>
                {page} / {data.pages}
              </span>
              <button onClick={() => setPage(p => Math.min(data.pages, p+1))} disabled={page === data.pages}
                style={{ padding:'6px 16px', borderRadius:6, border:'1px solid #1a2e4a',
                  background:'transparent', color: page===data.pages ? '#1a2e4a' : '#e2eaf5',
                  cursor: page===data.pages ? 'default' : 'pointer', fontFamily:'Inter', fontSize:'0.875rem' }}>
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}