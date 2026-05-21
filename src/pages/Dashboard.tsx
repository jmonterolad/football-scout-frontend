import { useEffect, useState } from 'react'
import { getSummary, getTopPlayers } from '../api/client'
import { StatCard, TopPlayerCard } from '../components'

const POSITIONS = ['attacker', 'midfielder', 'defender', 'goalkeeper']
const POS_LABELS = { attacker: 'Attackers', midfielder: 'Midfielders', defender: 'Defenders', goalkeeper: 'Goalkeepers' }
const POS_ICONS  = { attacker: '⚡', midfielder: '🎯', defender: '🛡️', goalkeeper: '🧤' }

export default function Dashboard() {
  const [summary, setSummary]     = useState(null)
  const [topByPos, setTopByPos]   = useState({})
  const [loading, setLoading]     = useState(true)
  const [activePos, setActivePos] = useState('attacker')

  useEffect(() => {
    Promise.all([
      getSummary(),
      ...POSITIONS.map(p => getTopPlayers({ position: p, limit: 5 }))
    ]).then(([sum, ...tops]) => {
      setSummary(sum)
      const map = {}
      POSITIONS.forEach((p, i) => { map[p] = tops[i] })
      setTopByPos(map)
    }).finally(() => setLoading(false))
  }, [])

  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'60vh' }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>⚽</div>
        <div style={{ color:'#5a7a9a', fontFamily:'DM Mono', fontSize:'0.875rem' }}>Loading analytics...</div>
      </div>
    </div>
  )

  const topPlayers = summary?.top_by_position || {}

  return (
    <div className="page-content" style={{ padding: '32px 40px', maxWidth: 1100 }}>

      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700, letterSpacing: '0.03em' }}>
          Scout Dashboard
        </h1>
        <p style={{ color: '#5a7a9a', marginTop: 4, fontSize: '0.875rem' }}>
          Season 2024/25 · Historical player analytics
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid-3" style={{ display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap: 16, marginBottom: 32 }}>
        <StatCard label="Total Players" value={summary?.total_players?.toLocaleString()} icon="👥" />
        <StatCard label="Scored Players" value={summary?.total_scored?.toLocaleString()} icon="📊" color="#3b9eff" />
        <StatCard label="Leagues" value={summary?.total_leagues?.toString() || '5'} sub={summary?.league_names || 'Premier League · Bundesliga · LaLiga · Serie A · Ligue 1'} icon="🏆" color="#ff6b35" />
      </div>

      {/* Best by position */}
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: 16, color: '#e2eaf5' }}>
          Best Player by Position
        </h2>
        <div className="grid-4" style={{ display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap: 12 }}>
          {POSITIONS.map(pos => {
            const p = topPlayers[pos]
            if (!p) return null
            return (
              <div key={pos} className="card" style={{ padding: 20, textAlign:'center' }}>
                <div style={{ fontSize: '0.7rem', color:'#5a7a9a', textTransform:'uppercase',
                  letterSpacing:'0.1em', marginBottom: 12 }}>{POS_ICONS[pos]} {POS_LABELS[pos]}</div>
                {p.photo_url && (
                  <img src={p.photo_url} alt={p.name}
                    style={{ width: 56, height: 56, borderRadius:'50%', objectFit:'cover',
                      border:'2px solid #00e5a040', margin:'0 auto 10px', display:'block' }}
                    onError={e => (e.target as HTMLImageElement).style.display='none'} />
                )}
                <div style={{ fontFamily:'Rajdhani', fontWeight:700, fontSize:'1rem' }}>{p.name}</div>
                <div style={{ fontSize:'0.7rem', color:'#5a7a9a', marginBottom: 8 }}>{p.team}</div>
                <span className="score-badge">{p.overall_score?.toFixed(1)}</span>
              </div>
            )
          })}
        </div>
      </div>

      {/* Top 5 by position */}
      <div>
        <div style={{ display:'flex', alignItems:'center', gap: 8, marginBottom: 16, flexWrap:'wrap' }}>
          <h2 style={{ fontSize:'1.3rem', fontWeight:600 }}>Top 5 Rankings</h2>
          <div style={{ display:'flex', gap: 6, marginLeft: 16, flexWrap:'wrap' }}>
            {POSITIONS.map(pos => (
              <button key={pos} onClick={() => setActivePos(pos)}
                style={{
                  padding:'4px 12px', borderRadius: 6, border:'1px solid',
                  fontSize:'0.75rem', fontWeight: 600, cursor:'pointer',
                  fontFamily:'Rajdhani', letterSpacing:'0.05em',
                  borderColor: activePos === pos ? '#00e5a0' : '#1a2e4a',
                  background: activePos === pos ? '#00e5a015' : 'transparent',
                  color: activePos === pos ? '#00e5a0' : '#5a7a9a',
                }}>
                {POS_LABELS[pos].slice(0, 3).toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display:'flex', flexDirection:'column', gap: 8 }}>
          {(topByPos[activePos] || []).map((player, i) => (
            <TopPlayerCard key={player.id} player={player} rank={i + 1} />
          ))}
        </div>
      </div>
    </div>
  )
}