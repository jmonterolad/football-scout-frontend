import { useEffect, useState } from 'react'
import { getLeagues, getLeagueOverview } from '../api/client'
import { ScoreRing } from '../components'
import { useNavigate } from 'react-router-dom'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, Cell
} from 'recharts'

const POSITIONS = ['attacker', 'midfielder', 'defender', 'goalkeeper']
const POS_LABELS: Record<string, string> = {
  attacker: 'Attackers', midfielder: 'Midfielders',
  defender: 'Defenders', goalkeeper: 'Goalkeepers',
}
const POS_COLORS: Record<string, string> = {
  attacker: '#ff6b35', midfielder: '#3b9eff',
  defender: '#a855f7', goalkeeper: '#eab308',
}
const POS_ICONS: Record<string, string> = {
  attacker: '⚡', midfielder: '🎯', defender: '🛡️', goalkeeper: '🧤',
}

const LEAGUES = [
  { id: 39,  name: 'Premier League', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 140, name: 'La Liga',        flag: '🇪🇸' },
  { id: 78,  name: 'Bundesliga',     flag: '🇩🇪' },
  { id: 135, name: 'Serie A',        flag: '🇮🇹' },
  { id: 61,  name: 'Ligue 1',        flag: '🇫🇷' },
]

// Custom tooltip for bar chart
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: '#0d1829', border: '1px solid #1a2e4a',
      borderRadius: 8, padding: '8px 12px',
      fontFamily: 'DM Mono', fontSize: 12,
    }}>
      <div style={{ color: '#e2eaf5', marginBottom: 4 }}>{label}</div>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ color: p.fill || '#00e5a0' }}>
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  )
}

export default function LeagueOverview() {
  const navigate = useNavigate()
  const [selectedLeague, setSelectedLeague] = useState(LEAGUES[0])
  const [overview, setOverview]   = useState<any>(null)
  const [loading, setLoading]     = useState(false)
  const [activePos, setActivePos] = useState('attacker')

  useEffect(() => {
    setLoading(true)
    setOverview(null)
    getLeagueOverview(selectedLeague.id)
      .then(setOverview)
      .finally(() => setLoading(false))
  }, [selectedLeague])

  const posStats = overview?.position_stats?.[activePos]

  // Radar data — avg scores per position
  const radarData = overview ? POSITIONS
    .filter(p => overview.position_stats?.[p])
    .map(p => {
      const s = overview.position_stats[p]
      return {
        position: POS_LABELS[p].slice(0, 3),
        avg: s.avg_score,
        max: s.max_score,
      }
    }) : []

  // Bar chart — avg scores by category for active position
  const categoryData = posStats ? [
    { name: 'Overall',     value: posStats.avg_score,       color: '#00e5a0' },
    { name: 'Attack',      value: posStats.avg_attack,      color: '#ff6b35' },
    { name: 'Defense',     value: posStats.avg_defense,     color: '#a855f7' },
    { name: 'Passing',     value: posStats.avg_passing,     color: '#3b9eff' },
    { name: 'Physical',    value: posStats.avg_physical,    color: '#eab308' },
    { name: 'Consistency', value: posStats.avg_consistency, color: '#00e5a0' },
  ].filter(d => d.value !== null) : []

  return (
    <div className="page-content" style={{ padding: '32px 40px', maxWidth: 1100 }}>

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700 }}>League Overview</h1>
        <p style={{ color: '#5a7a9a', fontSize: '0.875rem', marginTop: 4 }}>
          Performance distribution and analytics by position
        </p>
      </div>

      {/* League selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 28, flexWrap: 'wrap' }}>
        {LEAGUES.map(l => (
          <button key={l.id} onClick={() => setSelectedLeague(l)}
            style={{
              padding: '8px 16px', borderRadius: 8,
              border: `1px solid ${selectedLeague.id === l.id ? '#00e5a0' : '#1a2e4a'}`,
              background: selectedLeague.id === l.id ? '#00e5a015' : 'transparent',
              color: selectedLeague.id === l.id ? '#00e5a0' : '#5a7a9a',
              fontFamily: 'Rajdhani', fontWeight: 600, fontSize: '0.9rem',
              cursor: 'pointer', transition: 'all 0.15s',
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
            <span>{l.flag}</span> {l.name}
          </button>
        ))}
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: 80, color: '#5a7a9a', fontFamily: 'DM Mono' }}>
          Loading {selectedLeague.name} data...
        </div>
      )}

      {!loading && overview && (
        <>
          {/* Summary cards by position */}
          <div className="grid-4" style={{
            display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 12, marginBottom: 24,
          }}>
            {POSITIONS.map(pos => {
              const s = overview.position_stats?.[pos]
              if (!s) return null
              const color = POS_COLORS[pos]
              return (
                <div key={pos}
                  className="card"
                  onClick={() => setActivePos(pos)}
                  style={{
                    padding: 16, cursor: 'pointer',
                    borderColor: activePos === pos ? color + '80' : '#1a2e4a',
                    background: activePos === pos ? color + '08' : '#0d1829',
                    transition: 'all 0.15s',
                  }}>
                  <div style={{ fontSize: '0.7rem', color: '#5a7a9a', textTransform: 'uppercase',
                    letterSpacing: '0.1em', marginBottom: 8 }}>
                    {POS_ICONS[pos]} {POS_LABELS[pos]}
                  </div>
                  <div style={{ fontFamily: 'DM Mono', fontSize: '1.6rem', color, marginBottom: 4 }}>
                    {s.avg_score}
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#5a7a9a' }}>
                    avg score · {s.count} players
                  </div>
                  <div style={{ fontSize: '0.7rem', color: '#2a4060', marginTop: 4 }}>
                    {s.min_score} – {s.max_score}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Position tabs */}
          <div style={{ display: 'flex', gap: 6, marginBottom: 20, flexWrap: 'wrap' }}>
            {POSITIONS.map(pos => (
              <button key={pos} onClick={() => setActivePos(pos)}
                style={{
                  padding: '5px 14px', borderRadius: 6, border: '1px solid',
                  fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer',
                  fontFamily: 'Rajdhani', letterSpacing: '0.05em',
                  borderColor: activePos === pos ? POS_COLORS[pos] : '#1a2e4a',
                  background: activePos === pos ? POS_COLORS[pos] + '15' : 'transparent',
                  color: activePos === pos ? POS_COLORS[pos] : '#5a7a9a',
                }}>
                {POS_LABELS[pos].slice(0, 3).toUpperCase()}
              </button>
            ))}
          </div>

          {posStats && (
            <div className="grid-2" style={{
              display: 'grid', gridTemplateColumns: '1fr 1fr',
              gap: 20, marginBottom: 20,
            }}>

              {/* Distribution chart */}
              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>
                  Score Distribution — {POS_LABELS[activePos]}
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#5a7a9a', marginBottom: 16 }}>
                  Number of players per score range
                </p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={posStats.distribution} barSize={28}>
                    <XAxis dataKey="range"
                      tick={{ fontFamily: 'DM Mono', fontSize: 10, fill: '#5a7a9a' }}
                      axisLine={false} tickLine={false} />
                    <YAxis
                      tick={{ fontFamily: 'DM Mono', fontSize: 10, fill: '#5a7a9a' }}
                      axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="count" name="Players" radius={[4, 4, 0, 0]}>
                      {posStats.distribution.map((_: any, i: number) => (
                        <Cell key={i} fill={POS_COLORS[activePos]} fillOpacity={0.5 + i * 0.08} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Avg scores by category */}
              <div className="card" style={{ padding: 24 }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>
                  Average Scores by Category
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#5a7a9a', marginBottom: 16 }}>
                  League average for {POS_LABELS[activePos].toLowerCase()}
                </p>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={categoryData} barSize={28} layout="vertical">
                    <XAxis type="number" domain={[0, 100]}
                      tick={{ fontFamily: 'DM Mono', fontSize: 10, fill: '#5a7a9a' }}
                      axisLine={false} tickLine={false} />
                    <YAxis type="category" dataKey="name" width={70}
                      tick={{ fontFamily: 'Inter', fontSize: 11, fill: '#5a7a9a' }}
                      axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" name="Avg Score" radius={[0, 4, 4, 0]}>
                      {categoryData.map((d: any, i: number) => (
                        <Cell key={i} fill={d.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Radar — all positions avg comparison */}
          <div className="grid-2" style={{
            display: 'grid', gridTemplateColumns: '1fr 1fr',
            gap: 20, marginBottom: 20,
          }}>
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 4 }}>
                Avg Score by Position
              </h3>
              <p style={{ fontSize: '0.75rem', color: '#5a7a9a', marginBottom: 16 }}>
                {selectedLeague.name} — Season {overview.season}
              </p>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#1a2e4a" />
                  <PolarAngleAxis dataKey="position"
                    tick={{ fontFamily: 'Inter', fontSize: 11, fill: '#5a7a9a' }} />
                  <Radar name="Avg" dataKey="avg" stroke="#00e5a0" fill="#00e5a0"
                    fillOpacity={0.15} strokeWidth={2} dot={{ fill: '#00e5a0', r: 3 }} />
                  <Radar name="Best" dataKey="max" stroke="#3b9eff" fill="#3b9eff"
                    fillOpacity={0.08} strokeWidth={1} strokeDasharray="4 2" />
                  <Tooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
              <div style={{ display: 'flex', gap: 16, justifyContent: 'center', marginTop: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 10, height: 2, background: '#00e5a0', borderRadius: 1 }} />
                  <span style={{ fontSize: '0.7rem', color: '#5a7a9a' }}>League avg</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <div style={{ width: 10, height: 2, background: '#3b9eff', borderRadius: 1, borderTop: '2px dashed #3b9eff' }} />
                  <span style={{ fontSize: '0.7rem', color: '#5a7a9a' }}>Best player</span>
                </div>
              </div>
            </div>

            {/* Top players per position */}
            <div className="card" style={{ padding: 24 }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: 16 }}>
                Best Player by Position
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {POSITIONS.map(pos => {
                  const top = overview.position_stats?.[pos]?.top_player
                  if (!top) return null
                  const color = POS_COLORS[pos]
                  return (
                    <div key={pos}
                      onClick={() => navigate(`/players/${top.id}`)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 12,
                        padding: '10px 12px', borderRadius: 8,
                        background: '#060d1a', cursor: 'pointer',
                        border: '1px solid transparent',
                        transition: 'border-color 0.15s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.borderColor = color + '40')}
                      onMouseLeave={e => (e.currentTarget.style.borderColor = 'transparent')}
                    >
                      <div style={{ width: 4, borderRadius: 2, alignSelf: 'stretch', background: color, flexShrink: 0 }} />
                      {top.photo_url
                        ? <img src={top.photo_url} alt={top.name}
                            style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover',
                              border: `2px solid ${color}40`, flexShrink: 0 }}
                            onError={(e: any) => e.target.style.display = 'none'} />
                        : <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#1a2e4a',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>👤</div>
                      }
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '0.9rem',
                          whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {top.name}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: '#5a7a9a' }}>
                          {POS_ICONS[pos]} {POS_LABELS[pos]}
                        </div>
                      </div>
                      <span style={{
                        fontFamily: 'DM Mono', fontSize: '0.9rem',
                        color, fontWeight: 600,
                      }}>
                        {top.overall_score?.toFixed(1)}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}