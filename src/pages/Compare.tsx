import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPlayers, comparePlayers } from '../api/client'
import { ScoreBar, ScoreRing, PosBadge } from '../components'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts'
import { Search, X, Plus } from 'lucide-react'

const STAT_COLORS = ['#00e5a0', '#3b9eff', '#ff6b35']

// ── Player Search Box ─────────────────────────────────────────────────────────
function PlayerSearchBox({ index, selected, onSelect, onRemove, disabled }: any) {
  const [query, setQuery]       = useState('')
  const [results, setResults]   = useState<any[]>([])
  const [searching, setSearching] = useState(false)

  const search = async (q: string) => {
    setQuery(q)
    if (q.length < 2) { setResults([]); return }
    setSearching(true)
    try {
      const data = await getPlayers({ search: q, per_page: 6 })
      setResults(data.data || [])
    } finally {
      setSearching(false)
    }
  }

  if (selected) {
    const color = STAT_COLORS[index]
    return (
      <div className="card" style={{
        padding: 16, display: 'flex', alignItems: 'center', gap: 12,
        borderColor: color + '60',
      }}>
        <div style={{
          width: 6, borderRadius: 3, alignSelf: 'stretch',
          background: color, flexShrink: 0
        }} />
        {selected.photo_url
          ? <img src={selected.photo_url} alt={selected.name}
              style={{ width: 48, height: 48, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${color}40` }}
              onError={(e: any) => e.target.style.display = 'none'} />
          : <div style={{ width: 48, height: 48, borderRadius: '50%', background: '#1a2e4a',
              display: 'flex', alignItems: 'center', justifyContent: 'center' }}>👤</div>
        }
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '1rem',
            whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {selected.name}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#5a7a9a' }}>
            {selected.team?.name} · <PosBadge position={selected.position} />
          </div>
        </div>
        <button onClick={onRemove} style={{
          background: 'transparent', border: 'none', cursor: 'pointer',
          color: '#5a7a9a', padding: 4, borderRadius: 4,
        }}>
          <X size={16} />
        </button>
      </div>
    )
  }

  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'relative' }}>
        <Search size={14} style={{
          position: 'absolute', left: 10, top: '50%',
          transform: 'translateY(-50%)', color: '#5a7a9a'
        }} />
        <input
          placeholder={disabled ? 'Max 3 players' : `Search player ${index + 1}...`}
          disabled={disabled}
          value={query}
          onChange={e => search(e.target.value)}
          style={{ paddingLeft: 32, opacity: disabled ? 0.4 : 1 }}
        />
      </div>

      {results.length > 0 && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: '#0d1829', border: '1px solid #1a2e4a',
          borderRadius: 8, zIndex: 50, overflow: 'hidden',
          boxShadow: '0 8px 24px rgba(0,0,0,0.4)', marginTop: 4,
        }}>
          {searching && (
            <div style={{ padding: '8px 12px', fontSize: '0.75rem', color: '#5a7a9a' }}>
              Searching...
            </div>
          )}
          {results.map(p => (
            <div key={p.id}
              onClick={() => { onSelect(p); setQuery(''); setResults([]) }}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '10px 12px', cursor: 'pointer',
                borderBottom: '1px solid #1a2e4a',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#111f35')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              {p.photo_url
                ? <img src={p.photo_url} alt={p.name}
                    style={{ width: 32, height: 32, borderRadius: '50%', objectFit: 'cover' }}
                    onError={(e: any) => e.target.style.display = 'none'} />
                : <div style={{ width: 32, height: 32, borderRadius: '50%', background: '#1a2e4a',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>👤</div>
              }
              <div>
                <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '0.9rem' }}>{p.name}</div>
                <div style={{ fontSize: '0.7rem', color: '#5a7a9a' }}>{p.team?.name} · {p.nationality}</div>
              </div>
              <div style={{ marginLeft: 'auto' }}>
                <PosBadge position={p.position} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Stat Row ──────────────────────────────────────────────────────────────────
function StatRow({ label, values }: { label: string; values: (number | string | null)[] }) {
  const numericValues = values.map(v => typeof v === 'number' ? v : null)
  const max = Math.max(...numericValues.filter(v => v !== null) as number[])

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `140px repeat(${values.length}, 1fr)`,
      gap: 8, alignItems: 'center', padding: '8px 0',
      borderBottom: '1px solid #0d1829',
    }}>
      <span style={{ fontSize: '0.75rem', color: '#5a7a9a', fontWeight: 500 }}>{label}</span>
      {values.map((val, i) => {
        const numeric = typeof val === 'number' ? val : null
        const isBest = numeric !== null && numeric === max && max > 0
        const color = STAT_COLORS[i]
        return (
          <div key={i} style={{
            fontFamily: 'DM Mono', fontSize: '0.875rem',
            color: isBest ? color : '#e2eaf5',
            fontWeight: isBest ? 600 : 400,
            textAlign: 'center',
            background: isBest ? color + '15' : 'transparent',
            padding: '2px 6px', borderRadius: 4,
          }}>
            {val ?? '—'}
          </div>
        )
      })}
    </div>
  )
}

// ── Main Compare Page ─────────────────────────────────────────────────────────
export default function Compare() {
  const navigate = useNavigate()
  const [selected, setSelected]     = useState<any[]>([null, null, null])
  const [compared, setCompared]     = useState<any[]>([])
  const [loading, setLoading]       = useState(false)
  const [hasCompared, setHasCompared] = useState(false)

  const addPlayer = (index: number, player: any) => {
    setSelected(prev => {
      const next = [...prev]
      next[index] = player
      return next
    })
  }

  const removePlayer = (index: number) => {
    setSelected(prev => {
      const next = [...prev]
      next[index] = null
      return next
    })
    setCompared([])
    setHasCompared(false)
  }

  const activeCount = selected.filter(Boolean).length

  const handleCompare = async () => {
    const ids = selected.filter(Boolean).map((p: any) => p.id)
    if (ids.length < 2) return
    setLoading(true)
    try {
      const data = await comparePlayers(ids)
      setCompared(data)
      setHasCompared(true)
    } finally {
      setLoading(false)
    }
  }

  // Build radar data combining all players
  const radarData = compared.length > 0 ? (() => {
    const first = compared[0]
    if (!first?.scouting_score) return []
    const keys = Object.keys(first.scouting_score)
      .filter(k => ['overall_score','attack_score','defense_score','passing_score','physical_score','consistency_score'].includes(k))
    const labels: Record<string, string> = {
      overall_score: 'Overall', attack_score: 'Attack',
      defense_score: 'Defense', passing_score: 'Passing',
      physical_score: 'Physical', consistency_score: 'Consistency',
    }
    return keys.map(k => {
      const entry: any = { metric: labels[k] }
      compared.forEach((p, i) => {
        entry[`p${i}`] = p.scouting_score?.[k] ?? 0
      })
      return entry
    })
  })() : []

  return (
    <div className="page-content" style={{ padding: '32px 40px', maxWidth: 1100 }}>

      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: '2.2rem', fontWeight: 700 }}>Player Comparator</h1>
        <p style={{ color: '#5a7a9a', fontSize: '0.875rem', marginTop: 4 }}>
          Compare up to 3 players side by side
        </p>
      </div>

      {/* Search boxes */}
      <div className="card" style={{ padding: 20, marginBottom: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 16 }}>
          {[0, 1, 2].map(i => (
            <PlayerSearchBox
              key={i}
              index={i}
              selected={selected[i]}
              onSelect={(p: any) => addPlayer(i, p)}
              onRemove={() => removePlayer(i)}
              disabled={!selected[i] && activeCount >= 3}
            />
          ))}
        </div>

        <button
          className="btn-accent"
          onClick={handleCompare}
          disabled={activeCount < 2 || loading}
          style={{ opacity: activeCount < 2 ? 0.5 : 1, cursor: activeCount < 2 ? 'default' : 'pointer' }}
        >
          {loading ? 'Comparing...' : `⚡ Compare ${activeCount > 0 ? activeCount : ''} Players`}
        </button>
      </div>

      {/* Results */}
      {hasCompared && compared.length > 0 && (
        <>
          {/* Player headers */}
          <div className="grid-3-compare" style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${compared.length}, 1fr)`,
            gap: 16, marginBottom: 20,
          }}>
            {compared.map((p, i) => (
              <div key={p.player_id} className="card" style={{
                padding: 20, textAlign: 'center',
                borderColor: STAT_COLORS[i] + '50',
              }}>
                <div style={{
                  width: 6, height: 6, borderRadius: '50%',
                  background: STAT_COLORS[i], margin: '0 auto 12px',
                }} />
                {p.photo_url
                  ? <img src={p.photo_url} alt={p.player_name}
                      style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover',
                        border: `3px solid ${STAT_COLORS[i]}40`, margin: '0 auto 10px', display: 'block' }}
                      onError={(e: any) => e.target.style.display = 'none'} />
                  : <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#1a2e4a',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      margin: '0 auto 10px', fontSize: 24 }}>👤</div>
                }
                <div style={{ fontFamily: 'Rajdhani', fontWeight: 700, fontSize: '1.1rem', marginBottom: 4 }}>
                  {p.player_name}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#5a7a9a', marginBottom: 10 }}>
                  {p.team_name}
                </div>
                <PosBadge position={p.position} />
                <div style={{ marginTop: 12 }}>
                  <ScoreRing score={p.overall_score} size={60} />
                </div>
                <div style={{ marginTop: 8 }}>
                  <button
                    onClick={() => navigate(`/players/${p.player_id}`)}
                    style={{
                      background: 'transparent', border: `1px solid ${STAT_COLORS[i]}40`,
                      color: STAT_COLORS[i], borderRadius: 6, padding: '4px 12px',
                      fontSize: '0.7rem', fontFamily: 'Rajdhani', fontWeight: 600,
                      cursor: 'pointer', letterSpacing: '0.05em',
                    }}>
                    VIEW PROFILE →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Radar comparison */}
          {radarData.length > 0 && (
            <div className="card" style={{ padding: 24, marginBottom: 20 }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 16 }}>Radar Comparison</h3>
              <div style={{ display: 'flex', gap: 16, marginBottom: 12, flexWrap: 'wrap' }}>
                {compared.map((p, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 12, height: 12, borderRadius: '50%', background: STAT_COLORS[i] }} />
                    <span style={{ fontSize: '0.8rem', color: '#e2eaf5' }}>{p.player_name}</span>
                  </div>
                ))}
              </div>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="#1a2e4a" />
                  <PolarAngleAxis dataKey="metric"
                    tick={{ fontFamily: 'Inter', fontSize: 11, fill: '#5a7a9a' }} />
                  {compared.map((p, i) => (
                    <Radar key={i} dataKey={`p${i}`} name={p.player_name}
                      stroke={STAT_COLORS[i]} fill={STAT_COLORS[i]}
                      fillOpacity={0.1} strokeWidth={2}
                      dot={{ fill: STAT_COLORS[i], r: 3 }} />
                  ))}
                  <Tooltip
                    contentStyle={{ background: '#0d1829', border: '1px solid #1a2e4a',
                      borderRadius: 8, fontFamily: 'DM Mono', fontSize: 12 }}
                    labelStyle={{ color: '#e2eaf5' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Score bars comparison */}
          <div className="card" style={{ padding: 24, marginBottom: 20 }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 16 }}>Scout Scores</h3>
            {['overall_score','attack_score','defense_score','passing_score','physical_score','consistency_score'].map(key => {
              const labels: Record<string,string> = {
                overall_score: 'Overall', attack_score: 'Attack',
                defense_score: 'Defense', passing_score: 'Passing',
                physical_score: 'Physical', consistency_score: 'Consistency',
              }
              return (
                <div key={key} style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: '0.75rem', color: '#5a7a9a', marginBottom: 6, fontWeight: 500 }}>
                    {labels[key]}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {compared.map((p, i) => {
                      const val = p.scouting_score?.[key]
                      if (val == null) return null
                      return (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: '0.7rem', color: STAT_COLORS[i],
                            width: 80, flexShrink: 0, fontFamily: 'Rajdhani', fontWeight: 600 }}>
                            {p.player_name.split(' ').pop()}
                          </span>
                          <div style={{ flex: 1 }}>
                            <ScoreBar label="" value={val} color={STAT_COLORS[i]} />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Stats table */}
          <div className="card" style={{ padding: 24, overflowX: 'auto' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: 16 }}>Season Stats</h3>

            {/* Column headers */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: `140px repeat(${compared.length}, 1fr)`,
              gap: 8, marginBottom: 8,
            }}>
              <span style={{ fontSize: '0.7rem', color: '#2a4060' }}>STAT</span>
              {compared.map((p, i) => (
                <span key={i} style={{
                  fontSize: '0.7rem', color: STAT_COLORS[i],
                  fontFamily: 'Rajdhani', fontWeight: 700, textAlign: 'center',
                  letterSpacing: '0.05em',
                }}>
                  {p.player_name.split(' ').pop()?.toUpperCase()}
                </span>
              ))}
            </div>

            {[
              { label: 'Games',       key: 'games_played' },
              { label: 'Minutes',     key: 'minutes_played' },
              { label: 'Rating',      key: 'rating',      fmt: (v: number) => v?.toFixed(1) },
              { label: 'Goals',       key: 'goals' },
              { label: 'Assists',     key: 'assists' },
              { label: 'Key Passes',  key: 'key_passes' },
              { label: 'xG',          key: 'xg',          fmt: (v: number) => v?.toFixed(2) },
              { label: 'xA',          key: 'xa',          fmt: (v: number) => v?.toFixed(2) },
              { label: 'Pass Acc',    key: 'passes_accuracy', fmt: (v: number) => v ? `${v?.toFixed(0)}%` : null },
              { label: 'Tackles',     key: 'tackles_total' },
              { label: 'Duels Won',   key: 'duels_won_pct',   fmt: (v: number) => v ? `${v?.toFixed(0)}%` : null },
              { label: 'Dribbles',    key: 'dribbles_success_pct', fmt: (v: number) => v ? `${v?.toFixed(0)}%` : null },
            ].map(({ label, key, fmt }) => (
              <StatRow
                key={key}
                label={label}
                values={compared.map(p => {
                  const raw = p.stats?.[key]
                  if (raw == null) return null
                  return fmt ? fmt(raw) : raw
                })}
              />
            ))}
          </div>
        </>
      )}

      {/* Empty state */}
      {!hasCompared && activeCount < 2 && (
        <div style={{ textAlign: 'center', padding: '60px 0', color: '#5a7a9a' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>⚔️</div>
          <div style={{ fontFamily: 'Rajdhani', fontSize: '1.2rem' }}>
            Search and select at least 2 players to compare
          </div>
        </div>
      )}
    </div>
  )
}